import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as cn, t as Button } from "./button-DRsC1qZi.mjs";
import { t as Input } from "./input-DicJzR9-.mjs";
import { t as Label } from "./label-B4PTMSG2.mjs";
import { F as ArrowDownToLine, N as ArrowUpFromLine, d as Settings2 } from "../_libs/lucide-react.mjs";
import { l as useProducts, n as useCreateMovement, s as useMovements } from "./data-CU0kiD0G.mjs";
import { t as AppShell } from "./app-shell-DjPyzUxr.mjs";
import { r as shortDate } from "./format-C8qm52tT.mjs";
import { t as Badge } from "./badge-Cc0IblCb.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-DUy71i1r.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-BQuBX6bn.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/inventario-DL3BH12r.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Textarea = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Textarea.displayName = "Textarea";
var types = [
	{
		value: "entrada",
		label: "Entrada de mercadería",
		icon: ArrowDownToLine
	},
	{
		value: "salida",
		label: "Salida manual",
		icon: ArrowUpFromLine
	},
	{
		value: "ajuste",
		label: "Ajuste de stock",
		icon: Settings2
	}
];
function InventoryPage() {
	const { data: products = [] } = useProducts();
	const { data: movements = [] } = useMovements();
	const createMovement = useCreateMovement();
	const [productId, setProductId] = (0, import_react.useState)("");
	const [type, setType] = (0, import_react.useState)("entrada");
	const [quantity, setQuantity] = (0, import_react.useState)(1);
	const [reason, setReason] = (0, import_react.useState)("");
	const productName = (id) => products.find((p) => p.id === id)?.name ?? "Producto eliminado";
	function submit(e) {
		e.preventDefault();
		if (!productId) {
			toast.error("Elegí un producto");
			return;
		}
		if (quantity < 0) {
			toast.error("La cantidad no puede ser negativa");
			return;
		}
		createMovement.mutate({
			product_id: productId,
			type,
			quantity: Number(quantity),
			reason: reason.trim() || null
		}, {
			onSuccess: () => {
				toast.success("Movimiento registrado");
				setQuantity(1);
				setReason("");
			},
			onError: (error) => toast.error(error.message)
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Inventario",
		subtitle: "Entradas, salidas y ajustes de stock",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6 lg:grid-cols-[380px_1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: submit,
				className: "surface-panel h-fit space-y-4 p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-base font-semibold",
						children: "Nuevo movimiento"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Producto" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: productId,
							onValueChange: setProductId,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Elegí un producto" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: products.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
								value: p.id,
								children: [
									p.name,
									" · stock ",
									p.stock
								]
							}, p.id)) })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Tipo" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-2",
							children: types.map(({ value, label, icon: Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setType(value),
								className: `flex items-center gap-3 rounded-lg border px-3 py-2 text-sm transition-colors ${type === value ? "border-primary/50 bg-accent text-foreground" : "border-border text-muted-foreground hover:bg-accent"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4" }), label]
							}, value))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "qty",
							children: type === "ajuste" ? "Stock real contado" : "Cantidad"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "qty",
							type: "number",
							min: 0,
							value: quantity,
							onChange: (e) => setQuantity(Number(e.target.value))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "reason",
							children: "Motivo"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "reason",
							value: reason,
							maxLength: 300,
							placeholder: "Compra a proveedor, rotura, vencimiento, conteo…",
							onChange: (e) => setReason(e.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						className: "w-full",
						disabled: createMovement.isPending,
						children: "Registrar movimiento"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "surface-panel overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Fecha" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Producto" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Tipo" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
						className: "text-right",
						children: "Cantidad"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Motivo" })
				] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [movements.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					colSpan: 5,
					className: "py-10 text-center text-sm text-muted-foreground",
					children: "Todavía no hay movimientos registrados."
				}) }), movements.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "whitespace-nowrap text-muted-foreground",
						children: shortDate(m.created_at)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "font-medium",
						children: productName(m.product_id)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						variant: m.type === "entrada" ? "default" : "secondary",
						children: m.type
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-right tabular-nums",
						children: m.quantity
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-muted-foreground",
						children: m.reason ?? "—"
					})
				] }, m.id))] })] })
			})]
		})
	});
}
//#endregion
export { InventoryPage as component };
