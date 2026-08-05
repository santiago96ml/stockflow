import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { m as Outlet } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Button } from "./button-DRsC1qZi.mjs";
import { t as Input } from "./input-DicJzR9-.mjs";
import { t as Label } from "./label-B4PTMSG2.mjs";
import { S as LoaderCircle, c as Store } from "../_libs/lucide-react.mjs";
import { t as useCreateBusiness, u as useProfile } from "./data-CU0kiD0G.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/route-BSlNr_qh.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AuthenticatedLayout() {
	const { data: profile, isLoading } = useProfile();
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-5 animate-spin text-muted-foreground" })
	});
	if (!profile?.business_id) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BusinessOnboarding, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {});
}
function BusinessOnboarding() {
	const createBusiness = useCreateBusiness();
	const [form, setForm] = (0, import_react.useState)({
		name: "",
		address: "",
		phone: "",
		hours: ""
	});
	function submit(e) {
		e.preventDefault();
		if (!form.name.trim()) {
			toast.error("Ingresá el nombre del comercio");
			return;
		}
		createBusiness.mutate(form, {
			onSuccess: () => toast.success("Comercio creado"),
			onError: (error) => toast.error(error.message)
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "hero-glow flex min-h-screen items-center justify-center px-5 py-12",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: submit,
			className: "surface-panel w-full max-w-lg space-y-5 p-7",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "size-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-xl font-semibold",
						children: "Configurá tu comercio"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "Un paso y empezamos."
					})] })]
				}),
				[
					[
						"name",
						"Nombre del comercio",
						"Almacén Don Pedro"
					],
					[
						"address",
						"Dirección",
						"Av. Siempreviva 742"
					],
					[
						"phone",
						"Teléfono",
						"+54 11 5555 5555"
					],
					[
						"hours",
						"Horarios",
						"Lun a Sáb de 8 a 21"
					]
				].map(([key, label, placeholder]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: key,
						children: label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: key,
						value: form[key],
						placeholder,
						maxLength: 160,
						onChange: (e) => setForm((f) => ({
							...f,
							[key]: e.target.value
						}))
					})]
				}, key)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					type: "submit",
					className: "w-full",
					disabled: createBusiness.isPending,
					children: [createBusiness.isPending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), "Crear comercio"]
				})
			]
		})
	});
}
//#endregion
export { AuthenticatedLayout as component };
