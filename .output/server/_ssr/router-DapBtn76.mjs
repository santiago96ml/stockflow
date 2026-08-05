import { r as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-DeCw71zr.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { L as redirect, _ as createRootRouteWithContext, b as useRouter, g as createFileRoute, h as lazyRouteComponent, l as Scripts, m as Outlet, p as createRouter, u as HeadContent, v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { r as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { n as objectType, t as enumType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-DapBtn76.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var styles_default = "/assets/styles-Aw7lDZF5.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message,
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$11 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "StockFlow — Nunca te quedes sin lo que más vendés" },
			{
				name: "description",
				content: "Software de reposición inteligente para almacenes, kioscos y supermercados. Calculá cuándo se agota cada producto y generá el pedido a tus proveedores en un clic."
			},
			{
				name: "author",
				content: "StockFlow"
			},
			{
				property: "og:title",
				content: "StockFlow — Nunca te quedes sin lo que más vendés"
			},
			{
				property: "og:description",
				content: "Software de reposición inteligente para almacenes, kioscos y supermercados. Calculá cuándo se agota cada producto y generá el pedido a tus proveedores en un clic."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:title",
				content: "StockFlow — Nunca te quedes sin lo que más vendés"
			},
			{
				name: "twitter:description",
				content: "Software de reposición inteligente para almacenes, kioscos y supermercados. Calculá cuándo se agota cada producto y generá el pedido a tus proveedores en un clic."
			},
			{
				property: "og:image",
				content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/54e975c3-4b49-4ee7-b6e7-0905b4859487/id-preview-25277107--16688f8b-68af-4d16-8730-901259224edf.lovable.app-1785811014937.png"
			},
			{
				name: "twitter:image",
				content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/54e975c3-4b49-4ee7-b6e7-0905b4859487/id-preview-25277107--16688f8b-68af-4d16-8730-901259224edf.lovable.app-1785811014937.png"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap"
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				type: "image/x-icon"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "es",
		className: "dark",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$11.useRouteContext();
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		const { data } = supabase.auth.onAuthStateChange((event) => {
			if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
			router.invalidate();
			if (event !== "SIGNED_OUT") queryClient.invalidateQueries();
		});
		return () => data.subscription.unsubscribe();
	}, [router, queryClient]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
		client: queryClient,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
			position: "top-right",
			richColors: true
		})]
	});
}
var $$splitComponentImporter$10 = () => import("./routes-B6QboU9a.mjs");
var Route$10 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "StockFlow — Nunca te quedes sin lo que más vendés" },
		{
			name: "description",
			content: "Software de reposición inteligente para almacenes, kioscos y supermercados. Calculá cuándo se agota cada producto y generá el pedido a tus proveedores en un clic."
		},
		{
			property: "og:title",
			content: "StockFlow — Nunca te quedes sin lo que más vendés"
		},
		{
			property: "og:description",
			content: "Software de reposición inteligente para almacenes, kioscos y supermercados. Calculá cuándo se agota cada producto y generá el pedido a tus proveedores en un clic."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./route-BSlNr_qh.mjs");
var Route$9 = createFileRoute("/_authenticated")({
	ssr: false,
	beforeLoad: async () => {
		const { data, error } = await supabase.auth.getUser();
		if (error || !data.user) throw redirect({ to: "/auth" });
		return { user: data.user };
	},
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./auth-BMbpsQzL.mjs");
var searchSchema = objectType({ mode: enumType(["login", "signup"]).optional() });
var Route$8 = createFileRoute("/auth")({
	validateSearch: searchSchema,
	head: () => ({ meta: [
		{ title: "Ingresar a StockFlow" },
		{
			name: "description",
			content: "Accedé a tu cuenta de StockFlow o creá una nueva para tu comercio."
		},
		{
			property: "og:title",
			content: "Ingresar a StockFlow"
		},
		{
			property: "og:description",
			content: "Accedé a tu cuenta de StockFlow."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./comercio-CXFCDZp_.mjs");
var Route$7 = createFileRoute("/_authenticated/comercio")({
	head: () => ({ meta: [
		{ title: "Mi comercio — StockFlow" },
		{
			name: "description",
			content: "Datos de tu comercio: nombre, dirección, teléfono y horarios."
		},
		{
			property: "og:title",
			content: "Mi comercio — StockFlow"
		},
		{
			property: "og:description",
			content: "Configuración del comercio en StockFlow."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./dashboard-CCxB9CAr.mjs");
var Route$6 = createFileRoute("/_authenticated/dashboard")({
	head: () => ({ meta: [
		{ title: "Dashboard — StockFlow" },
		{
			name: "description",
			content: "Resumen de stock, alertas inteligentes y ventas del día."
		},
		{
			property: "og:title",
			content: "Dashboard — StockFlow"
		},
		{
			property: "og:description",
			content: "Resumen de stock y alertas inteligentes."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./estadisticas-DCEUjGWr.mjs");
var Route$5 = createFileRoute("/_authenticated/estadisticas")({
	head: () => ({ meta: [
		{ title: "Estadísticas — StockFlow" },
		{
			name: "description",
			content: "Productos más vendidos, rotación y capital inmovilizado."
		},
		{
			property: "og:title",
			content: "Estadísticas — StockFlow"
		},
		{
			property: "og:description",
			content: "Análisis de ventas y stock de tu comercio."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./inventario-DL3BH12r.mjs");
var Route$4 = createFileRoute("/_authenticated/inventario")({
	head: () => ({ meta: [
		{ title: "Inventario — StockFlow" },
		{
			name: "description",
			content: "Entradas, salidas, ajustes de stock e historial de movimientos."
		},
		{
			property: "og:title",
			content: "Inventario — StockFlow"
		},
		{
			property: "og:description",
			content: "Movimientos de stock de tu comercio."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./productos-_EKsCErM.mjs");
var Route$3 = createFileRoute("/_authenticated/productos")({
	head: () => ({ meta: [
		{ title: "Productos — StockFlow" },
		{
			name: "description",
			content: "Creá, editá y buscá los productos de tu comercio."
		},
		{
			property: "og:title",
			content: "Productos — StockFlow"
		},
		{
			property: "og:description",
			content: "Gestión de productos de tu comercio."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./proveedores-BhLDQfVn.mjs");
var Route$2 = createFileRoute("/_authenticated/proveedores")({
	head: () => ({ meta: [
		{ title: "Proveedores — StockFlow" },
		{
			name: "description",
			content: "Gestioná tus proveedores y sus datos de contacto."
		},
		{
			property: "og:title",
			content: "Proveedores — StockFlow"
		},
		{
			property: "og:description",
			content: "Contactos de proveedores de tu comercio."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./reposicion-BcPiu2g3.mjs");
var Route$1 = createFileRoute("/_authenticated/reposicion")({
	head: () => ({ meta: [
		{ title: "Reposición inteligente — StockFlow" },
		{
			name: "description",
			content: "Días restantes de stock, cantidad sugerida y pedidos agrupados por proveedor."
		},
		{
			property: "og:title",
			content: "Reposición inteligente — StockFlow"
		},
		{
			property: "og:description",
			content: "Generá el pedido a tus proveedores en un clic."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./ventas-CPKfM5RX.mjs");
var Route = createFileRoute("/_authenticated/ventas")({
	head: () => ({ meta: [
		{ title: "Ventas — StockFlow" },
		{
			name: "description",
			content: "Registrá ventas y descontá stock automáticamente."
		},
		{
			property: "og:title",
			content: "Ventas — StockFlow"
		},
		{
			property: "og:description",
			content: "Registro de ventas de tu comercio."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$10.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$11
});
var AuthenticatedRouteRoute = Route$9.update({
	id: "/_authenticated",
	getParentRoute: () => Route$11
});
var AuthRoute = Route$8.update({
	id: "/auth",
	path: "/auth",
	getParentRoute: () => Route$11
});
var AuthenticatedRouteRouteChildren = {
	AuthenticatedComercioRoute: Route$7.update({
		id: "/comercio",
		path: "/comercio",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedDashboardRoute: Route$6.update({
		id: "/dashboard",
		path: "/dashboard",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedEstadisticasRoute: Route$5.update({
		id: "/estadisticas",
		path: "/estadisticas",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedInventarioRoute: Route$4.update({
		id: "/inventario",
		path: "/inventario",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedProductosRoute: Route$3.update({
		id: "/productos",
		path: "/productos",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedProveedoresRoute: Route$2.update({
		id: "/proveedores",
		path: "/proveedores",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedReposicionRoute: Route$1.update({
		id: "/reposicion",
		path: "/reposicion",
		getParentRoute: () => AuthenticatedRouteRoute
	}),
	AuthenticatedVentasRoute: Route.update({
		id: "/ventas",
		path: "/ventas",
		getParentRoute: () => AuthenticatedRouteRoute
	})
};
var rootRouteChildren = {
	IndexRoute,
	AuthenticatedRouteRoute: AuthenticatedRouteRoute._addFileChildren(AuthenticatedRouteRouteChildren),
	AuthRoute
};
var routeTree = Route$11._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { Route$8 as n, router_exports as t };
