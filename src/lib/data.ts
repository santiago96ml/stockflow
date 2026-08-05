import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Tables, TablesInsert } from "@/integrations/supabase/types";

export type Profile = Tables<"profiles">;
export type Business = Tables<"businesses">;
export type Product = Tables<"products">;
export type Supplier = Tables<"suppliers">;
export type Sale = Tables<"sales">;
export type Movement = Tables<"stock_movements">;

async function requireUser() {
  const { data } = await supabase.auth.getUser();
  if (!data.user) throw new Error("No autenticado");
  return data.user;
}

export function useProfile() {
  return useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      const user = await requireUser();
      const { data, error } = await supabase
        .from("profiles")
        .select("*, businesses(*)")
        .eq("id", user.id)
        .maybeSingle();
      if (error) throw error;
      return { ...(data as (Profile & { businesses: Business | null }) | null), email: user.email };
    },
  });
}

export function useBusinessId() {
  const { data } = useProfile();
  return data?.business_id ?? null;
}

export function useProducts() {
  const businessId = useBusinessId();
  return useQuery({
    queryKey: ["products", businessId],
    enabled: !!businessId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("name", { ascending: true });
      if (error) throw error;
      return data as Product[];
    },
  });
}

export function useSuppliers() {
  const businessId = useBusinessId();
  return useQuery({
    queryKey: ["suppliers", businessId],
    enabled: !!businessId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("suppliers")
        .select("*")
        .order("name", { ascending: true });
      if (error) throw error;
      return data as Supplier[];
    },
  });
}

export function useSales() {
  const businessId = useBusinessId();
  return useQuery({
    queryKey: ["sales", businessId],
    enabled: !!businessId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("sales")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(2000);
      if (error) throw error;
      return data as Sale[];
    },
  });
}

export function useMovements() {
  const businessId = useBusinessId();
  return useQuery({
    queryKey: ["movements", businessId],
    enabled: !!businessId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("stock_movements")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(500);
      if (error) throw error;
      return data as Movement[];
    },
  });
}

export function useOrders() {
  const businessId = useBusinessId();
  return useQuery({
    queryKey: ["orders", businessId],
    enabled: !!businessId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("orders")
        .select("*, suppliers(name), order_items(*, products(name))")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });
}

function useInvalidate() {
  const qc = useQueryClient();
  return () => {
    void qc.invalidateQueries({ queryKey: ["products"] });
    void qc.invalidateQueries({ queryKey: ["sales"] });
    void qc.invalidateQueries({ queryKey: ["movements"] });
    void qc.invalidateQueries({ queryKey: ["suppliers"] });
    void qc.invalidateQueries({ queryKey: ["orders"] });
  };
}

export function useSaveProduct() {
  const businessId = useBusinessId();
  const invalidate = useInvalidate();
  return useMutation({
    mutationFn: async (input: Partial<Product> & { id?: string }) => {
      if (!businessId) throw new Error("Falta el comercio");
      const { id, ...rest } = input;
      if (id) {
        const { error } = await supabase.from("products").update(rest).eq("id", id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("products")
          .insert({ ...rest, business_id: businessId } as TablesInsert<"products">);
        if (error) throw error;
      }
    },
    onSuccess: invalidate,
  });
}

export function useDeleteProduct() {
  const invalidate = useInvalidate();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("products").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: invalidate,
  });
}

export function useSaveSupplier() {
  const businessId = useBusinessId();
  const invalidate = useInvalidate();
  return useMutation({
    mutationFn: async (input: Partial<Supplier> & { id?: string }) => {
      if (!businessId) throw new Error("Falta el comercio");
      const { id, ...rest } = input;
      if (id) {
        const { error } = await supabase.from("suppliers").update(rest).eq("id", id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("suppliers")
          .insert({ ...rest, business_id: businessId } as TablesInsert<"suppliers">);
        if (error) throw error;
      }
    },
    onSuccess: invalidate,
  });
}

export function useDeleteSupplier() {
  const invalidate = useInvalidate();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("suppliers").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: invalidate,
  });
}

export function useCreateMovement() {
  const businessId = useBusinessId();
  const invalidate = useInvalidate();
  return useMutation({
    mutationFn: async (input: {
      product_id: string;
      type: "entrada" | "salida" | "ajuste";
      quantity: number;
      reason: string | null;
    }) => {
      if (!businessId) throw new Error("Falta el comercio");
      const user = await requireUser();
      const { error } = await supabase.from("stock_movements").insert({
        ...input,
        business_id: businessId,
        user_id: user.id,
      });
      if (error) throw error;
    },
    onSuccess: invalidate,
  });
}

export function useCreateSale() {
  const businessId = useBusinessId();
  const invalidate = useInvalidate();
  return useMutation({
    mutationFn: async (input: { product_id: string; quantity: number; unit_price: number }) => {
      if (!businessId) throw new Error("Falta el comercio");
      const user = await requireUser();
      const { error } = await supabase
        .from("sales")
        .insert({ ...input, business_id: businessId, user_id: user.id });
      if (error) throw error;
    },
    onSuccess: invalidate,
  });
}

export function useCreateOrder() {
  const businessId = useBusinessId();
  const invalidate = useInvalidate();
  return useMutation({
    mutationFn: async (input: {
      supplier_id: string | null;
      notes?: string | undefined;
      items: { product_id: string; quantity: number; unit_price: number }[];
    }) => {
      if (!businessId) throw new Error("Falta el comercio");
      const { data, error } = await supabase
        .from("orders")
        .insert({
          business_id: businessId,
          supplier_id: input.supplier_id,
          notes: input.notes ?? null,
          status: "enviado",
        })
        .select("id")
        .single();
      if (error) throw error;
      const { error: itemsError } = await supabase
        .from("order_items")
        .insert(input.items.map((item) => ({ ...item, order_id: data.id })));
      if (itemsError) throw itemsError;
      return data.id;
    },
    onSuccess: invalidate,
  });
}

export function useCreateBusiness() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: {
      name: string;
      address?: string;
      phone?: string;
      hours?: string;
    }) => {
      const user = await requireUser();
      const { data, error } = await supabase
        .from("businesses")
        .insert(input)
        .select("id")
        .single();
      if (error) throw error;
      const { error: profileError } = await supabase
        .from("profiles")
        .update({ business_id: data.id })
        .eq("id", user.id);
      if (profileError) throw profileError;
      return data.id;
    },
    onSuccess: () => {
      void qc.invalidateQueries();
    },
  });
}

export function useUpdateBusiness() {
  const qc = useQueryClient();
  const businessId = useBusinessId();
  return useMutation({
    mutationFn: async (input: Partial<Business>) => {
      if (!businessId) throw new Error("Falta el comercio");
      const { error } = await supabase.from("businesses").update(input).eq("id", businessId);
      if (error) throw error;
    },
    onSuccess: () => void qc.invalidateQueries({ queryKey: ["profile"] }),
  });
}
