import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { useState } from "react";
import { Loader2, Store } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useCreateBusiness, useProfile } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) throw redirect({ to: "/auth" });
    return { user: data.user };
  },
  component: AuthenticatedLayout,
});

function AuthenticatedLayout() {
  const { data: profile, isLoading } = useProfile();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="size-5 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!profile?.business_id) return <BusinessOnboarding />;

  return <Outlet />;
}

function BusinessOnboarding() {
  const createBusiness = useCreateBusiness();
  const [form, setForm] = useState({ name: "", address: "", phone: "", hours: "" });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error("Ingresá el nombre del comercio");
      return;
    }
    createBusiness.mutate(form, {
      onSuccess: () => toast.success("Comercio creado"),
      onError: (error) => toast.error(error.message),
    });
  }

  return (
    <div className="hero-glow flex min-h-screen items-center justify-center px-5 py-12">
      <form onSubmit={submit} className="surface-panel w-full max-w-lg space-y-5 p-7">
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Store className="size-4" />
          </span>
          <div>
            <h1 className="font-display text-xl font-semibold">Configurá tu comercio</h1>
            <p className="text-sm text-muted-foreground">Un paso y empezamos.</p>
          </div>
        </div>

        {(
          [
            ["name", "Nombre del comercio", "Almacén Don Pedro"],
            ["address", "Dirección", "Av. Siempreviva 742"],
            ["phone", "Teléfono", "+54 11 5555 5555"],
            ["hours", "Horarios", "Lun a Sáb de 8 a 21"],
          ] as const
        ).map(([key, label, placeholder]) => (
          <div key={key} className="space-y-2">
            <Label htmlFor={key}>{label}</Label>
            <Input
              id={key}
              value={form[key]}
              placeholder={placeholder}
              maxLength={160}
              onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
            />
          </div>
        ))}

        <Button type="submit" className="w-full" disabled={createBusiness.isPending}>
          {createBusiness.isPending && <Loader2 className="size-4 animate-spin" />}
          Crear comercio
        </Button>
      </form>
    </div>
  );
}
