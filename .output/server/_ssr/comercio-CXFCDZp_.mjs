import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Button } from "./button-DRsC1qZi.mjs";
import { t as Input } from "./input-DicJzR9-.mjs";
import { t as Label } from "./label-B4PTMSG2.mjs";
import { h as useUpdateBusiness, u as useProfile } from "./data-CU0kiD0G.mjs";
import { t as AppShell } from "./app-shell-DjPyzUxr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/comercio-CXFCDZp_.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function BusinessPage() {
	const { data: profile } = useProfile();
	const updateBusiness = useUpdateBusiness();
	const business = profile?.businesses ?? null;
	const [form, setForm] = (0, import_react.useState)({
		name: "",
		address: "",
		phone: "",
		hours: ""
	});
	(0, import_react.useEffect)(() => {
		if (business) setForm({
			name: business.name ?? "",
			address: business.address ?? "",
			phone: business.phone ?? "",
			hours: business.hours ?? ""
		});
	}, [business]);
	function submit(e) {
		e.preventDefault();
		if (!form.name.trim()) {
			toast.error("El nombre es obligatorio");
			return;
		}
		updateBusiness.mutate({
			name: form.name.trim(),
			address: form.address.trim() || null,
			phone: form.phone.trim() || null,
			hours: form.hours.trim() || null
		}, {
			onSuccess: () => toast.success("Datos actualizados"),
			onError: (error) => toast.error(error.message)
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Mi comercio",
		subtitle: "Los datos que aparecen en tus pedidos",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: submit,
			className: "surface-panel max-w-xl space-y-4 p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "name",
						children: "Nombre del comercio"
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
							htmlFor: "hours",
							children: "Horarios"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "hours",
							value: form.hours,
							maxLength: 120,
							placeholder: "Lun a Sáb 8 a 21 h",
							onChange: (e) => setForm({
								...form,
								hours: e.target.value
							})
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					disabled: updateBusiness.isPending,
					children: "Guardar cambios"
				})
			]
		})
	});
}
//#endregion
export { BusinessPage as component };
