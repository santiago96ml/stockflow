import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useCreateSale, useProducts, useSales } from "@/lib/data";
import { money, shortDate } from "@/lib/format";

export const Route = createFileRoute("/_authenticated/ventas")({
  head: () => ({
    meta: [
      { title: "Ventas — StockFlow" },
      { name: "description", content: "Registrá ventas y descontá stock automáticamente." },
      { property: "og:title", content: "Ventas — StockFlow" },
      { property: "og:description", content: "Registro de ventas de tu comercio." },
    ],
  }),
  component: SalesPage,
});

function SalesPage() {
  const { data: products = [] } = useProducts();
  const { data: sales = [] } = useSales();
  const createSale = useCreateSale();

  const [productId, setProductId] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [unitPrice, setUnitPrice] = useState(0);

  useEffect(() => {
    const product = products.find((p) => p.id === productId);
    if (product) setUnitPrice(Number(product.sale_price));
  }, [productId, products]);

  const productName = (id: string) => products.find((p) => p.id === id)?.name ?? "Producto eliminado";
  const todayTotal = sales
    .filter((s) => new Date(s.created_at).toDateString() === new Date().toDateString())
    .reduce((acc, s) => acc + s.quantity * Number(s.unit_price), 0);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!productId) {
      toast.error("Elegí un producto");
      return;
    }
    if (quantity <= 0) {
      toast.error("La cantidad debe ser mayor a cero");
      return;
    }
    createSale.mutate(
      { product_id: productId, quantity: Number(quantity), unit_price: Number(unitPrice) },
      {
        onSuccess: () => {
          toast.success("Venta registrada");
          setQuantity(1);
        },
        onError: (error) => toast.error(error.message),
      },
    );
  }

  return (
    <AppShell title="Ventas" subtitle={`Hoy llevás ${money(todayTotal)} vendidos`}>
      <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
        <form onSubmit={submit} className="surface-panel h-fit space-y-4 p-5">
          <h2 className="font-display text-base font-semibold">Registrar venta</h2>

          <div className="space-y-2">
            <Label>Producto</Label>
            <Select value={productId} onValueChange={setProductId}>
              <SelectTrigger>
                <SelectValue placeholder="Elegí un producto" />
              </SelectTrigger>
              <SelectContent>
                {products.map((p) => (
                  <SelectItem key={p.id} value={p.id}>
                    {p.name} · stock {p.stock}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="qty">Cantidad</Label>
              <Input
                id="qty"
                type="number"
                min={1}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="price">Precio unitario</Label>
              <Input
                id="price"
                type="number"
                min={0}
                step="0.01"
                value={unitPrice}
                onChange={(e) => setUnitPrice(Number(e.target.value))}
              />
            </div>
          </div>

          <p className="text-sm text-muted-foreground">
            Total: <span className="font-medium text-foreground">{money(quantity * unitPrice)}</span>
          </p>

          <Button type="submit" className="w-full" disabled={createSale.isPending}>
            Registrar venta
          </Button>
        </form>

        <div className="surface-panel overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Fecha</TableHead>
                <TableHead>Producto</TableHead>
                <TableHead className="text-right">Cantidad</TableHead>
                <TableHead className="text-right">Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sales.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} className="py-10 text-center text-sm text-muted-foreground">
                    Todavía no registraste ventas.
                  </TableCell>
                </TableRow>
              )}
              {sales.slice(0, 100).map((s) => (
                <TableRow key={s.id}>
                  <TableCell className="whitespace-nowrap text-muted-foreground">
                    {shortDate(s.created_at)}
                  </TableCell>
                  <TableCell className="font-medium">{productName(s.product_id)}</TableCell>
                  <TableCell className="text-right tabular-nums">{s.quantity}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    {money(s.quantity * Number(s.unit_price))}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </AppShell>
  );
}
