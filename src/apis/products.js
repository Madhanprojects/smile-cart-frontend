import axios from "axios";

console.log("products.js file loaded");
const show = () => {
  console.log("Came into the show function in the products.js file");

  return axios.get("products/infinix-inbook-2");
};

const productsApi = { show };

export default productsApi;
