import { createFileRoute } from "@tanstack/react-router";
import {
  AlertTriangle,
  Ban,
  Coins,
  Package,
  ShoppingCart,
  TrendingDown,
  Truck,
  Wallet,
} from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { StatCard } from "@/components/stat-card";
import { useOrders, useProducts, useSales } from "@/lib/data";
import { buildAlerts, computeReplenishment } from "@/lib/replenishment";
import { money } from "@/lib/format";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — StockFlow" },
      { name: "description", content: "Resumen de stock, alertas inteligentes y ventas del día." },
      { property: "og:title", content: "Dashboard — StockFlow" },
      { property: "og:description", content: "Resumen de stock y alertas inteligentes." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const { data: products = [] } = useProducts();
  const { data: sales = [] } = useSales();
  const { data: orders = [] } = useOrders();

  const rows = computeReplenishment(products, sales);
  const alerts = buildAlerts(rows);

  const outOfStock = products.filter((p) => p.stock <= 0).length;
  const lowStock = rows.filter((r) => r.status === "critico" || r.status === "bajo").length;
  const invested = products.reduce((acc, p) => acc + p.stock * Number(p.purchase_price), 0);
  const inventoryValue = products.reduce((acc, p) => acc + p.stock * Number(p.sale_price), 0);

  const today = new Date().toDateString();
  const todaySales = sales.filter((s) => new Date(s.created_at).toDateString() === today);
  const todayTotal = todaySales.reduce((acc, s) => acc + s.quantity * Number(s.unit_price), 0);
  const pendingOrders = orders.filter((o) => o.status === "enviado").length;

  return (
    <AppShell title="Dashboard" subtitle="Cómo viene tu stock hoy">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Productos registrados" value={String(products.length)} icon={Package} />
        <StatCard
          label="Por agotarse"
          value={String(lowStock)}
          icon={TrendingDown}
          tone={lowStock ? "warning" : "default"}
          hint="Debajo del mínimo o menos de 7 días"
        />
        <StatCard
          label="Agotados"
          value={String(outOfStock)}
          icon={Ban}
          tone={outOfStock ? "danger" : "default"}
        />
        <StatCard label="Capital invertido" value={money(invested)} icon={Wallet} hint="A precio de compra" />
        <StatCard
          label="Valor del inventario"
          value={money(inventoryValue)}
          icon={Coins}
          hint="A precio de venta"
        />
        <StatCard
          label="Ventas del día"
          value={money(todayTotal)}
          icon={ShoppingCart}
          tone="success"
          hint={`${todaySales.length} operaciones`}
        />
        <StatCard label="Pedidos pendientes" value={String(pendingOrders)} icon={Truck} />
        <StatCard
          label="Alertas activas"
          value={String(alerts.length)}
          icon={AlertTriangle}
          tone={alerts.length ? "warning" : "default"}
        />
      </div>

      <section className="mt-8">
        <h2 className="mb-4 text-lg font-semibold">Alertas inteligentes</h2>
        {alerts.length === 0 ? (
          <div className="surface-panel p-8 text-center text-sm text-muted-foreground">
            Todo en orden. Cuando algún producto se acerque a agotarse te lo vamos a avisar acá.
          </div>
        ) : (
          <ul className="space-y-2">
            {alerts.map((alert) => (
              <li key={alert.id} className="surface-panel flex items-start gap-3 p-4">
                <span
                  className={cn(
                    "mt-1 size-2 shrink-0 rounded-full",
                    alert.severity === "critical" ? "bg-destructive" : "bg-warning",
                  )}
                />
                <div>
                  <p className="text-sm font-medium">{alert.title}</p>
                  <p className="text-sm text-muted-foreground">{alert.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </AppShell>
  );
}
