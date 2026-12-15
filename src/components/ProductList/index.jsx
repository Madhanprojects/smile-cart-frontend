import { useEffect, useState } from "react";

import productsApi from "apis/products";
import { Header, PageLoader } from "components/commons";
import useDebounce from "hooks/useDebounce";
import { Search } from "neetoicons";
import { Input, NoData } from "neetoui";
import { isEmpty, without } from "ramda";

import ProductListItem from "./ProductListItem";

const ProductList = () => {
  const [cartItems, setCartItems] = useState([]);
  const [searchKey, setSearchKey] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const deBouncedSearchKey = useDebounce(searchKey);
  useEffect(() => {
    fetchProducts();
  }, [deBouncedSearchKey]);
  const [products, setProducts] = useState([]);
  const toggleIsInCart = slug =>
    setCartItems(prevCartItems =>
      prevCartItems.includes(slug)
        ? without([slug], cartItems)
        : [slug, ...cartItems]
    );

  const fetchProducts = async () => {
    try {
      const data = await productsApi.fetch({ searchTerm: deBouncedSearchKey });
      setProducts(data.products);
    } catch (error) {
      console.log("An error occurred:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    <PageLoader />;
  }

  return (
    <div className="flex flex-col">
      <Header
        numberOfCartItems={cartItems.length}
        shouldShowBackButton={false}
        title="smile-Cart"
        actionBlock={
          <Input
            placeholder="Search products"
            prefix={<Search />}
            style={{ display: "flex", flexDirection: "row" }}
            type="search"
            value={searchKey}
            onChange={event => setSearchKey(event.target.value)}
          />
        }
      />
      {isEmpty(products) ? (
        <NoData className="h-full w-full" title="No products to show" />
      ) : (
        <div className="grid grid-cols-2 justify-items-center gap-y-8 p-4 md:grid-cols-3 lg:grid-cols-4">
          {products.map(product => (
            <ProductListItem
              key={product.slug}
              {...product}
              isInCart={cartItems.includes(product.slug)}
              toggleIsInCart={() => toggleIsInCart(product.slug)}
            />
          ))}
        </div>
      )}
    </div>
  );
};
export default ProductList;
