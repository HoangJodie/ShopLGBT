import { Product } from "../../../types/Product";
import { getProducts } from "../api";
import { useQuery } from "@tanstack/react-query";

export const useProducts = () => {
    return useQuery({
        queryKey: ['products'],
        queryFn: async () => {
            const response = await getProducts();
            return response.data as Product[];
        },
        staleTime: 1 * 60 * 1000,
    });
}