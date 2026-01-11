// src/features/cart/cartSlice.ts
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  getCartItems,
  getPaymentSummary,
  getDeliveryOptions,
  removeCartItem,
} from "./api";
import type { CartItemDetail, PaymentSummary } from "../../types/CartItems";
import type { DeliveryOption } from "../../types/DeliveryOptions";

interface CartState {
  items: CartItemDetail[];
  paymentSummary: PaymentSummary | null;
  deliveryOptions: DeliveryOption[];
  loading: boolean;
  error: string | null;
}

const initialState: CartState = {
  items: [],
  paymentSummary: null,
  deliveryOptions: [],
  loading: false,
  error: null,
};

// ---------------------------
// 1. Load cart items
// ---------------------------
export const fetchCartItems = createAsyncThunk(
  "cart/fetchCartItems",
  async () => {
    const res = await getCartItems();
    return res.data as CartItemDetail[];
  }
);

// ---------------------------
// 2. Load payment summary
// ---------------------------
export const fetchPaymentSummary = createAsyncThunk(
  "cart/fetchPaymentSummary",
  async () => {
    const res = await getPaymentSummary();
    return res.data as PaymentSummary;
  }
);

// ---------------------------
// 3. Load delivery options
// ---------------------------
export const fetchDeliveryOptions = createAsyncThunk(
  "cart/fetchDeliveryOptions",
  async () => {
    const res = await getDeliveryOptions();
    return res.data as DeliveryOption[];
  }
);

// ---------------------------
// 4. Remove item
// ---------------------------
export const deleteCartItem = createAsyncThunk(
  "cart/deleteCartItem",
  async (productId: string) => {
    await removeCartItem(productId);
    return productId;
  }
);

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // Dùng khi chọn Delivery option cho 1 item
    updateDeliveryOption: (
      state,
      action: { payload: { cartItemId: number; deliveryOptionId: number } }
    ) => {
      const item = state.items.find((x) => x.id === action.payload.cartItemId);
      if (item) {
        item.deliveryOptionId = action.payload.deliveryOptionId;
      }
    },
  },

  // Extra reducers
  extraReducers: (builder) => {
    builder

      // Fetch items
      .addCase(fetchCartItems.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCartItems.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(fetchCartItems.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to load cart items";
      })

      // Payment summary
      .addCase(fetchPaymentSummary.fulfilled, (state, action) => {
        state.paymentSummary = action.payload;
      })

      // Delivery options
      .addCase(fetchDeliveryOptions.fulfilled, (state, action) => {
        state.deliveryOptions = action.payload;
      })

      // Delete item
      .addCase(deleteCartItem.fulfilled, (state, action) => {
        state.items = state.items.filter(
          (item) => item.productId !== action.payload
        );
      });
  },
});

export const { updateDeliveryOption } = cartSlice.actions;
export const cartReducer = cartSlice.reducer;
