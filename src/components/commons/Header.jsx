import { LeftArrow } from "neetoicons";
import { Typography } from "neetoui";
import { keys } from "ramda";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { useHistory, Link } from "react-router-dom";
import routes from "routes";
import useCartItemsStore from "src/stores/useCartItemsStore";

const Header = ({ title, shouldShowBackButton = true, actionBlock }) => {
  const numberOfCartItems = useCartItemsStore(
    store => keys(store.cartItems).length
  );
  const history = useHistory();

  return (
    <div className="m-2">
      <div className="flex flex-row items-center ">
        {shouldShowBackButton && (
          <LeftArrow
            className="hover:neeto-ui-bg-gray-400 neeto-ui-rounded-full mr-6 cursor-pointer"
            onClick={history.goBack}
          />
        )}
        <div className="flex items-end space-x-4">
          <Typography style="h1" weight="bold">
            {title}
          </Typography>
          {actionBlock}
          <div className="flex flex-col">
            {numberOfCartItems > 0 && (
              <span className="neeto-ui-border-black neeto-ui-rounded-full min-w-fit flex h-5 w-5 items-center self-end border p-1">
                {numberOfCartItems}
              </span>
            )}
            <Link to={routes.cart}>
              <AiOutlineShoppingCart size="2rem" />
            </Link>
          </div>
        </div>
      </div>
      <hr className="neeto-ui-bg-black h-1" />
    </div>
  );
};

export default Header;
