import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as cn, t as Button } from "./button-DRsC1qZi.mjs";
import { t as Input } from "./input-DicJzR9-.mjs";
import { T as Copy, _ as MessageCircle, l as Sparkles, w as FileDown } from "../_libs/lucide-react.mjs";
import { d as useSales, l as useProducts, m as useSuppliers, r as useCreateOrder } from "./data-CU0kiD0G.mjs";
import { t as AppShell } from "./app-shell-DjPyzUxr.mjs";
import { n as buildRecommendations, r as computeReplenishment } from "./replenishment-CPED63LE.mjs";
import { n as num, t as money } from "./format-C8qm52tT.mjs";
import { t as Badge } from "./badge-Cc0IblCb.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-BQuBX6bn.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/reposicion-BcPiu2g3.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function buildOrderText(supplierName, items) {
	const lines = items.map((i) => `• ${i.name} — ${i.qty} u.`);
	const total = items.reduce((acc, i) => acc + i.qty * i.price, 0);
	return [
		`Pedido para ${supplierName}`,
		"",
		...lines,
		"",
		`Total estimado: ${money(total)}`
	].join("\n");
}
function whatsappLink(phone, text) {
	return `https://wa.me/${(phone ?? "").replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}
function downloadOrderPdf(supplierName, items) {
	const total = items.reduce((acc, i) => acc + i.qty * i.price, 0);
	const rows = items.map((i) => `<tr><td>${escapeHtml(i.name)}</td><td style="text-align:right">${i.qty}</td><td style="text-align:right">${money(i.qty * i.price)}</td></tr>`).join("");
	const html = `<!doctype html><html><head><meta charset="utf-8"><title>Pedido ${escapeHtml(supplierName)}</title><style>
    body{font-family:system-ui,sans-serif;padding:40px;color:#111}
    h1{font-size:20px;margin-bottom:4px}
    p{color:#666;margin-top:0;font-size:13px}
    table{width:100%;border-collapse:collapse;margin-top:24px;font-size:14px}
    th,td{padding:8px 6px;border-bottom:1px solid #e5e5e5}
    th{text-align:left;font-size:12px;text-transform:uppercase;color:#888}
    tfoot td{font-weight:600;border-bottom:none}
  </style></head><body>
    <h1>Pedido — ${escapeHtml(supplierName)}</h1>
    <p>Generado con StockFlow · ${(/* @__PURE__ */ new Date()).toLocaleDateString("es-AR")}</p>
    <table>
      <thead><tr><th>Producto</th><th style="text-align:right">Cantidad</th><th style="text-align:right">Estimado</th></tr></thead>
      <tbody>${rows}</tbody>
      <tfoot><tr><td colspan="2">Total estimado</td><td style="text-align:right">${money(total)}</td></tr></tfoot>
    </table>
    <script>window.onload=()=>window.print()<\/script>
  </body></html>`;
	const win = window.open("", "_blank");
	if (!win) return;
	win.document.write(html);
	win.document.close();
}
function escapeHtml(value) {
	return value.replace(/[&<>"]/g, (c) => c === "&" ? "&amp;" : c === "<" ? "&lt;" : c === ">" ? "&gt;" : "&quot;");
}
function ReplenishmentPage() {
	const { data: products = [] } = useProducts();
	const { data: sales = [] } = useSales();
	const { data: suppliers = [] } = useSuppliers();
	const createOrder = useCreateOrder();
	const rows = (0, import_react.useMemo)(() => computeReplenishment(products, sales), [products, sales]);
	const recommendations = (0, import_react.useMemo)(() => buildRecommendations(products, sales), [products, sales]);
	const [draft, setDraft] = (0, import_react.useState)(null);
	const needsRestock = rows.filter((r) => r.suggestedQty > 0 && r.status !== "ok");
	function generateOrder() {
		if (needsRestock.length === 0) {
			toast.info("Por ahora no hay nada urgente para reponer.");
			return;
		}
		setDraft(Object.fromEntries(needsRestock.map((r) => [r.product.id, r.suggestedQty])));
	}
	const groups = (0, import_react.useMemo)(() => {
		if (!draft) return [];
		const map = /* @__PURE__ */ new Map();
		for (const [productId, qty] of Object.entries(draft)) {
			if (qty <= 0) continue;
			const product = products.find((p) => p.id === productId);
			if (!product) continue;
			const key = product.supplier_id ?? "sin-proveedor";
			const supplierName = suppliers.find((s) => s.id === product.supplier_id)?.name ?? "Sin proveedor asignado";
			if (!map.has(key)) map.set(key, {
				supplierId: product.supplier_id,
				supplierName,
				items: []
			});
			map.get(key).items.push({
				id: product.id,
				name: product.name,
				qty,
				price: Number(product.purchase_price)
			});
		}
		return Array.from(map.values());
	}, [
		draft,
		products,
		suppliers
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: "Reposición inteligente",
		subtitle: "Qué se agota, cuándo y cuánto conviene comprar",
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			onClick: generateOrder,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4" }), " Generar pedido"]
		}),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "surface-panel overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Producto" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
						className: "text-right",
						children: "Stock"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
						className: "text-right",
						children: "Promedio/día"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Proyección" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
						className: "text-right",
						children: "Sugerido"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Estado" })
				] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [rows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					colSpan: 6,
					className: "py-10 text-center text-sm text-muted-foreground",
					children: "Cargá productos y ventas para que el motor empiece a calcular."
				}) }), rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "font-medium",
						children: row.product.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-right tabular-nums",
						children: row.product.stock
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-right tabular-nums text-muted-foreground",
						children: num(row.recentDailyAverage || row.dailyAverage)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-muted-foreground",
						children: row.product.stock <= 0 ? "Agotado" : row.daysLeft === null ? "Sin ventas registradas" : `Se agotará en aprox. ${Math.max(1, Math.round(row.daysLeft))} días`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-right tabular-nums font-medium",
						children: row.suggestedQty > 0 ? row.suggestedQty : "—"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						variant: row.status === "agotado" || row.status === "critico" ? "destructive" : row.status === "bajo" ? "secondary" : "outline",
						children: row.status
					}) })
				] }, row.product.id))] })] })
			}),
			draft && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-8 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-semibold",
						children: "Pedido sugerido por proveedor"
					}),
					groups.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "No quedaron productos en el pedido."
					}),
					groups.map((group) => {
						const total = group.items.reduce((acc, i) => acc + i.qty * i.price, 0);
						const supplier = suppliers.find((s) => s.id === group.supplierId);
						const text = buildOrderText(group.supplierName, group.items);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "surface-panel p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-4 flex flex-wrap items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-base font-semibold",
									children: group.supplierName
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm text-muted-foreground",
									children: [
										group.items.length,
										" productos · estimado ",
										money(total)
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											size: "sm",
											variant: "outline",
											onClick: () => {
												navigator.clipboard.writeText(text);
												toast.success("Pedido copiado");
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-4" }), " Copiar"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											size: "sm",
											variant: "outline",
											onClick: () => downloadOrderPdf(group.supplierName, group.items),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "size-4" }), " PDF"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											size: "sm",
											variant: "outline",
											onClick: () => window.open(whatsappLink(supplier?.phone ?? null, text), "_blank"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-4" }), " WhatsApp"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											onClick: () => createOrder.mutate({
												supplier_id: group.supplierId,
												items: group.items.map((i) => ({
													product_id: i.id,
													quantity: i.qty,
													unit_price: i.price
												}))
											}, {
												onSuccess: () => toast.success("Pedido confirmado"),
												onError: (error) => toast.error(error.message)
											}),
											children: "Confirmar pedido"
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2",
								children: group.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-4 rounded-lg border border-border px-3 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm",
										children: item.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										type: "number",
										min: 0,
										className: "w-24",
										value: item.qty,
										onChange: (e) => setDraft((d) => ({
											...d ?? {},
											[item.id]: Number(e.target.value)
										}))
									})]
								}, item.id))
							})]
						}, group.supplierName);
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mb-1 text-lg font-semibold",
						children: "Recomendaciones"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-4 text-sm text-muted-foreground",
						children: "Sugerencias generadas a partir de tu historial. Nunca modifican datos por su cuenta."
					}),
					recommendations.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "surface-panel p-8 text-center text-sm text-muted-foreground",
						children: "Todavía no hay suficiente historial para recomendar acciones."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "grid gap-2 md:grid-cols-2",
						children: recommendations.map((rec) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "surface-panel flex gap-3 p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: cn("mt-0.5 size-4 shrink-0 text-primary") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium",
								children: rec.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: rec.detail
							})] })]
						}, rec.id))
					})
				]
			})
		]
	});
}
//#endregion
export { ReplenishmentPage as component };
