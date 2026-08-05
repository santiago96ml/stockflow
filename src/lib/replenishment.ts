import type { Tables } from "@/integrations/supabase/types";

export type Product = Tables<"products">;
export type Sale = Tables<"sales">;
export type Supplier = Tables<"suppliers">;

export type Insight = {
  id: string;
  productId: string;
  severity: "critical" | "warning" | "info";
  title: string;
  detail: string;
};

export type Replenishment = {
  product: Product;
  dailyAverage: number;
  recentDailyAverage: number;
  daysLeft: number | null;
  suggestedQty: number;
  status: "agotado" | "critico" | "bajo" | "ok";
};

const DAY = 24 * 60 * 60 * 1000;

function daysBetween(from: Date, to: Date) {
  return Math.max(1, Math.round((to.getTime() - from.getTime()) / DAY));
}

/** Average units sold per day over the given window (defaults to 30 days). */
export function dailyAverage(sales: Sale[], productId: string, windowDays = 30) {
  const since = new Date(Date.now() - windowDays * DAY);
  const relevant = sales.filter(
    (s) => s.product_id === productId && new Date(s.created_at) >= since,
  );
  if (relevant.length === 0) return 0;
  const oldest = relevant.reduce(
    (acc, s) => (new Date(s.created_at) < acc ? new Date(s.created_at) : acc),
    new Date(),
  );
  const total = relevant.reduce((acc, s) => acc + s.quantity, 0);
  return total / Math.min(windowDays, daysBetween(oldest, new Date()));
}

/**
 * Core replenishment engine: combines current stock, minimum stock, historical
 * average and recent sales velocity to estimate days of stock left and how many
 * units should be purchased to reach the ideal stock level.
 */
export function computeReplenishment(products: Product[], sales: Sale[]): Replenishment[] {
  return products
    .map((product) => {
      const avg30 = dailyAverage(sales, product.id, 30);
      const avg7 = dailyAverage(sales, product.id, 7);
      // recent velocity weighs more: the last week is the best predictor
      const velocity = avg7 > 0 ? avg7 * 0.65 + avg30 * 0.35 : avg30;
      const daysLeft = velocity > 0 ? product.stock / velocity : null;

      const target = Math.max(product.ideal_stock, product.min_stock, Math.ceil(velocity * 14));
      const projectedNeed = Math.ceil(velocity * 14);
      const suggestedQty = Math.max(0, Math.max(target, projectedNeed) - product.stock);

      let status: Replenishment["status"] = "ok";
      if (product.stock <= 0) status = "agotado";
      else if ((daysLeft !== null && daysLeft <= 3) || product.stock < product.min_stock)
        status = "critico";
      else if (
        (daysLeft !== null && daysLeft <= 7) ||
        product.stock <= product.min_stock * 1.25
      )
        status = "bajo";

      return {
        product,
        dailyAverage: avg30,
        recentDailyAverage: avg7,
        daysLeft,
        suggestedQty,
        status,
      };
    })
    .sort((a, b) => {
      const rank = { agotado: 0, critico: 1, bajo: 2, ok: 3 } as const;
      if (rank[a.status] !== rank[b.status]) return rank[a.status] - rank[b.status];
      return (a.daysLeft ?? 999) - (b.daysLeft ?? 999);
    });
}

/** Human-readable smart alerts shown on the dashboard. */
export function buildAlerts(rows: Replenishment[]): Insight[] {
  const alerts: Insight[] = [];
  for (const row of rows) {
    const p = row.product;
    if (row.status === "agotado") {
      alerts.push({
        id: `out-${p.id}`,
        productId: p.id,
        severity: "critical",
        title: `${p.name} está agotado.`,
        detail:
          row.suggestedQty > 0
            ? `Sugerimos comprar ${row.suggestedQty} unidades.`
            : "Definí un stock ideal para calcular la compra sugerida.",
      });
      continue;
    }
    if (row.daysLeft !== null && row.daysLeft <= 7) {
      alerts.push({
        id: `soon-${p.id}`,
        productId: p.id,
        severity: row.daysLeft <= 3 ? "critical" : "warning",
        title: `${p.name} se agotará en aproximadamente ${Math.max(1, Math.round(row.daysLeft))} días.`,
        detail: `Vende ${row.recentDailyAverage.toFixed(1)} por día. Sugerimos comprar ${row.suggestedQty} unidades.`,
      });
      continue;
    }
    if (p.stock < p.min_stock) {
      alerts.push({
        id: `min-${p.id}`,
        productId: p.id,
        severity: "warning",
        title: `${p.name} está por debajo del stock mínimo.`,
        detail: `Stock actual ${p.stock}, mínimo ${p.min_stock}.`,
      });
    }
  }
  return alerts.slice(0, 12);
}

/**
 * Recommendation module. It never changes data — it only suggests actions
 * based on rotation, weekday patterns and stock policy mismatches.
 */
export function buildRecommendations(products: Product[], sales: Sale[]): Insight[] {
  const out: Insight[] = [];
  const now = Date.now();

  for (const p of products) {
    const productSales = sales.filter((s) => s.product_id === p.id);
    const last = productSales.reduce<number | null>((acc, s) => {
      const t = new Date(s.created_at).getTime();
      return acc === null || t > acc ? t : acc;
    }, null);

    // Slow rotation
    const daysSinceSale = last === null ? null : Math.floor((now - last) / DAY);
    if (p.stock > 0 && (daysSinceSale === null || daysSinceSale >= 30)) {
      out.push({
        id: `slow-${p.id}`,
        productId: p.id,
        severity: "info",
        title: `No compres más ${p.name}.`,
        detail:
          daysSinceSale === null
            ? "Todavía no registró ventas y tenés capital inmovilizado."
            : `Hace ${daysSinceSale} días que rota lentamente. Capital inmovilizado: ${(p.stock * Number(p.purchase_price)).toFixed(0)}.`,
      });
    }

    // Weekday pattern
    if (productSales.length >= 6) {
      const byDay = new Array(7).fill(0) as number[];
      for (const s of productSales) byDay[new Date(s.created_at).getDay()]! += s.quantity;
      const total = byDay.reduce((a, b) => a + b, 0);
      const bestDay = byDay.indexOf(Math.max(...byDay));
      const share = total > 0 ? byDay[bestDay]! / total : 0;
      const expected = 1 / 7;
      if (share > expected * 1.3) {
        const names = ["domingos", "lunes", "martes", "miércoles", "jueves", "viernes", "sábados"];
        out.push({
          id: `weekday-${p.id}`,
          productId: p.id,
          severity: "info",
          title: `${p.name} vende un ${Math.round((share / expected - 1) * 100)}% más los ${names[bestDay]}.`,
          detail: "Conviene reponer el día anterior para no cortar la venta.",
        });
      }
    }

    // Min stock policy mismatch
    const avg = dailyAverage(sales, p.id, 30);
    if (avg > 0 && p.min_stock < Math.ceil(avg * 3)) {
      out.push({
        id: `minstock-${p.id}`,
        productId: p.id,
        severity: "info",
        title: `Conviene aumentar el stock mínimo de ${p.name}.`,
        detail: `Con ${avg.toFixed(1)} ventas por día, un mínimo de ${Math.ceil(avg * 3)} unidades cubre 3 días de reposición.`,
      });
    }
  }

  return out.slice(0, 15);
}
