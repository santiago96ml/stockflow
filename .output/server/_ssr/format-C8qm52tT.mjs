//#region node_modules/.nitro/vite/services/ssr/assets/format-C8qm52tT.js
var money = (value) => new Intl.NumberFormat("es-AR", {
	style: "currency",
	currency: "ARS",
	maximumFractionDigits: 0
}).format(Number.isFinite(value) ? value : 0);
var num = (value) => new Intl.NumberFormat("es-AR", { maximumFractionDigits: 1 }).format(Number.isFinite(value) ? value : 0);
var shortDate = (iso) => new Intl.DateTimeFormat("es-AR", {
	day: "2-digit",
	month: "short",
	hour: "2-digit",
	minute: "2-digit"
}).format(new Date(iso));
//#endregion
export { num as n, shortDate as r, money as t };
