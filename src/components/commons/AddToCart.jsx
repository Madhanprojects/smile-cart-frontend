import { Button } from "neetoui";
import { isNil, paths } from "ramda";
import useCartItemsStore from "stores/useCartItemsStore";
import { useShallow } from "zustand/react/shallow";

import ProductQuantity from "./ProductQuantity";

const AddToCart = ({ slug, availableQuantity }) => {
  const [selectedQuantity, setSelectedQuantity] = useCartItemsStore(
    useShallow(store =>
      paths([["cartItems", slug], ["setSelectedQuantity"]])(store)
    )
  );

  const handleClick = e => {
    e.stopPropagation();
    e.preventDefault();
    setSelectedQuantity(slug, 1);
  };

  if (isNil(selectedQuantity)) {
    return <Button label="Add to cart" size="large" onClick={handleClick} />;
  }

  return <ProductQuantity {...{ slug, availableQuantity }} />;
};

export default AddToCart;
