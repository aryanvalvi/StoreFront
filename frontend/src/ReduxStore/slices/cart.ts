// slices/cart.ts
import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface VariantInfo {
  id?: string;
  skuNo?: string;
  metalType?: string;
  goldKt?: string;
  price?: number;
  minRingSizeMm?: number | null;
  maxRingSizeMm?: number | null;
  baseRingSizeMm?: number | null;
  pricePerMmChange?: number | null;
  images?: Array<{ filePath?: string; filename?: string } | string>;
  [key: string]: any;
}

interface CartItem {
  id: string; // product id
  productId: string;
  name: string;
  price: number;
  quantity: number;
  selectedVariant?: VariantInfo; // store full variant info when available
  selectedRingSize?: string; // e.g., "7" or "7.5"
  selectedRingSizeMm?: number; // e.g., 17.3
  images?: string[]; // image urls
  category?: string | { id?: string; name?: string };
  subcategory?: string | { id?: string; name?: string };
  description?: string;
  metalType?: string;
  goldKt?: string;
  // allow extra metadata
  [key: string]: any;
}

interface CartState {
  items: CartItem[];
  totalQuantity: number;
  totalAmount: number;
}

const initialState: CartState = {
  items: [],
  totalQuantity: 0,
  totalAmount: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const newItem = action.payload;

      // Helper to match cart items (product + variant id or sku + selected size mm/string)
      const isSameItem = (a: CartItem, b: CartItem) => {
        if (!a || !b) return false;
        const aId = a._id || a.productId;
        const bId = b._id || b.productId;
        if (aId !== bId) return false;

        // Prefer variant id if available, otherwise fallback to skuNo
        const aVarId = a.selectedVariant?.id || a.selectedVariant?.skuNo;
        const bVarId = b.selectedVariant?.id || b.selectedVariant?.skuNo;
        if (aVarId && bVarId && aVarId !== bVarId) return false;
        if ((aVarId && !bVarId) || (!aVarId && bVarId)) return false;

        // Compare selected ring size (mm preferred)
        if (
          typeof a.selectedRingSizeMm === "number" ||
          typeof b.selectedRingSizeMm === "number"
        ) {
          return a.selectedRingSizeMm === b.selectedRingSizeMm;
        }

        return a.selectedRingSize === b.selectedRingSize;
      };

      const existingItemIndex = state.items.findIndex((item) =>
        isSameItem(item, newItem)
      );

      if (existingItemIndex >= 0) {
        // Item exists, increase quantity
        state.items[existingItemIndex].quantity += newItem.quantity || 1;
        // If price could differ (edge cases), update stored price to latest (optional)
        state.items[existingItemIndex].price = newItem.price;
      } else {
        // New item, add to cart
        state.items.push({
          ...newItem,
          quantity: newItem.quantity || 1,
        });
      }

      // Recalculate totals
      state.totalQuantity = state.items.reduce(
        (sum, item) => sum + item.quantity,
        0
      );
      state.totalAmount = state.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
    },

    removeFromCart: (
      state,
      action: PayloadAction<{
        _id: string;
        skuNo?: string;
        variantId?: string;
        ringSize?: string;
        ringSizeMm?: number;
      }>
    ) => {
      const { _id, skuNo, variantId, ringSize, ringSizeMm } = action.payload;

      state.items = state.items.filter((item) => {
        if ((item._id || item.productId) !== _id) return true;

        const itemVarId =
          item.selectedVariant?.id || item.selectedVariant?.skuNo;
        if (variantId && itemVarId !== variantId) return true;
        if (skuNo && item.selectedVariant?.skuNo !== skuNo) return true;

        if (typeof ringSizeMm === "number") {
          return item.selectedRingSizeMm !== ringSizeMm;
        }

        return item.selectedRingSize !== ringSize;
      });

      // Recalculate totals
      state.totalQuantity = state.items.reduce(
        (sum, item) => sum + item.quantity,
        0
      );
      state.totalAmount = state.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
    },

    updateQuantity: (
      state,
      action: PayloadAction<{
        _id: string;
        skuNo?: string;
        variantId?: string;
        ringSize?: string;
        ringSizeMm?: number;
        quantity: number;
      }>
    ) => {
      const { _id, skuNo, variantId, ringSize, ringSizeMm, quantity } =
        action.payload;

      const item = state.items.find((item) => {
        if ((item._id || item.productId) !== _id) return false;
        const itemVarId =
          item.selectedVariant?.id || item.selectedVariant?.skuNo;
        if (variantId && itemVarId !== variantId) return false;
        if (skuNo && item.selectedVariant?.skuNo !== skuNo) return false;

        if (typeof ringSizeMm === "number")
          return item.selectedRingSizeMm === ringSizeMm;
        return item.selectedRingSize === ringSize;
      });

      if (item) {
        if (quantity <= 0) {
          // Remove item if quantity is 0 or negative
          state.items = state.items.filter((i) => i !== item);
        } else {
          item.quantity = quantity;
        }

        // Recalculate totals
        state.totalQuantity = state.items.reduce(
          (sum, item) => sum + item.quantity,
          0
        );
        state.totalAmount = state.items.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0
        );
      }
    },

    incrementQuantity: (
      state,
      action: PayloadAction<{
        _id: string;
        skuNo?: string;
        variantId?: string;
        ringSize?: string;
        ringSizeMm?: number;
      }>
    ) => {
      const { _id, skuNo, variantId, ringSize, ringSizeMm } = action.payload;

      const item = state.items.find((item) => {
        if ((item._id || item.productId) !== _id) return false;
        const itemVarId =
          item.selectedVariant?.id || item.selectedVariant?.skuNo;
        if (variantId && itemVarId !== variantId) return false;
        if (skuNo && item.selectedVariant?.skuNo !== skuNo) return false;

        if (typeof ringSizeMm === "number")
          return item.selectedRingSizeMm === ringSizeMm;
        return item.selectedRingSize === ringSize;
      });

      if (item) {
        item.quantity += 1;

        // Recalculate totals
        state.totalQuantity = state.items.reduce(
          (sum, item) => sum + item.quantity,
          0
        );
        state.totalAmount = state.items.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0
        );
      }
    },

    decrementQuantity: (
      state,
      action: PayloadAction<{
        _id: string;
        skuNo?: string;
        variantId?: string;
        ringSize?: string;
        ringSizeMm?: number;
      }>
    ) => {
      const { _id, skuNo, variantId, ringSize, ringSizeMm } = action.payload;

      const item = state.items.find((item) => {
        if ((item._id || item.productId) !== _id) return false;
        const itemVarId =
          item.selectedVariant?.id || item.selectedVariant?.skuNo;
        if (variantId && itemVarId !== variantId) return false;
        if (skuNo && item.selectedVariant?.skuNo !== skuNo) return false;

        if (typeof ringSizeMm === "number")
          return item.selectedRingSizeMm === ringSizeMm;
        return item.selectedRingSize === ringSize;
      });

      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1;
        } else {
          // Remove item if quantity reaches 0
          state.items = state.items.filter((i) => i !== item);
        }

        // Recalculate totals
        state.totalQuantity = state.items.reduce(
          (sum, item) => sum + item.quantity,
          0
        );
        state.totalAmount = state.items.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0
        );
      }
    },

    clearCart: (state) => {
      state.items = [];
      state.totalQuantity = 0;
      state.totalAmount = 0;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  incrementQuantity,
  decrementQuantity,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
