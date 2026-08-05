import { r as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-DeCw71zr.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { d as useRouterState, v as Link, y as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { i as useQueryClient } from "../_libs/tanstack__react-query.mjs";
import { n as cn, t as Button } from "./button-DRsC1qZi.mjs";
import { A as ChartColumn, C as LayoutDashboard, c as Store, g as Package, j as Boxes, l as Sparkles, r as Truck, u as ShoppingCart, v as Menu, x as LogOut } from "../_libs/lucide-react.mjs";
import { u as useProfile } from "./data-CU0kiD0G.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app-shell-DjPyzUxr.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var nav = [
	{
		to: "/dashboard",
		label: "Dashboard",
		icon: LayoutDashboard
	},
	{
		to: "/productos",
		label: "Productos",
		icon: Package
	},
	{
		to: "/inventario",
		label: "Inventario",
		icon: Boxes
	},
	{
		to: "/ventas",
		label: "Ventas",
		icon: ShoppingCart
	},
	{
		to: "/reposicion",
		label: "Reposición",
		icon: Sparkles
	},
	{
		to: "/proveedores",
		label: "Proveedores",
		icon: Truck
	},
	{
		to: "/estadisticas",
		label: "Estadísticas",
		icon: ChartColumn
	},
	{
		to: "/comercio",
		label: "Mi comercio",
		icon: Store
	}
];
function AppShell({ title, subtitle, actions, children }) {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const { data: profile } = useProfile();
	const navigate = useNavigate();
	const queryClient = useQueryClient();
	const [open, setOpen] = (0, import_react.useState)(false);
	async function signOut() {
		await queryClient.cancelQueries();
		queryClient.clear();
		await supabase.auth.signOut();
		navigate({
			to: "/auth",
			replace: true
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: cn("fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-sidebar-border bg-sidebar px-3 py-5 transition-transform lg:translate-x-0", open ? "translate-x-0" : "-translate-x-full"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/dashboard",
						className: "mb-8 flex items-center gap-2 px-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Boxes, { className: "size-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-lg font-semibold tracking-tight",
							children: "StockFlow"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "flex flex-1 flex-col gap-1",
						children: nav.map(({ to, label, icon: Icon }) => {
							const active = pathname === to;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to,
								onClick: () => setOpen(false),
								className: cn("flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground", active && "bg-sidebar-accent text-sidebar-accent-foreground"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: cn("size-4", active && "text-primary") }), label]
							}, to);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-t border-sidebar-border pt-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-3 pb-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-sm font-medium",
								children: profile?.businesses?.name ?? "Mi comercio"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-xs text-muted-foreground",
								children: profile?.email
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "ghost",
							size: "sm",
							className: "w-full justify-start gap-3",
							onClick: signOut,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-4" }), "Cerrar sesión"]
						})]
					})
				]
			}),
			open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				"aria-label": "Cerrar menú",
				className: "fixed inset-0 z-30 bg-background/70 lg:hidden",
				onClick: () => setOpen(false)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lg:pl-64",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "sticky top-0 z-20 flex flex-wrap items-center gap-3 border-b border-border bg-background/80 px-5 py-4 backdrop-blur md:px-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "icon",
							className: "lg:hidden",
							onClick: () => setOpen((v) => !v),
							"aria-label": "Abrir menú",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "truncate text-xl font-semibold",
								children: title
							}), subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-sm text-muted-foreground",
								children: subtitle
							})]
						}),
						actions
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					className: "fade-up px-5 py-6 md:px-8 md:py-8",
					children
				})]
			})
		]
	});
}
//#endregion
export { AppShell as t };
