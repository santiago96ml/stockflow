import { money } from "@/lib/format";

export type OrderItem = { name: string; qty: number; price: number };

export function buildOrderText(supplierName: string, items: OrderItem[]) {
  const lines = items.map((i) => `• ${i.name} — ${i.qty} u.`);
  const total = items.reduce((acc, i) => acc + i.qty * i.price, 0);
  return [
    `Pedido para ${supplierName}`,
    "",
    ...lines,
    "",
    `Total estimado: ${money(total)}`,
  ].join("\n");
}

export function whatsappLink(phone: string | null, text: string) {
  const digits = (phone ?? "").replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function downloadOrderPdf(supplierName: string, items: OrderItem[]) {
  const total = items.reduce((acc, i) => acc + i.qty * i.price, 0);
  const rows = items
    .map(
      (i) =>
        `<tr><td>${escapeHtml(i.name)}</td><td style="text-align:right">${i.qty}</td><td style="text-align:right">${money(
          i.qty * i.price,
        )}</td></tr>`,
    )
    .join("");

  const html = `<!doctype html><html><head><meta charset="utf-8"><title>Pedido ${escapeHtml(
    supplierName,
  )}</title><style>
    body{font-family:system-ui,sans-serif;padding:40px;color:#111}
    h1{font-size:20px;margin-bottom:4px}
    p{color:#666;margin-top:0;font-size:13px}
    table{width:100%;border-collapse:collapse;margin-top:24px;font-size:14px}
    th,td{padding:8px 6px;border-bottom:1px solid #e5e5e5}
    th{text-align:left;font-size:12px;text-transform:uppercase;color:#888}
    tfoot td{font-weight:600;border-bottom:none}
  </style></head><body>
    <h1>Pedido — ${escapeHtml(supplierName)}</h1>
    <p>Generado con StockFlow · ${new Date().toLocaleDateString("es-AR")}</p>
    <table>
      <thead><tr><th>Producto</th><th style="text-align:right">Cantidad</th><th style="text-align:right">Estimado</th></tr></thead>
      <tbody>${rows}</tbody>
      <tfoot><tr><td colspan="2">Total estimado</td><td style="text-align:right">${money(total)}</td></tr></tfoot>
    </table>
    <script>window.onload=()=>window.print()</script>
  </body></html>`;

  const win = window.open("", "_blank");
  if (!win) return;
  win.document.write(html);
  win.document.close();
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"]/g, (c) =>
    c === "&" ? "&amp;" : c === "<" ? "&lt;" : c === ">" ? "&gt;" : "&quot;",
  );
}
