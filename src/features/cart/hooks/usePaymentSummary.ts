import { useQuery } from "@tanstack/react-query";
import { getPaymentSummary } from "../api";
import type { PaymentSummary } from "../../../types/CartItems";
import { PAYMENT_SUMMARY_KEYS } from "../queryKeys";

export const usePaymentSummary = () =>
  useQuery({
    queryKey: PAYMENT_SUMMARY_KEYS.all,
    queryFn: async () => (await getPaymentSummary()).data as PaymentSummary,
    staleTime: 30_000,
  });
