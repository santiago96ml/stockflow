import { createFileRoute } from "@tanstack/react-router";
import { useMemo } from "react";
import { Package, TrendingUp, Wallet } from "lucide-react";

import { AppShell } from "@/components/app-shell";
import { StatCard } from "@/components/stat-card";
import { useProducts, useSales } from "@/lib/data";
import { money, num } from "@/lib/format";
import { computeReplenishment } from "@/lib/replenishment";

export const Route = createFileRoute("/_authenticated/estadisticas")({
  head: () => ({
    meta: [
      { title: "Estadísticas — StockFlow" },
      { name: "description", content: "Productos más vendidos, rotación y capital inmovilizado." },
      { property: "og:title", content: "Estadísticas — StockFlow" },
      { property: "og:description", content: "Análisis de ventas y stock de tu comercio." },
    ],
  }),
  component: StatsPage,
});

function StatsPage() {
  const { data: products = [] } = useProducts();
  const { data: sales = [] } = useSales();

  const rows = useMemo(() => computeReplenishment(products, sales), [products, sales]);

  const totals = useMemo(() => {
    const revenue = sales.reduce((acc, s) => acc + s.quantity * Number(s.unit_price), 0);
    const units = sales.reduce((acc, s) => acc + s.quantity, 0);
    const capital = products.reduce((acc, p) => acc + p.stock * Number(p.purchase_price), 0);
    return { revenue, units, capital };
  }, [products, sales]);

  const ranking = useMemo(() => {
    const map = new Map<string, number>();
    for (const sale of sales) {
      map.set(sale.product_id, (map.get(sale.product_id) ?? 0) + sale.quantity);
    }
    return products
      .map((p) => ({ product: p, units: map.get(p.id) ?? 0 }))
      .sort((a, b) => b.units - a.units);
  }, [products, sales]);

  const top = ranking.slice(0, 8);
  const slow = ranking.filter((r) => r.units === 0).slice(0, 8);
  const maxUnits = Math.max(1, top[0]?.units ?? 1);

  return (
    <AppShell title="Estadísticas" subtitle="Cómo se mueve tu mercadería">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard label="Facturación total" value={money(totals.revenue)} icon={TrendingUp} tone="success" />
        <StatCard label="Unidades vendidas" value={num(totals.units)} icon={Package} />
        <StatCard label="Capital en stock" value={money(totals.capital)} icon={Wallet} tone="warning" />

      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="surface-panel p-5">
          <h2 className="font-display text-base font-semibold">Más vendidos</h2>
          <div className="mt-4 space-y-3">
            {top.length === 0 && (
              <p className="text-sm text-muted-foreground">Todavía no hay ventas registradas.</p>
            )}
            {top.map(({ product, units }) => (
              <div key={product.id}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{product.name}</span>
                  <span className="tabular-nums text-muted-foreground">{units} u.</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary transition-all"
                    style={{ width: `${(units / maxUnits) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="surface-panel p-5">
          <h2 className="font-display text-base font-semibold">Baja rotación</h2>
          <p className="text-sm text-muted-foreground">Productos sin ventas registradas.</p>
          <ul className="mt-4 space-y-2 text-sm">
            {slow.length === 0 && (
              <li className="text-muted-foreground">Todos tus productos tuvieron movimiento.</li>
            )}
            {slow.map(({ product }) => (
              <li key={product.id} className="flex justify-between border-b border-border pb-2">
                <span>{product.name}</span>
                <span className="tabular-nums text-muted-foreground">
                  {money(product.stock * Number(product.purchase_price))} inmovilizados
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="surface-panel mt-6 p-5">
        <h2 className="font-display text-base font-semibold">Proyección de quiebre</h2>
        <ul className="mt-4 space-y-2 text-sm">
          {rows
            .filter((r) => r.daysLeft !== null)
            .sort((a, b) => (a.daysLeft ?? 0) - (b.daysLeft ?? 0))
            .slice(0, 10)
            .map((r) => (
              <li key={r.product.id} className="flex justify-between border-b border-border pb-2">
                <span>{r.product.name}</span>
                <span className="text-muted-foreground">
                  ~{Math.max(1, Math.round(r.daysLeft ?? 0))} días de stock
                </span>
              </li>
            ))}
          {rows.every((r) => r.daysLeft === null) && (
            <li className="text-muted-foreground">Necesitamos ventas para proyectar quiebres.</li>
          )}
        </ul>
      </section>
    </AppShell>
  );
}
