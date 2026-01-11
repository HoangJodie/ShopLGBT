import apiClient from "../../lib/apiClient";
import type { CartItemDetail, PaymentSummary } from "../../types/CartItems";
import type { DeliveryOption } from "../../types/DeliveryOptions";

export const getCartItems = () =>
  apiClient.get<CartItemDetail[]>("/api/cart-items?expand=product");

export const getPaymentSummary = () =>
  apiClient.get<PaymentSummary>("/api/payment-summary");

export const getDeliveryOptions = () =>
  apiClient.get<DeliveryOption[]>("/api/delivery-options?expand=estimatedDeliveryTime");

export const addCartItem = (payload: { productId: string; quantity: number }) =>
  apiClient.post("/api/cart-items", payload);

export const updateCartItemDelivery = (productId: string, deliveryOptionId: number) =>
  apiClient.put(`/api/cart-items/${productId}`, { deliveryOptionId });

export const removeCartItem = (productId: string) =>
  apiClient.delete(`/api/cart-items/${productId}`);
