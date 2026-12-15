import { useEffect, useState, useContext } from "react";

import productsApi from "apis/products";
import {
  Header,
  PageNotFound,
  PageLoader,
  AddToCart,
} from "components/commons";
import { Typography } from "neetoui";
import { isNotNil, append } from "ramda";
import { useParams } from "react-router-dom";
import CartItemsContext from "src/contexts/CartItemsContext";

import Carousel from "./Carousel";

const Product = () => {
  const [cartItems] = useContext(CartItemsContext);
  const { slug } = useParams();
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [product, setProduct] = useState({});
  const { name, description, mrp, offerPrice, imageUrls, imageUrl } = product;
  console.log("name:", name);
  console.log("productsApi:", productsApi);
  const fetchProduct = async () => {
    try {
      const product = await productsApi.show(slug);
      console.log("Product data:", product);
      setProduct(product);
    } catch (error) {
      console.log("An error occurred:", error);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  if (isError) return <PageNotFound />;
  const totalDiscounts = mrp - offerPrice;
  const discountPercentage = ((totalDiscounts / mrp) * 100).toFixed(1);
  if (isLoading) {
    <PageLoader />;
  }

  return (
    <div className="px-6 pb-6">
      <Header numberOfCartItems={cartItems.length} title={name} />
      <div className="mt-6 flex gap-4">
        <div className="mt-16 flex gap-4">
          <div className="w-2/5">
            <div className="flex justify-center gap-16">
              {isNotNil(imageUrls) ? (
                <Carousel
                  imageUrls={append(imageUrl, imageUrls)}
                  title={name}
                />
              ) : (
                <img alt={name} className="w-48" src={imageUrl} />
              )}
            </div>
          </div>
          <div>
            <div className="w-3/5 space-y-4">
              <Typography>{description}</Typography>
              <Typography>MRP: {mrp}</Typography>
              <Typography className="font-semibold">
                Offer price: {offerPrice}
              </Typography>
              <Typography className="font-semibold text-green-600">
                {discountPercentage}% off
              </Typography>
              <AddToCart {...{ slug }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
