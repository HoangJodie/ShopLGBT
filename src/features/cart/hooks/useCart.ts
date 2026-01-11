import { useQuery } from "@tanstack/react-query";
import { getCartItems } from "../api";
import type { CartItemDetail } from "../../../types/CartItems";
import { CART_KEYS } from "../queryKeys";

export const useCart = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: CART_KEYS.all,
    queryFn: async () => (await getCartItems()).data as CartItemDetail[],
    staleTime: 60_000,
  });

  const items = data ?? [];
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const isEmpty = items.length === 0;

  return { items, count, isEmpty, isLoading, isError };
};
