// features/cart/cartSelectors.ts
import { createSelector } from "@reduxjs/toolkit";
import { RootState } from "../../app/store";

export const selectCartState = (state: RootState) => state.cart;

export const selectCartItems = createSelector(
  [selectCartState],
  cart => cart.items
);

export const selectCartCount = createSelector(
  [selectCartItems],
  items => items.reduce((count, item) => count + item.quantity, 0)
);

export const selectCartSubtotal = createSelector(
  [selectCartItems],
  items => items.reduce((sum, item) => sum + item.product.priceCents * item.quantity, 0)
);

export const selectCartLoading = createSelector(
  [selectCartState],
  cart => cart.loading
);
