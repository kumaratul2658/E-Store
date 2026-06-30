import { useAuth } from "@clerk/react";
import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "../lib/api.js";

function useOrdersPage() {
  const { getToken, isSignedIn } = useAuth();

  const ordersQuery = useQuery({
    queryKey: ["orders"],
    queryFn: () => apiFetch("/api/orders", { getToken }),
    enabled: !!isSignedIn,
  });

  const meQuery = useQuery({
    queryKey: ["me"],
    queryFn: () => apiFetch("/api/me", { getToken }),
    enabled: !!isSignedIn,
  });

  return {
    orders: ordersQuery.data?.orders ?? [],
    staff: ["admin", "support"].includes(meQuery.data?.user?.role),
    isLoading: ordersQuery.isLoading || meQuery.isLoading,
    error: ordersQuery.error || meQuery.error,
  };
}

export default useOrdersPage;
