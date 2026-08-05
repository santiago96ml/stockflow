import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as cn } from "./button-DRsC1qZi.mjs";
import { E as Coins, M as Ban, g as Package, i as TriangleAlert, n as Wallet, o as TrendingDown, r as Truck, u as ShoppingCart } from "../_libs/lucide-react.mjs";
import { c as useOrders, d as useSales, l as useProducts } from "./data-CU0kiD0G.mjs";
import { t as AppShell } from "./app-shell-DjPyzUxr.mjs";
import { t as StatCard } from "./stat-card-Blvi-mcy.mjs";
import { r as computeReplenishment, t as buildAlerts } from "./replenishment-CPED63LE.mjs";
import { t as money } from "./format-C8qm52tT.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/dashboard-CCxB9CAr.js
var import_jsx_runtime = require_jsx_runtime();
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
	const today = (/* @__PURE__ */ new Date()).toDateString();
	const todaySales = sales.filter((s) => new Date(s.created_at).toDateString() === today);
	const todayTotal = todaySales.reduce((acc, s) => acc + s.quantity * Number(s.unit_price), 0);
	const pendingOrders = orders.filter((o) => o.status === "enviado").length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: "Dashboard",
		subtitle: "Cómo viene tu stock hoy",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Productos registrados",
					value: String(products.length),
					icon: Package
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Por agotarse",
					value: String(lowStock),
					icon: TrendingDown,
					tone: lowStock ? "warning" : "default",
					hint: "Debajo del mínimo o menos de 7 días"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Agotados",
					value: String(outOfStock),
					icon: Ban,
					tone: outOfStock ? "danger" : "default"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Capital invertido",
					value: money(invested),
					icon: Wallet,
					hint: "A precio de compra"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Valor del inventario",
					value: money(inventoryValue),
					icon: Coins,
					hint: "A precio de venta"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Ventas del día",
					value: money(todayTotal),
					icon: ShoppingCart,
					tone: "success",
					hint: `${todaySales.length} operaciones`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Pedidos pendientes",
					value: String(pendingOrders),
					icon: Truck
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Alertas activas",
					value: String(alerts.length),
					icon: TriangleAlert,
					tone: alerts.length ? "warning" : "default"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mb-4 text-lg font-semibold",
				children: "Alertas inteligentes"
			}), alerts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "surface-panel p-8 text-center text-sm text-muted-foreground",
				children: "Todo en orden. Cuando algún producto se acerque a agotarse te lo vamos a avisar acá."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "space-y-2",
				children: alerts.map((alert) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "surface-panel flex items-start gap-3 p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("mt-1 size-2 shrink-0 rounded-full", alert.severity === "critical" ? "bg-destructive" : "bg-warning") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-medium",
						children: alert.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: alert.detail
					})] })]
				}, alert.id))
			})]
		})]
	});
}
//#endregion
export { Dashboard as component };
