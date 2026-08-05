import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Button } from "./button-DRsC1qZi.mjs";
import { t as Input } from "./input-DicJzR9-.mjs";
import { t as Label } from "./label-B4PTMSG2.mjs";
import { f as Search, h as Pencil, p as Plus, s as Trash2 } from "../_libs/lucide-react.mjs";
import { a as useDeleteProduct, f as useSaveProduct, l as useProducts, m as useSuppliers } from "./data-CU0kiD0G.mjs";
import { t as AppShell } from "./app-shell-DjPyzUxr.mjs";
import { t as money } from "./format-C8qm52tT.mjs";
import { t as Badge } from "./badge-Cc0IblCb.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-DUy71i1r.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-BQuBX6bn.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-BBUarmca.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/productos-_EKsCErM.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var empty = {
	name: "",
	barcode: "",
	category: "",
	brand: "",
	image_url: "",
	sku: "",
	purchase_price: 0,
	sale_price: 0,
	stock: 0,
	min_stock: 0,
	ideal_stock: 0,
	supplier_id: ""
};
function ProductsPage() {
	const { data: products = [] } = useProducts();
	const { data: suppliers = [] } = useSuppliers();
	const saveProduct = useSaveProduct();
	const deleteProduct = useDeleteProduct();
	const [query, setQuery] = (0, import_react.useState)("");
	const [category, setCategory] = (0, import_react.useState)("todas");
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [open, setOpen] = (0, import_react.useState)(false);
	const [form, setForm] = (0, import_react.useState)(empty);
	const categories = (0, import_react.useMemo)(() => Array.from(new Set(products.map((p) => p.category).filter(Boolean))), [products]);
	const filtered = products.filter((p) => {
		const q = query.trim().toLowerCase();
		const matchesQuery = !q || [
			p.name,
			p.barcode,
			p.sku,
			p.brand
		].some((v) => v?.toLowerCase().includes(q));
		const matchesCategory = category === "todas" || p.category === category;
		return matchesQuery && matchesCategory;
	});
	function openNew() {
		setEditing(null);
		setForm(empty);
		setOpen(true);
	}
	function openEdit(product) {
		setEditing(product);
		setForm({
			name: product.name,
			barcode: product.barcode ?? "",
			category: product.category ?? "",
			brand: product.brand ?? "",
			image_url: product.image_url ?? "",
			sku: product.sku ?? "",
			purchase_price: Number(product.purchase_price),
			sale_price: Number(product.sale_price),
			stock: product.stock,
			min_stock: product.min_stock,
			ideal_stock: product.ideal_stock,
			supplier_id: product.supplier_id ?? ""
		});
		setOpen(true);
	}
	function submit(e) {
		e.preventDefault();
		if (!form.name.trim()) {
			toast.error("El nombre es obligatorio");
			return;
		}
		saveProduct.mutate({
			...editing ? { id: editing.id } : {},
			name: form.name.trim(),
			barcode: form.barcode || null,
			category: form.category || null,
			brand: form.brand || null,
			image_url: form.image_url || null,
			sku: form.sku || null,
			purchase_price: Number(form.purchase_price),
			sale_price: Number(form.sale_price),
			stock: Number(form.stock),
			min_stock: Number(form.min_stock),
			ideal_stock: Number(form.ideal_stock),
			supplier_id: form.supplier_id || null
		}, {
			onSuccess: () => {
				toast.success(editing ? "Producto actualizado" : "Producto creado");
				setOpen(false);
			},
			onError: (error) => toast.error(error.message)
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: "Productos",
		subtitle: `${products.length} productos registrados`,
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			onClick: openNew,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Nuevo producto"]
		}),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-5 flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative min-w-56 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						className: "pl-9",
						placeholder: "Buscar por nombre, código, SKU o marca",
						value: query,
						onChange: (e) => setQuery(e.target.value)
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
					value: category,
					onValueChange: setCategory,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
						className: "w-52",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Categoría" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value: "todas",
						children: "Todas las categorías"
					}), categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value: c,
						children: c
					}, c))] })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "surface-panel overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Producto" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Categoría" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
						className: "text-right",
						children: "Compra"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
						className: "text-right",
						children: "Venta"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
						className: "text-right",
						children: "Stock"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
						className: "text-right",
						children: "Mín / Ideal"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {})
				] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [filtered.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					colSpan: 7,
					className: "py-10 text-center text-sm text-muted-foreground",
					children: "No hay productos que coincidan."
				}) }), filtered.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [p.image_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: p.image_url,
							alt: p.name,
							loading: "lazy",
							className: "size-9 rounded-md object-cover"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex size-9 items-center justify-center rounded-md bg-muted text-xs text-muted-foreground",
							children: p.name.slice(0, 2).toUpperCase()
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-medium",
							children: p.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: p.brand || p.sku || "—"
						})] })]
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-muted-foreground",
						children: p.category ?? "—"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-right tabular-nums",
						children: money(Number(p.purchase_price))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-right tabular-nums",
						children: money(Number(p.sale_price))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-right",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: p.stock <= 0 ? "destructive" : p.stock < p.min_stock ? "secondary" : "outline",
							children: p.stock
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
						className: "text-right tabular-nums text-muted-foreground",
						children: [
							p.min_stock,
							" / ",
							p.ideal_stock
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-right",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-end gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "icon",
								variant: "ghost",
								onClick: () => openEdit(p),
								"aria-label": "Editar",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "icon",
								variant: "ghost",
								"aria-label": "Eliminar",
								onClick: () => deleteProduct.mutate(p.id, {
									onSuccess: () => toast.success("Producto eliminado"),
									onError: (error) => toast.error(error.message)
								}),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4 text-destructive" })
							})]
						})
					})
				] }, p.id))] })] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open,
				onOpenChange: setOpen,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "max-h-[90vh] overflow-y-auto sm:max-w-xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: editing ? "Editar producto" : "Nuevo producto" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Completá los datos del producto." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: submit,
						className: "grid gap-4 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Nombre",
								className: "sm:col-span-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: form.name,
									onChange: (e) => setForm({
										...form,
										name: e.target.value
									}),
									maxLength: 120
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Código de barras",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: form.barcode,
									onChange: (e) => setForm({
										...form,
										barcode: e.target.value
									})
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "SKU",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: form.sku,
									onChange: (e) => setForm({
										...form,
										sku: e.target.value
									})
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Categoría",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: form.category,
									onChange: (e) => setForm({
										...form,
										category: e.target.value
									})
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Marca",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: form.brand,
									onChange: (e) => setForm({
										...form,
										brand: e.target.value
									})
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "URL de imagen",
								className: "sm:col-span-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: form.image_url,
									onChange: (e) => setForm({
										...form,
										image_url: e.target.value
									})
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Precio de compra",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "number",
									min: 0,
									step: "0.01",
									value: form.purchase_price,
									onChange: (e) => setForm({
										...form,
										purchase_price: Number(e.target.value)
									})
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Precio de venta",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "number",
									min: 0,
									step: "0.01",
									value: form.sale_price,
									onChange: (e) => setForm({
										...form,
										sale_price: Number(e.target.value)
									})
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Stock actual",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "number",
									min: 0,
									value: form.stock,
									onChange: (e) => setForm({
										...form,
										stock: Number(e.target.value)
									})
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Stock mínimo",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "number",
									min: 0,
									value: form.min_stock,
									onChange: (e) => setForm({
										...form,
										min_stock: Number(e.target.value)
									})
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Stock ideal",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "number",
									min: 0,
									value: form.ideal_stock,
									onChange: (e) => setForm({
										...form,
										ideal_stock: Number(e.target.value)
									})
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Proveedor principal",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: form.supplier_id || "none",
									onValueChange: (v) => setForm({
										...form,
										supplier_id: v === "none" ? "" : v
									}),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Sin proveedor" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "none",
										children: "Sin proveedor"
									}), suppliers.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: s.id,
										children: s.name
									}, s.id))] })]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogFooter, {
								className: "sm:col-span-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "submit",
									disabled: saveProduct.isPending,
									children: editing ? "Guardar cambios" : "Crear producto"
								})
							})
						]
					})]
				})
			})
		]
	});
}
function Field({ label, className, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
			className: "mb-2 block",
			children: label
		}), children]
	});
}
//#endregion
export { ProductsPage as component };
