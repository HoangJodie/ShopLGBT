import { useQuery } from "@tanstack/react-query";
import { getDeliveryOptions } from "../api";
import type { DeliveryOption } from "../../../types/DeliveryOptions";
import { DELIVERY_OPTIONS_KEYS } from "../queryKeys";

export const useDeliveryOptions = () =>
    useQuery({
        queryKey: DELIVERY_OPTIONS_KEYS.all,
        queryFn: async () => (await getDeliveryOptions()).data as DeliveryOption[],
        staleTime: Infinity,
    });
