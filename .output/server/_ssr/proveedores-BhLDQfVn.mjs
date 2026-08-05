import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Button } from "./button-DRsC1qZi.mjs";
import { t as Input } from "./input-DicJzR9-.mjs";
import { t as Label } from "./label-B4PTMSG2.mjs";
import { b as Mail, m as Phone, p as Plus, s as Trash2, y as MapPin } from "../_libs/lucide-react.mjs";
import { l as useProducts, m as useSuppliers, o as useDeleteSupplier, p as useSaveSupplier } from "./data-CU0kiD0G.mjs";
import { t as AppShell } from "./app-shell-DjPyzUxr.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, t as Dialog } from "./dialog-BBUarmca.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/proveedores-BhLDQfVn.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var empty = {
	name: "",
	phone: "",
	email: "",
	address: ""
};
function SuppliersPage() {
	const { data: suppliers = [] } = useSuppliers();
	const { data: products = [] } = useProducts();
	const saveSupplier = useSaveSupplier();
	const deleteSupplier = useDeleteSupplier();
	const [open, setOpen] = (0, import_react.useState)(false);
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [form, setForm] = (0, import_react.useState)(empty);
	function openNew() {
		setEditing(null);
		setForm(empty);
		setOpen(true);
	}
	function openEdit(supplier) {
		setEditing(supplier);
		setForm({
			name: supplier.name,
			phone: supplier.phone ?? "",
			email: supplier.email ?? "",
			address: supplier.address ?? ""
		});
		setOpen(true);
	}
	function submit(e) {
		e.preventDefault();
		if (!form.name.trim()) {
			toast.error("El nombre es obligatorio");
			return;
		}
		saveSupplier.mutate({
			...editing ? { id: editing.id } : {},
			name: form.name.trim(),
			phone: form.phone.trim() || null,
			email: form.email.trim() || null,
			address: form.address.trim() || null
		}, {
			onSuccess: () => {
				toast.success(editing ? "Proveedor actualizado" : "Proveedor creado");
				setOpen(false);
			},
			onError: (error) => toast.error(error.message)
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: "Proveedores",
		subtitle: "A quién le comprás y cómo contactarlo",
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			onClick: openNew,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Nuevo proveedor"]
		}),
		children: [suppliers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "surface-panel p-12 text-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "Todavía no cargaste proveedores. Agregá el primero para agrupar tus pedidos."
			})
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-4 md:grid-cols-2 xl:grid-cols-3",
			children: suppliers.map((supplier) => {
				const count = products.filter((p) => p.supplier_id === supplier.id).length;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "surface-panel p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-base font-semibold",
								children: supplier.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: [count, " productos asociados"]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => deleteSupplier.mutate(supplier.id, {
									onSuccess: () => toast.success("Proveedor eliminado"),
									onError: (error) => toast.error(error.message)
								}),
								className: "text-muted-foreground transition-colors hover:text-destructive",
								"aria-label": `Eliminar ${supplier.name}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 space-y-1.5 text-sm text-muted-foreground",
							children: [
								supplier.phone && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-3.5" }),
										" ",
										supplier.phone
									]
								}),
								supplier.email && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "size-3.5" }),
										" ",
										supplier.email
									]
								}),
								supplier.address && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3.5" }),
										" ",
										supplier.address
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "sm",
							className: "mt-4",
							onClick: () => openEdit(supplier),
							children: "Editar"
						})
					]
				}, supplier.id);
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open,
			onOpenChange: setOpen,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: editing ? "Editar proveedor" : "Nuevo proveedor" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: submit,
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "name",
							children: "Nombre"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "name",
							value: form.name,
							maxLength: 120,
							onChange: (e) => setForm({
								...form,
								name: e.target.value
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "phone",
								children: "Teléfono"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "phone",
								value: form.phone,
								maxLength: 40,
								onChange: (e) => setForm({
									...form,
									phone: e.target.value
								})
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "email",
								children: "Email"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "email",
								type: "email",
								value: form.email,
								maxLength: 255,
								onChange: (e) => setForm({
									...form,
									email: e.target.value
								})
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "address",
							children: "Dirección"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "address",
							value: form.address,
							maxLength: 200,
							onChange: (e) => setForm({
								...form,
								address: e.target.value
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogFooter, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						disabled: saveSupplier.isPending,
						children: "Guardar"
					}) })
				]
			})] })
		})]
	});
}
//#endregion
export { SuppliersPage as component };
