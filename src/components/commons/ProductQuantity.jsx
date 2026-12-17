import { useRef } from "react";

import { TooltipWrapper } from "components/commons";
import { VALID_COUNT_REGEX } from "components/constants";
import { useShowProduct } from "hooks/reactQuery/useProductsApi";
import { Button, Input, Toastr } from "neetoui";
import { paths } from "ramda";
import useCartItemsStore from "stores/useCartItemsStore";
import { useShallow } from "zustand/react/shallow";

const ProductQuantity = ({ slug }) => {
  const countInputFocus = useRef(null);
  const { data: product = {} } = useShowProduct(slug);
  const { availableQuantity } = product;
  const [selectedQuantity, setSelectedQuantity] = useCartItemsStore(
    useShallow(store =>
      paths([["cartItems", slug], ["setSelectedQuantity"]])(store)
    )
  );
  const parsedSelectedQuantity = parseInt(selectedQuantity) || 0;
  const isNotValidQuantity = selectedQuantity >= availableQuantity;
  const preventNavigation = e => {
    e.stopPropagation();
    e.preventDefault();
  };

  const handleSetCount = event => {
    const { value } = event.target;
    console.log("INPUT CHANGED:", slug, value);
    const isNotValidInputQuantity = parseInt(value) > availableQuantity;
    console.log(value, "----", isNotValidInputQuantity);
    if (isNotValidInputQuantity) {
      Toastr.error(`Only ${availableQuantity} units are available`, {
        autoClose: 2000,
      });
      setSelectedQuantity(availableQuantity);
      countInputFocus.current.blur();
    } else if (VALID_COUNT_REGEX.test(value)) {
      setSelectedQuantity(value);
    }

    return;
  };

  return (
    <div className="neeto-ui-border-black neeto-ui-rounded inline-flex flex-row items-center border">
      <Button
        className="focus-within:ring-0"
        label="-"
        style="text"
        onClick={e => {
          preventNavigation(e);
          setSelectedQuantity(slug, parsedSelectedQuantity - 1);
        }}
      />
      <Input
        nakedInput
        className="ml-2"
        contentSize="2"
        ref={countInputFocus}
        value={parsedSelectedQuantity}
        onChange={handleSetCount}
        onClick={preventNavigation}
      />
      <TooltipWrapper
        content="Reached maximum units"
        position="top"
        showTooltip={isNotValidQuantity}
      >
        <Button
          className="focus-within:ring-0"
          disabled={isNotValidQuantity}
          label="+"
          style="text"
          onClick={e => {
            preventNavigation(e);
            setSelectedQuantity(slug, parsedSelectedQuantity + 1);
          }}
        />
      </TooltipWrapper>
    </div>
  );
};

export default ProductQuantity;
