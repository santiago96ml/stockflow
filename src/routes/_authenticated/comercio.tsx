import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useProfile, useUpdateBusiness } from "@/lib/data";

export const Route = createFileRoute("/_authenticated/comercio")({
  head: () => ({
    meta: [
      { title: "Mi comercio — StockFlow" },
      { name: "description", content: "Datos de tu comercio: nombre, dirección, teléfono y horarios." },
      { property: "og:title", content: "Mi comercio — StockFlow" },
      { property: "og:description", content: "Configuración del comercio en StockFlow." },
    ],
  }),
  component: BusinessPage,
});

function BusinessPage() {
  const { data: profile } = useProfile();
  const updateBusiness = useUpdateBusiness();
  const business = profile?.businesses ?? null;

  const [form, setForm] = useState({ name: "", address: "", phone: "", hours: "" });

  useEffect(() => {
    if (business) {
      setForm({
        name: business.name ?? "",
        address: business.address ?? "",
        phone: business.phone ?? "",
        hours: business.hours ?? "",
      });
    }
  }, [business]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error("El nombre es obligatorio");
      return;
    }
    updateBusiness.mutate(
      {
        name: form.name.trim(),
        address: form.address.trim() || null,
        phone: form.phone.trim() || null,
        hours: form.hours.trim() || null,
      },
      {
        onSuccess: () => toast.success("Datos actualizados"),
        onError: (error) => toast.error(error.message),
      },
    );
  }

  return (
    <AppShell title="Mi comercio" subtitle="Los datos que aparecen en tus pedidos">
      <form onSubmit={submit} className="surface-panel max-w-xl space-y-4 p-6">
        <div className="space-y-2">
          <Label htmlFor="name">Nombre del comercio</Label>
          <Input
            id="name"
            value={form.name}
            maxLength={120}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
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
            <Label htmlFor="hours">Horarios</Label>
            <Input
              id="hours"
              value={form.hours}
              maxLength={120}
              placeholder="Lun a Sáb 8 a 21 h"
              onChange={(e) => setForm({ ...form, hours: e.target.value })}
            />
          </div>
        </div>
        <Button type="submit" disabled={updateBusiness.isPending}>
          Guardar cambios
        </Button>
      </form>
    </AppShell>
  );
}
