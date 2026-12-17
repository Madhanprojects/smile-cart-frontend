import { paths } from "ramda";
import useCartItemsStore from "stores/useCartItemsStore";
import { useShallow } from "zustand/react/shallow";

const useSelectedQuantity = slug => {
  const [selectedQuantity, setSelectedQuantity] = useCartItemsStore(
    useShallow(store =>
      paths([["cartItems", slug], ["setSelectedQuantity"]])(store)
    )
  );

  const updateSelectedQuantity = quantity =>
    setSelectedQuantity(slug, quantity);

  return { selectedQuantity, setSelectedQuantity: updateSelectedQuantity };
};

export default useSelectedQuantity;
