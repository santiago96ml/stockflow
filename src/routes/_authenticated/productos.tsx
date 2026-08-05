import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useDeleteProduct, useProducts, useSaveProduct, useSuppliers, type Product } from "@/lib/data";
import { money } from "@/lib/format";

export const Route = createFileRoute("/_authenticated/productos")({
  head: () => ({
    meta: [
      { title: "Productos — StockFlow" },
      { name: "description", content: "Creá, editá y buscá los productos de tu comercio." },
      { property: "og:title", content: "Productos — StockFlow" },
      { property: "og:description", content: "Gestión de productos de tu comercio." },
    ],
  }),
  component: ProductsPage,
});

const empty = {
  name: "",
  barcode: "",
  category: "",
  brand: "",
  image_url: "",
  sku: "",
  purchase_price: 0,
  sale_price: 0,
  stock: 0,
  min_stock: 0,
  ideal_stock: 0,
  supplier_id: "",
};

type FormState = typeof empty;

function ProductsPage() {
  const { data: products = [] } = useProducts();
  const { data: suppliers = [] } = useSuppliers();
  const saveProduct = useSaveProduct();
  const deleteProduct = useDeleteProduct();

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("todas");
  const [editing, setEditing] = useState<Product | null>(null);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<FormState>(empty);

  const categories = useMemo(
    () => Array.from(new Set(products.map((p) => p.category).filter(Boolean) as string[])),
    [products],
  );

  const filtered = products.filter((p) => {
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      [p.name, p.barcode, p.sku, p.brand].some((v) => v?.toLowerCase().includes(q));
    const matchesCategory = category === "todas" || p.category === category;
    return matchesQuery && matchesCategory;
  });

  function openNew() {
    setEditing(null);
    setForm(empty);
    setOpen(true);
  }

  function openEdit(product: Product) {
    setEditing(product);
    setForm({
      name: product.name,
      barcode: product.barcode ?? "",
      category: product.category ?? "",
      brand: product.brand ?? "",
      image_url: product.image_url ?? "",
      sku: product.sku ?? "",
      purchase_price: Number(product.purchase_price),
      sale_price: Number(product.sale_price),
      stock: product.stock,
      min_stock: product.min_stock,
      ideal_stock: product.ideal_stock,
      supplier_id: product.supplier_id ?? "",
    });
    setOpen(true);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error("El nombre es obligatorio");
      return;
    }
    saveProduct.mutate(
      {
        ...(editing ? { id: editing.id } : {}),
        name: form.name.trim(),
        barcode: form.barcode || null,
        category: form.category || null,
        brand: form.brand || null,
        image_url: form.image_url || null,
        sku: form.sku || null,
        purchase_price: Number(form.purchase_price),
        sale_price: Number(form.sale_price),
        stock: Number(form.stock),
        min_stock: Number(form.min_stock),
        ideal_stock: Number(form.ideal_stock),
        supplier_id: form.supplier_id || null,
      },
      {
        onSuccess: () => {
          toast.success(editing ? "Producto actualizado" : "Producto creado");
          setOpen(false);
        },
        onError: (error) => toast.error(error.message),
      },
    );
  }

  return (
    <AppShell
      title="Productos"
      subtitle={`${products.length} productos registrados`}
      actions={
        <Button onClick={openNew}>
          <Plus className="size-4" /> Nuevo producto
        </Button>
      }
    >
      <div className="mb-5 flex flex-wrap gap-3">
        <div className="relative min-w-56 flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder="Buscar por nombre, código, SKU o marca"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="w-52">
            <SelectValue placeholder="Categoría" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todas">Todas las categorías</SelectItem>
            {categories.map((c) => (
              <SelectItem key={c} value={c}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="surface-panel overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Producto</TableHead>
              <TableHead>Categoría</TableHead>
              <TableHead className="text-right">Compra</TableHead>
              <TableHead className="text-right">Venta</TableHead>
              <TableHead className="text-right">Stock</TableHead>
              <TableHead className="text-right">Mín / Ideal</TableHead>
              <TableHead />
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="py-10 text-center text-sm text-muted-foreground">
                  No hay productos que coincidan.
                </TableCell>
              </TableRow>
            )}
            {filtered.map((p) => (
              <TableRow key={p.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    {p.image_url ? (
                      <img
                        src={p.image_url}
                        alt={p.name}
                        loading="lazy"
                        className="size-9 rounded-md object-cover"
                      />
                    ) : (
                      <span className="flex size-9 items-center justify-center rounded-md bg-muted text-xs text-muted-foreground">
                        {p.name.slice(0, 2).toUpperCase()}
                      </span>
                    )}
                    <div>
                      <p className="font-medium">{p.name}</p>
                      <p className="text-xs text-muted-foreground">{p.brand || p.sku || "—"}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">{p.category ?? "—"}</TableCell>
                <TableCell className="text-right tabular-nums">{money(Number(p.purchase_price))}</TableCell>
                <TableCell className="text-right tabular-nums">{money(Number(p.sale_price))}</TableCell>
                <TableCell className="text-right">
                  <Badge
                    variant={
                      p.stock <= 0 ? "destructive" : p.stock < p.min_stock ? "secondary" : "outline"
                    }
                  >
                    {p.stock}
                  </Badge>
                </TableCell>
                <TableCell className="text-right tabular-nums text-muted-foreground">
                  {p.min_stock} / {p.ideal_stock}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-1">
                    <Button size="icon" variant="ghost" onClick={() => openEdit(p)} aria-label="Editar">
                      <Pencil className="size-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      aria-label="Eliminar"
                      onClick={() =>
                        deleteProduct.mutate(p.id, {
                          onSuccess: () => toast.success("Producto eliminado"),
                          onError: (error) => toast.error(error.message),
                        })
                      }
                    >
                      <Trash2 className="size-4 text-destructive" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>{editing ? "Editar producto" : "Nuevo producto"}</DialogTitle>
            <DialogDescription>Completá los datos del producto.</DialogDescription>
          </DialogHeader>
          <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
            <Field label="Nombre" className="sm:col-span-2">
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} maxLength={120} />
            </Field>
            <Field label="Código de barras">
              <Input value={form.barcode} onChange={(e) => setForm({ ...form, barcode: e.target.value })} />
            </Field>
            <Field label="SKU">
              <Input value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} />
            </Field>
            <Field label="Categoría">
              <Input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
            </Field>
            <Field label="Marca">
              <Input value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} />
            </Field>
            <Field label="URL de imagen" className="sm:col-span-2">
              <Input value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} />
            </Field>
            <Field label="Precio de compra">
              <Input
                type="number"
                min={0}
                step="0.01"
                value={form.purchase_price}
                onChange={(e) => setForm({ ...form, purchase_price: Number(e.target.value) })}
              />
            </Field>
            <Field label="Precio de venta">
              <Input
                type="number"
                min={0}
                step="0.01"
                value={form.sale_price}
                onChange={(e) => setForm({ ...form, sale_price: Number(e.target.value) })}
              />
            </Field>
            <Field label="Stock actual">
              <Input
                type="number"
                min={0}
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })}
              />
            </Field>
            <Field label="Stock mínimo">
              <Input
                type="number"
                min={0}
                value={form.min_stock}
                onChange={(e) => setForm({ ...form, min_stock: Number(e.target.value) })}
              />
            </Field>
            <Field label="Stock ideal">
              <Input
                type="number"
                min={0}
                value={form.ideal_stock}
                onChange={(e) => setForm({ ...form, ideal_stock: Number(e.target.value) })}
              />
            </Field>
            <Field label="Proveedor principal">
              <Select
                value={form.supplier_id || "none"}
                onValueChange={(v) => setForm({ ...form, supplier_id: v === "none" ? "" : v })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sin proveedor" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Sin proveedor</SelectItem>
                  {suppliers.map((s) => (
                    <SelectItem key={s.id} value={s.id}>
                      {s.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <DialogFooter className="sm:col-span-2">
              <Button type="submit" disabled={saveProduct.isPending}>
                {editing ? "Guardar cambios" : "Crear producto"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}

function Field({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <Label className="mb-2 block">{label}</Label>
      {children}
    </div>
  );
}
