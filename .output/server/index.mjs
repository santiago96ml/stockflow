globalThis.__nitro_main__ = import.meta.url;
import { n as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { r as FastResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/assets/app-shell-oNjs0wAU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"129b-SdaY8EXpQeGohsxeLyxhnu1kyEg\"",
		"mtime": "2026-08-05T02:34:36.570Z",
		"size": 4763,
		"path": "../public/assets/app-shell-oNjs0wAU.js"
	},
	"/assets/badge-DtiqRITe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2fd-J9BR5u1X4Yj5b6eJJjBcXgKgE7c\"",
		"mtime": "2026-08-05T02:34:36.570Z",
		"size": 765,
		"path": "../public/assets/badge-DtiqRITe.js"
	},
	"/assets/auth-Dsm24U4A.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2ac5-6muG5YLaWZZkwahprDHYkn0pTu4\"",
		"mtime": "2026-08-05T02:34:36.570Z",
		"size": 10949,
		"path": "../public/assets/auth-Dsm24U4A.js"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0\"",
		"mtime": "2026-08-05T01:50:49.975Z",
		"size": 160,
		"path": "../public/robots.txt"
	},
	"/assets/boxes-DgBLGxY-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"349-3n7BsyNQO9MuRUsStFCUjeWk6g4\"",
		"mtime": "2026-08-05T02:34:36.570Z",
		"size": 841,
		"path": "../public/assets/boxes-DgBLGxY-.js"
	},
	"/assets/button-BHGKtOnU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"814b-g4pKmE6OZ8O6YNIE5fbZzbETu64\"",
		"mtime": "2026-08-05T02:34:36.570Z",
		"size": 33099,
		"path": "../public/assets/button-BHGKtOnU.js"
	},
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"4f95-3RXc3p2mhEAs1WBwaIvE0Y0uu0Y\"",
		"mtime": "2026-08-05T01:50:49.955Z",
		"size": 20373,
		"path": "../public/favicon.ico"
	},
	"/assets/Combination-Czj5Fvy7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5548-j4LRuj/Vgeb+vOvVpqaNhwt3b50\"",
		"mtime": "2026-08-05T02:34:36.570Z",
		"size": 21832,
		"path": "../public/assets/Combination-Czj5Fvy7.js"
	},
	"/assets/comercio-CzgPsxi0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"80a-zQadQP7nn/ZHn5ZZMXR9CyD4tfE\"",
		"mtime": "2026-08-05T02:34:36.570Z",
		"size": 2058,
		"path": "../public/assets/comercio-CzgPsxi0.js"
	},
	"/assets/dashboard-ClN5eD-J.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c99-Vf6D81pzbzIVrWL1ew3O4AUlg3E\"",
		"mtime": "2026-08-05T02:34:36.570Z",
		"size": 3225,
		"path": "../public/assets/dashboard-ClN5eD-J.js"
	},
	"/assets/dialog-CEzBJica.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a92-LJ1zUuA4ZdwrK4Y/Eo4xNJsJXUw\"",
		"mtime": "2026-08-05T02:34:36.570Z",
		"size": 6802,
		"path": "../public/assets/dialog-CEzBJica.js"
	},
	"/assets/data-BHZifCdz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c3d-Set1SV3JQoVqnW8PMD2UwlCOv4U\"",
		"mtime": "2026-08-05T02:34:36.570Z",
		"size": 15421,
		"path": "../public/assets/data-BHZifCdz.js"
	},
	"/assets/dist-D-iLa8Ek.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d01-GJqdF8xX6HZXiTKpmOe0SabSKcI\"",
		"mtime": "2026-08-05T02:34:36.579Z",
		"size": 7425,
		"path": "../public/assets/dist-D-iLa8Ek.js"
	},
	"/assets/dist-D-Tik7tn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c97-XDmt9SHVSB8W3B3Y/0nioeHMJcw\"",
		"mtime": "2026-08-05T02:34:36.579Z",
		"size": 7319,
		"path": "../public/assets/dist-D-Tik7tn.js"
	},
	"/assets/estadisticas-sMSryU10.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e63-/Ko+LQVaIKIlbmaCj/deAP/by1E\"",
		"mtime": "2026-08-05T02:34:36.580Z",
		"size": 3683,
		"path": "../public/assets/estadisticas-sMSryU10.js"
	},
	"/assets/format-BbrEnovu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"173-bLEd5RFbkmiufsbut+6E33oVf/A\"",
		"mtime": "2026-08-05T02:34:36.580Z",
		"size": 371,
		"path": "../public/assets/format-BbrEnovu.js"
	},
	"/assets/input-BL4aB5oj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"26b-A2kkMLJj96Zw0Dvplgx2JgQGotU\"",
		"mtime": "2026-08-05T02:34:36.581Z",
		"size": 619,
		"path": "../public/assets/input-BL4aB5oj.js"
	},
	"/assets/inventario-CsdKMKDF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12e7-FWLdrWCZJZ1j7pPebVD3ueML3cY\"",
		"mtime": "2026-08-05T02:34:36.581Z",
		"size": 4839,
		"path": "../public/assets/inventario-CsdKMKDF.js"
	},
	"/assets/loader-circle-CGnlqVIZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"86-u7JcQzEKm+AihpRizPlyN7Dbl/4\"",
		"mtime": "2026-08-05T02:34:36.581Z",
		"size": 134,
		"path": "../public/assets/loader-circle-CGnlqVIZ.js"
	},
	"/assets/label-BwOBZVSu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4a8-HtU9oCC7kEvEToSuG2IouHSIW6w\"",
		"mtime": "2026-08-05T02:34:36.581Z",
		"size": 1192,
		"path": "../public/assets/label-BwOBZVSu.js"
	},
	"/assets/proveedores-CStQzLjx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1244-qb71jq0s5pengCrABrW19PMW5fY\"",
		"mtime": "2026-08-05T02:34:36.583Z",
		"size": 4676,
		"path": "../public/assets/proveedores-CStQzLjx.js"
	},
	"/assets/replenishment-DLEVI4Fq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c4e-z4v5PKNJUkMwBcsaM/XbJUtUDi0\"",
		"mtime": "2026-08-05T02:34:36.583Z",
		"size": 3150,
		"path": "../public/assets/replenishment-DLEVI4Fq.js"
	},
	"/assets/productos-Dzqs4h5A.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1fb6-WkhX+YjPOellKF4s3Nr9qStS2RQ\"",
		"mtime": "2026-08-05T02:34:36.583Z",
		"size": 8118,
		"path": "../public/assets/productos-Dzqs4h5A.js"
	},
	"/assets/reposicion-BDDEynOF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2004-Ejq/Ry8eKNhq2huZmMO9VjLxzNI\"",
		"mtime": "2026-08-05T02:34:36.583Z",
		"size": 8196,
		"path": "../public/assets/reposicion-BDDEynOF.js"
	},
	"/assets/index-CDV_-B7j.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9b5f4-y+GQLNyqkpYu7ecqLiGWu2tPzYc\"",
		"mtime": "2026-08-05T02:34:36.570Z",
		"size": 636404,
		"path": "../public/assets/index-CDV_-B7j.js"
	},
	"/assets/route-D46TWkqS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"83e-uwS13YiLPWWmvnBaBrDur1xXlNk\"",
		"mtime": "2026-08-05T02:34:36.583Z",
		"size": 2110,
		"path": "../public/assets/route-D46TWkqS.js"
	},
	"/assets/styles-Aw7lDZF5.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1333a-PDECyH3kp5N8YGk9ztTf63ZCrW4\"",
		"mtime": "2026-08-05T02:34:36.590Z",
		"size": 78650,
		"path": "../public/assets/styles-Aw7lDZF5.css"
	},
	"/assets/routes-mPcLmgy1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cc9-AcC9K84v2uqBnGkUE0SvugD0+3I\"",
		"mtime": "2026-08-05T02:34:36.583Z",
		"size": 3273,
		"path": "../public/assets/routes-mPcLmgy1.js"
	},
	"/assets/select-BShJQpdl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bd2a-ou23ReM1GtkI73uO473YH1nrTgw\"",
		"mtime": "2026-08-05T02:34:36.587Z",
		"size": 48426,
		"path": "../public/assets/select-BShJQpdl.js"
	},
	"/assets/stat-card-DC75t-6U.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"414-eYAoEQAvFmzJ7KYDfgyl+lw7/Mo\"",
		"mtime": "2026-08-05T02:34:36.587Z",
		"size": 1044,
		"path": "../public/assets/stat-card-DC75t-6U.js"
	},
	"/assets/table-DlRcGvwg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"66a-YhjGSDN8JMOxxFpjGtHJ1D/Q6Ug\"",
		"mtime": "2026-08-05T02:34:36.589Z",
		"size": 1642,
		"path": "../public/assets/table-DlRcGvwg.js"
	},
	"/assets/trending-up-D-Kt1g8W.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a5-I8lffT3FI4E3rbXUeGtt1dFfFH4\"",
		"mtime": "2026-08-05T02:34:36.589Z",
		"size": 165,
		"path": "../public/assets/trending-up-D-Kt1g8W.js"
	},
	"/assets/useStore-DDeHgE77.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36b1-UCXDzY68H1zt79+qO//buTvw2ac\"",
		"mtime": "2026-08-05T02:34:36.590Z",
		"size": 14001,
		"path": "../public/assets/useStore-DDeHgE77.js"
	},
	"/assets/truck-C1F-Elqh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"345-g9XWSdCxubw25MssC2TYbFHzQiY\"",
		"mtime": "2026-08-05T02:34:36.589Z",
		"size": 837,
		"path": "../public/assets/truck-C1F-Elqh.js"
	},
	"/assets/ventas-Coqz-CCW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dc0-e50Ex/N4DlbvaecnGL9vC32ep3g\"",
		"mtime": "2026-08-05T02:34:36.590Z",
		"size": 3520,
		"path": "../public/assets/ventas-Coqz-CCW.js"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_Ka5EKR = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_Ka5EKR
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
