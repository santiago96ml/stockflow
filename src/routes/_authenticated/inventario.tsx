import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowDownToLine, ArrowUpFromLine, Settings2 } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useCreateMovement, useMovements, useProducts } from "@/lib/data";
import { shortDate } from "@/lib/format";

export const Route = createFileRoute("/_authenticated/inventario")({
  head: () => ({
    meta: [
      { title: "Inventario — StockFlow" },
      { name: "description", content: "Entradas, salidas, ajustes de stock e historial de movimientos." },
      { property: "og:title", content: "Inventario — StockFlow" },
      { property: "og:description", content: "Movimientos de stock de tu comercio." },
    ],
  }),
  component: InventoryPage,
});

const types = [
  { value: "entrada", label: "Entrada de mercadería", icon: ArrowDownToLine },
  { value: "salida", label: "Salida manual", icon: ArrowUpFromLine },
  { value: "ajuste", label: "Ajuste de stock", icon: Settings2 },
] as const;

function InventoryPage() {
  const { data: products = [] } = useProducts();
  const { data: movements = [] } = useMovements();
  const createMovement = useCreateMovement();

  const [productId, setProductId] = useState("");
  const [type, setType] = useState<"entrada" | "salida" | "ajuste">("entrada");
  const [quantity, setQuantity] = useState(1);
  const [reason, setReason] = useState("");

  const productName = (id: string) => products.find((p) => p.id === id)?.name ?? "Producto eliminado";

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!productId) {
      toast.error("Elegí un producto");
      return;
    }
    if (quantity < 0) {
      toast.error("La cantidad no puede ser negativa");
      return;
    }
    createMovement.mutate(
      { product_id: productId, type, quantity: Number(quantity), reason: reason.trim() || null },
      {
        onSuccess: () => {
          toast.success("Movimiento registrado");
          setQuantity(1);
          setReason("");
        },
        onError: (error) => toast.error(error.message),
      },
    );
  }

  return (
    <AppShell title="Inventario" subtitle="Entradas, salidas y ajustes de stock">
      <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
        <form onSubmit={submit} className="surface-panel h-fit space-y-4 p-5">
          <h2 className="font-display text-base font-semibold">Nuevo movimiento</h2>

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

          <div className="space-y-2">
            <Label>Tipo</Label>
            <div className="grid gap-2">
              {types.map(({ value, label, icon: Icon }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setType(value)}
                  className={`flex items-center gap-3 rounded-lg border px-3 py-2 text-sm transition-colors ${
                    type === value
                      ? "border-primary/50 bg-accent text-foreground"
                      : "border-border text-muted-foreground hover:bg-accent"
                  }`}
                >
                  <Icon className="size-4" />
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="qty">{type === "ajuste" ? "Stock real contado" : "Cantidad"}</Label>
            <Input
              id="qty"
              type="number"
              min={0}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="reason">Motivo</Label>
            <Textarea
              id="reason"
              value={reason}
              maxLength={300}
              placeholder="Compra a proveedor, rotura, vencimiento, conteo…"
              onChange={(e) => setReason(e.target.value)}
            />
          </div>

          <Button type="submit" className="w-full" disabled={createMovement.isPending}>
            Registrar movimiento
          </Button>
        </form>

        <div className="surface-panel overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Fecha</TableHead>
                <TableHead>Producto</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead className="text-right">Cantidad</TableHead>
                <TableHead>Motivo</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {movements.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="py-10 text-center text-sm text-muted-foreground">
                    Todavía no hay movimientos registrados.
                  </TableCell>
                </TableRow>
              )}
              {movements.map((m) => (
                <TableRow key={m.id}>
                  <TableCell className="whitespace-nowrap text-muted-foreground">
                    {shortDate(m.created_at)}
                  </TableCell>
                  <TableCell className="font-medium">{productName(m.product_id)}</TableCell>
                  <TableCell>
                    <Badge variant={m.type === "entrada" ? "default" : "secondary"}>{m.type}</Badge>
                  </TableCell>
                  <TableCell className="text-right tabular-nums">{m.quantity}</TableCell>
                  <TableCell className="text-muted-foreground">{m.reason ?? "—"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </AppShell>
  );
}
