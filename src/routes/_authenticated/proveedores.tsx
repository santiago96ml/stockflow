import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, Phone, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useDeleteSupplier, useProducts, useSaveSupplier, useSuppliers } from "@/lib/data";
import type { Supplier } from "@/lib/replenishment";

export const Route = createFileRoute("/_authenticated/proveedores")({
  head: () => ({
    meta: [
      { title: "Proveedores — StockFlow" },
      { name: "description", content: "Gestioná tus proveedores y sus datos de contacto." },
      { property: "og:title", content: "Proveedores — StockFlow" },
      { property: "og:description", content: "Contactos de proveedores de tu comercio." },
    ],
  }),
  component: SuppliersPage,
});

const empty = { name: "", phone: "", email: "", address: "" };

function SuppliersPage() {
  const { data: suppliers = [] } = useSuppliers();
  const { data: products = [] } = useProducts();
  const saveSupplier = useSaveSupplier();
  const deleteSupplier = useDeleteSupplier();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Supplier | null>(null);
  const [form, setForm] = useState(empty);

  function openNew() {
    setEditing(null);
    setForm(empty);
    setOpen(true);
  }

  function openEdit(supplier: Supplier) {
    setEditing(supplier);
    setForm({
      name: supplier.name,
      phone: supplier.phone ?? "",
      email: supplier.email ?? "",
      address: supplier.address ?? "",
    });
    setOpen(true);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error("El nombre es obligatorio");
      return;
    }
    saveSupplier.mutate(
      {
        ...(editing ? { id: editing.id } : {}),
        name: form.name.trim(),
        phone: form.phone.trim() || null,
        email: form.email.trim() || null,
        address: form.address.trim() || null,
      },
      {
        onSuccess: () => {
          toast.success(editing ? "Proveedor actualizado" : "Proveedor creado");
          setOpen(false);
        },
        onError: (error) => toast.error(error.message),
      },
    );
  }

  return (
    <AppShell
      title="Proveedores"
      subtitle="A quién le comprás y cómo contactarlo"
      actions={
        <Button onClick={openNew}>
          <Plus className="size-4" /> Nuevo proveedor
        </Button>
      }
    >
      {suppliers.length === 0 ? (
        <div className="surface-panel p-12 text-center">
          <p className="text-sm text-muted-foreground">
            Todavía no cargaste proveedores. Agregá el primero para agrupar tus pedidos.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {suppliers.map((supplier) => {
            const count = products.filter((p) => p.supplier_id === supplier.id).length;
            return (
              <div key={supplier.id} className="surface-panel p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-base font-semibold">{supplier.name}</h3>
                    <p className="text-xs text-muted-foreground">{count} productos asociados</p>
                  </div>
                  <button
                    onClick={() =>
                      deleteSupplier.mutate(supplier.id, {
                        onSuccess: () => toast.success("Proveedor eliminado"),
                        onError: (error) => toast.error(error.message),
                      })
                    }
                    className="text-muted-foreground transition-colors hover:text-destructive"
                    aria-label={`Eliminar ${supplier.name}`}
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>

                <div className="mt-4 space-y-1.5 text-sm text-muted-foreground">
                  {supplier.phone && (
                    <p className="flex items-center gap-2">
                      <Phone className="size-3.5" /> {supplier.phone}
                    </p>
                  )}
                  {supplier.email && (
                    <p className="flex items-center gap-2">
                      <Mail className="size-3.5" /> {supplier.email}
                    </p>
                  )}
                  {supplier.address && (
                    <p className="flex items-center gap-2">
                      <MapPin className="size-3.5" /> {supplier.address}
                    </p>
                  )}
                </div>

                <Button variant="outline" size="sm" className="mt-4" onClick={() => openEdit(supplier)}>
                  Editar
                </Button>
              </div>
            );
          })}
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing ? "Editar proveedor" : "Nuevo proveedor"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={submit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nombre</Label>
              <Input
                id="name"
                value={form.name}
                maxLength={120}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="phone">Teléfono</Label>
                <Input
                  id="phone"
                  value={form.phone}
                  maxLength={40}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={form.email}
                  maxLength={255}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Dirección</Label>
              <Input
                id="address"
                value={form.address}
                maxLength={200}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
              />
            </div>
            <DialogFooter>
              <Button type="submit" disabled={saveSupplier.isPending}>
                Guardar
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}
