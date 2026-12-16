import { isNotEmpty } from "neetocist";
import { assoc, dissoc, evolve } from "ramda";
import { create } from "zustand";
// remaining imports
import { persist } from "zustand/middleware";

const useCartItemsStore = create(
  persist(
    set => ({
      cartItems: {},
      removeCartItem: slug => set(evolve({ cartItems: dissoc(slug) })),
      setSelectedQuantity: (slug, quantity) =>
        set(({ cartItems }) => {
          console.log("Updating:", slug);
          console.log("New quantity:", quantity);
          console.log("Previous cart:", cartItems);

          if (quantity <= 0 && isNotEmpty(quantity)) {
            console.log("REMOVING PRODUCT:", slug);

            return { cartItems: dissoc(slug, cartItems) };
          }

          return { cartItems: assoc(slug, String(quantity), cartItems) };
        }),
      clearCart: () => set({ cartItems: {} }),
    }),
    { name: "cart-items-store" }
  )
);

export default useCartItemsStore;
