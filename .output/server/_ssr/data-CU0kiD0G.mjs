import { t as supabase } from "./client-DeCw71zr.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/data-CU0kiD0G.js
async function requireUser() {
	const { data } = await supabase.auth.getUser();
	if (!data.user) throw new Error("No autenticado");
	return data.user;
}
function useProfile() {
	return useQuery({
		queryKey: ["profile"],
		queryFn: async () => {
			const user = await requireUser();
			const { data, error } = await supabase.from("profiles").select("*, businesses(*)").eq("id", user.id).maybeSingle();
			if (error) throw error;
			return {
				...data,
				email: user.email
			};
		}
	});
}
function useBusinessId() {
	const { data } = useProfile();
	return data?.business_id ?? null;
}
function useProducts() {
	const businessId = useBusinessId();
	return useQuery({
		queryKey: ["products", businessId],
		enabled: !!businessId,
		queryFn: async () => {
			const { data, error } = await supabase.from("products").select("*").order("name", { ascending: true });
			if (error) throw error;
			return data;
		}
	});
}
function useSuppliers() {
	const businessId = useBusinessId();
	return useQuery({
		queryKey: ["suppliers", businessId],
		enabled: !!businessId,
		queryFn: async () => {
			const { data, error } = await supabase.from("suppliers").select("*").order("name", { ascending: true });
			if (error) throw error;
			return data;
		}
	});
}
function useSales() {
	const businessId = useBusinessId();
	return useQuery({
		queryKey: ["sales", businessId],
		enabled: !!businessId,
		queryFn: async () => {
			const { data, error } = await supabase.from("sales").select("*").order("created_at", { ascending: false }).limit(2e3);
			if (error) throw error;
			return data;
		}
	});
}
function useMovements() {
	const businessId = useBusinessId();
	return useQuery({
		queryKey: ["movements", businessId],
		enabled: !!businessId,
		queryFn: async () => {
			const { data, error } = await supabase.from("stock_movements").select("*").order("created_at", { ascending: false }).limit(500);
			if (error) throw error;
			return data;
		}
	});
}
function useOrders() {
	const businessId = useBusinessId();
	return useQuery({
		queryKey: ["orders", businessId],
		enabled: !!businessId,
		queryFn: async () => {
			const { data, error } = await supabase.from("orders").select("*, suppliers(name), order_items(*, products(name))").order("created_at", { ascending: false });
			if (error) throw error;
			return data;
		}
	});
}
function useInvalidate() {
	const qc = useQueryClient();
	return () => {
		qc.invalidateQueries({ queryKey: ["products"] });
		qc.invalidateQueries({ queryKey: ["sales"] });
		qc.invalidateQueries({ queryKey: ["movements"] });
		qc.invalidateQueries({ queryKey: ["suppliers"] });
		qc.invalidateQueries({ queryKey: ["orders"] });
	};
}
function useSaveProduct() {
	const businessId = useBusinessId();
	const invalidate = useInvalidate();
	return useMutation({
		mutationFn: async (input) => {
			if (!businessId) throw new Error("Falta el comercio");
			const { id, ...rest } = input;
			if (id) {
				const { error } = await supabase.from("products").update(rest).eq("id", id);
				if (error) throw error;
			} else {
				const { error } = await supabase.from("products").insert({
					...rest,
					business_id: businessId
				});
				if (error) throw error;
			}
		},
		onSuccess: invalidate
	});
}
function useDeleteProduct() {
	const invalidate = useInvalidate();
	return useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from("products").delete().eq("id", id);
			if (error) throw error;
		},
		onSuccess: invalidate
	});
}
function useSaveSupplier() {
	const businessId = useBusinessId();
	const invalidate = useInvalidate();
	return useMutation({
		mutationFn: async (input) => {
			if (!businessId) throw new Error("Falta el comercio");
			const { id, ...rest } = input;
			if (id) {
				const { error } = await supabase.from("suppliers").update(rest).eq("id", id);
				if (error) throw error;
			} else {
				const { error } = await supabase.from("suppliers").insert({
					...rest,
					business_id: businessId
				});
				if (error) throw error;
			}
		},
		onSuccess: invalidate
	});
}
function useDeleteSupplier() {
	const invalidate = useInvalidate();
	return useMutation({
		mutationFn: async (id) => {
			const { error } = await supabase.from("suppliers").delete().eq("id", id);
			if (error) throw error;
		},
		onSuccess: invalidate
	});
}
function useCreateMovement() {
	const businessId = useBusinessId();
	const invalidate = useInvalidate();
	return useMutation({
		mutationFn: async (input) => {
			if (!businessId) throw new Error("Falta el comercio");
			const user = await requireUser();
			const { error } = await supabase.from("stock_movements").insert({
				...input,
				business_id: businessId,
				user_id: user.id
			});
			if (error) throw error;
		},
		onSuccess: invalidate
	});
}
function useCreateSale() {
	const businessId = useBusinessId();
	const invalidate = useInvalidate();
	return useMutation({
		mutationFn: async (input) => {
			if (!businessId) throw new Error("Falta el comercio");
			const user = await requireUser();
			const { error } = await supabase.from("sales").insert({
				...input,
				business_id: businessId,
				user_id: user.id
			});
			if (error) throw error;
		},
		onSuccess: invalidate
	});
}
function useCreateOrder() {
	const businessId = useBusinessId();
	const invalidate = useInvalidate();
	return useMutation({
		mutationFn: async (input) => {
			if (!businessId) throw new Error("Falta el comercio");
			const { data, error } = await supabase.from("orders").insert({
				business_id: businessId,
				supplier_id: input.supplier_id,
				notes: input.notes ?? null,
				status: "enviado"
			}).select("id").single();
			if (error) throw error;
			const { error: itemsError } = await supabase.from("order_items").insert(input.items.map((item) => ({
				...item,
				order_id: data.id
			})));
			if (itemsError) throw itemsError;
			return data.id;
		},
		onSuccess: invalidate
	});
}
function useCreateBusiness() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: async (input) => {
			const user = await requireUser();
			const { data, error } = await supabase.from("businesses").insert(input).select("id").single();
			if (error) throw error;
			const { error: profileError } = await supabase.from("profiles").update({ business_id: data.id }).eq("id", user.id);
			if (profileError) throw profileError;
			return data.id;
		},
		onSuccess: () => {
			qc.invalidateQueries();
		}
	});
}
function useUpdateBusiness() {
	const qc = useQueryClient();
	const businessId = useBusinessId();
	return useMutation({
		mutationFn: async (input) => {
			if (!businessId) throw new Error("Falta el comercio");
			const { error } = await supabase.from("businesses").update(input).eq("id", businessId);
			if (error) throw error;
		},
		onSuccess: () => void qc.invalidateQueries({ queryKey: ["profile"] })
	});
}
//#endregion
export { useDeleteProduct as a, useOrders as c, useSales as d, useSaveProduct as f, useUpdateBusiness as h, useCreateSale as i, useProducts as l, useSuppliers as m, useCreateMovement as n, useDeleteSupplier as o, useSaveSupplier as p, useCreateOrder as r, useMovements as s, useCreateBusiness as t, useProfile as u };
