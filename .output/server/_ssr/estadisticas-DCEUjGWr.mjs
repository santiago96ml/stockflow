import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { a as TrendingUp, g as Package, n as Wallet } from "../_libs/lucide-react.mjs";
import { d as useSales, l as useProducts } from "./data-CU0kiD0G.mjs";
import { t as AppShell } from "./app-shell-DjPyzUxr.mjs";
import { t as StatCard } from "./stat-card-Blvi-mcy.mjs";
import { r as computeReplenishment } from "./replenishment-CPED63LE.mjs";
import { n as num, t as money } from "./format-C8qm52tT.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/estadisticas-DCEUjGWr.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function StatsPage() {
	const { data: products = [] } = useProducts();
	const { data: sales = [] } = useSales();
	const rows = (0, import_react.useMemo)(() => computeReplenishment(products, sales), [products, sales]);
	const totals = (0, import_react.useMemo)(() => {
		return {
			revenue: sales.reduce((acc, s) => acc + s.quantity * Number(s.unit_price), 0),
			units: sales.reduce((acc, s) => acc + s.quantity, 0),
			capital: products.reduce((acc, p) => acc + p.stock * Number(p.purchase_price), 0)
		};
	}, [products, sales]);
	const ranking = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const sale of sales) map.set(sale.product_id, (map.get(sale.product_id) ?? 0) + sale.quantity);
		return products.map((p) => ({
			product: p,
			units: map.get(p.id) ?? 0
		})).sort((a, b) => b.units - a.units);
	}, [products, sales]);
	const top = ranking.slice(0, 8);
	const slow = ranking.filter((r) => r.units === 0).slice(0, 8);
	const maxUnits = Math.max(1, top[0]?.units ?? 1);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: "Estadísticas",
		subtitle: "Cómo se mueve tu mercadería",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Facturación total",
						value: money(totals.revenue),
						icon: TrendingUp,
						tone: "success"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Unidades vendidas",
						value: num(totals.units),
						icon: Package
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Capital en stock",
						value: money(totals.capital),
						icon: Wallet,
						tone: "warning"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid gap-6 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "surface-panel p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-base font-semibold",
						children: "Más vendidos"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 space-y-3",
						children: [top.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "Todavía no hay ventas registradas."
						}), top.map(({ product, units }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-1 flex justify-between text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: product.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "tabular-nums text-muted-foreground",
								children: [units, " u."]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-1.5 overflow-hidden rounded-full bg-muted",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full rounded-full bg-primary transition-all",
								style: { width: `${units / maxUnits * 100}%` }
							})
						})] }, product.id))]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "surface-panel p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-base font-semibold",
							children: "Baja rotación"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "Productos sin ventas registradas."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "mt-4 space-y-2 text-sm",
							children: [slow.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "text-muted-foreground",
								children: "Todos tus productos tuvieron movimiento."
							}), slow.map(({ product }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex justify-between border-b border-border pb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: product.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "tabular-nums text-muted-foreground",
									children: [money(product.stock * Number(product.purchase_price)), " inmovilizados"]
								})]
							}, product.id))]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "surface-panel mt-6 p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-base font-semibold",
					children: "Proyección de quiebre"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-4 space-y-2 text-sm",
					children: [rows.filter((r) => r.daysLeft !== null).sort((a, b) => (a.daysLeft ?? 0) - (b.daysLeft ?? 0)).slice(0, 10).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex justify-between border-b border-border pb-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: r.product.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-muted-foreground",
							children: [
								"~",
								Math.max(1, Math.round(r.daysLeft ?? 0)),
								" días de stock"
							]
						})]
					}, r.product.id)), rows.every((r) => r.daysLeft === null) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "text-muted-foreground",
						children: "Necesitamos ventas para proyectar quiebres."
					})]
				})]
			})
		]
	});
}
//#endregion
export { StatsPage as component };
