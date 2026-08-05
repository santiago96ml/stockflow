import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Copy, FileDown, MessageCircle, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useCreateOrder, useProducts, useSales, useSuppliers } from "@/lib/data";
import { buildRecommendations, computeReplenishment } from "@/lib/replenishment";
import { money, num } from "@/lib/format";
import { buildOrderText, downloadOrderPdf, whatsappLink } from "@/lib/order-export";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/reposicion")({
  head: () => ({
    meta: [
      { title: "Reposición inteligente — StockFlow" },
      {
        name: "description",
        content: "Días restantes de stock, cantidad sugerida y pedidos agrupados por proveedor.",
      },
      { property: "og:title", content: "Reposición inteligente — StockFlow" },
      { property: "og:description", content: "Generá el pedido a tus proveedores en un clic." },
    ],
  }),
  component: ReplenishmentPage,
});

function ReplenishmentPage() {
  const { data: products = [] } = useProducts();
  const { data: sales = [] } = useSales();
  const { data: suppliers = [] } = useSuppliers();
  const createOrder = useCreateOrder();

  const rows = useMemo(() => computeReplenishment(products, sales), [products, sales]);
  const recommendations = useMemo(() => buildRecommendations(products, sales), [products, sales]);

  const [draft, setDraft] = useState<Record<string, number> | null>(null);

  const needsRestock = rows.filter((r) => r.suggestedQty > 0 && r.status !== "ok");

  function generateOrder() {
    if (needsRestock.length === 0) {
      toast.info("Por ahora no hay nada urgente para reponer.");
      return;
    }
    setDraft(Object.fromEntries(needsRestock.map((r) => [r.product.id, r.suggestedQty])));
  }

  const groups = useMemo(() => {
    if (!draft) return [];
    const map = new Map<
      string,
      { supplierId: string | null; supplierName: string; items: { id: string; name: string; qty: number; price: number }[] }
    >();
    for (const [productId, qty] of Object.entries(draft)) {
      if (qty <= 0) continue;
      const product = products.find((p) => p.id === productId);
      if (!product) continue;
      const key = product.supplier_id ?? "sin-proveedor";
      const supplierName =
        suppliers.find((s) => s.id === product.supplier_id)?.name ?? "Sin proveedor asignado";
      if (!map.has(key))
        map.set(key, { supplierId: product.supplier_id, supplierName, items: [] });
      map.get(key)!.items.push({
        id: product.id,
        name: product.name,
        qty,
        price: Number(product.purchase_price),
      });
    }
    return Array.from(map.values());
  }, [draft, products, suppliers]);

  return (
    <AppShell
      title="Reposición inteligente"
      subtitle="Qué se agota, cuándo y cuánto conviene comprar"
      actions={
        <Button onClick={generateOrder}>
          <Sparkles className="size-4" /> Generar pedido
        </Button>
      }
    >
      <div className="surface-panel overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Producto</TableHead>
              <TableHead className="text-right">Stock</TableHead>
              <TableHead className="text-right">Promedio/día</TableHead>
              <TableHead>Proyección</TableHead>
              <TableHead className="text-right">Sugerido</TableHead>
              <TableHead>Estado</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="py-10 text-center text-sm text-muted-foreground">
                  Cargá productos y ventas para que el motor empiece a calcular.
                </TableCell>
              </TableRow>
            )}
            {rows.map((row) => (
              <TableRow key={row.product.id}>
                <TableCell className="font-medium">{row.product.name}</TableCell>
                <TableCell className="text-right tabular-nums">{row.product.stock}</TableCell>
                <TableCell className="text-right tabular-nums text-muted-foreground">
                  {num(row.recentDailyAverage || row.dailyAverage)}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {row.product.stock <= 0
                    ? "Agotado"
                    : row.daysLeft === null
                      ? "Sin ventas registradas"
                      : `Se agotará en aprox. ${Math.max(1, Math.round(row.daysLeft))} días`}
                </TableCell>
                <TableCell className="text-right tabular-nums font-medium">
                  {row.suggestedQty > 0 ? row.suggestedQty : "—"}
                </TableCell>
                <TableCell>
                  <Badge
                    variant={
                      row.status === "agotado" || row.status === "critico"
                        ? "destructive"
                        : row.status === "bajo"
                          ? "secondary"
                          : "outline"
                    }
                  >
                    {row.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {draft && (
        <section className="mt-8 space-y-4">
          <h2 className="text-lg font-semibold">Pedido sugerido por proveedor</h2>
          {groups.length === 0 && (
            <p className="text-sm text-muted-foreground">No quedaron productos en el pedido.</p>
          )}
          {groups.map((group) => {
            const total = group.items.reduce((acc, i) => acc + i.qty * i.price, 0);
            const supplier = suppliers.find((s) => s.id === group.supplierId);
            const text = buildOrderText(group.supplierName, group.items);
            return (
              <div key={group.supplierName} className="surface-panel p-5">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-base font-semibold">{group.supplierName}</h3>
                    <p className="text-sm text-muted-foreground">
                      {group.items.length} productos · estimado {money(total)}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        void navigator.clipboard.writeText(text);
                        toast.success("Pedido copiado");
                      }}
                    >
                      <Copy className="size-4" /> Copiar
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => downloadOrderPdf(group.supplierName, group.items)}
                    >
                      <FileDown className="size-4" /> PDF
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => window.open(whatsappLink(supplier?.phone ?? null, text), "_blank")}
                    >
                      <MessageCircle className="size-4" /> WhatsApp
                    </Button>
                    <Button
                      size="sm"
                      onClick={() =>
                        createOrder.mutate(
                          {
                            supplier_id: group.supplierId,
                            items: group.items.map((i) => ({
                              product_id: i.id,
                              quantity: i.qty,
                              unit_price: i.price,
                            })),
                          },
                          {
                            onSuccess: () => toast.success("Pedido confirmado"),
                            onError: (error) => toast.error(error.message),
                          },
                        )
                      }
                    >
                      Confirmar pedido
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  {group.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-4 rounded-lg border border-border px-3 py-2"
                    >
                      <span className="text-sm">{item.name}</span>
                      <Input
                        type="number"
                        min={0}
                        className="w-24"
                        value={item.qty}
                        onChange={(e) =>
                          setDraft((d) => ({ ...(d ?? {}), [item.id]: Number(e.target.value) }))
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </section>
      )}

      <section className="mt-10">
        <h2 className="mb-1 text-lg font-semibold">Recomendaciones</h2>
        <p className="mb-4 text-sm text-muted-foreground">
          Sugerencias generadas a partir de tu historial. Nunca modifican datos por su cuenta.
        </p>
        {recommendations.length === 0 ? (
          <div className="surface-panel p-8 text-center text-sm text-muted-foreground">
            Todavía no hay suficiente historial para recomendar acciones.
          </div>
        ) : (
          <ul className="grid gap-2 md:grid-cols-2">
            {recommendations.map((rec) => (
              <li key={rec.id} className="surface-panel flex gap-3 p-4">
                <Sparkles className={cn("mt-0.5 size-4 shrink-0 text-primary")} />
                <div>
                  <p className="text-sm font-medium">{rec.title}</p>
                  <p className="text-sm text-muted-foreground">{rec.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </AppShell>
  );
}
