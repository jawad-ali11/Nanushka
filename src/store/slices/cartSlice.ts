import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface CartState {
  isOpen: boolean;
  items: Product[];
}
type ProductImage = {
  fields?: {
    file?: { url?: string };
  };
};
interface Product {
  productImage?: ProductImage;
  productTitle: string;
  productPrice: string | number;
  productDesc: string;
  slug?: string;
  Quantity: number;
  
}
const initialState: CartState = {
  isOpen: false,
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    openCart: (state) => {
      state.isOpen = true;
    },
    closeCart: (state) => {
      state.isOpen = false;
    },
    toggleCart: (state) => {
      state.isOpen = !state.isOpen;
    },
    addToCart: (state, action: PayloadAction<Omit<Product, "Quantity">>) => {
      const existingItem = state.items.find(
        (item) => item.productTitle === action.payload.productTitle
      );
      if (existingItem) {
        existingItem.Quantity += 1;
      } else {
        state.items.push({ ...action.payload, Quantity: 1 });
      }

      state.isOpen = true;
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(
        (item) => item.productTitle !== action.payload
      );
    },

    updateQuantity: (
      state,
      action: PayloadAction<{ productTitle: string; quantity: number }>
    ) => {
      const { productTitle, quantity } = action.payload;
      const item = state.items.find((i) => i.productTitle === productTitle);
      if (item) {
        item.Quantity = quantity;
      }
    },
  },
});

export const { openCart, closeCart, toggleCart, addToCart, removeFromCart, updateQuantity } =
  cartSlice.actions;
export default cartSlice.reducer;
