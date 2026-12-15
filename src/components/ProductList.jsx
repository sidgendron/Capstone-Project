import { useEffect } from "react";

function ProductList({ setAllProducts, setProductList, setLoading }) {
  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);

        const productsUrl = `https://dummyjson.com/products`;

        const productsResponse = await fetch(productsUrl);

        if (!productsResponse.ok) {
          throw new Error(
            `Products API request failed with status: ${productsResponse.status}.\nPlease check your internet connection and try again.`,
          );
        }

        const productsData = await productsResponse.json();

        setAllProducts(productsData.products);
        setProductList(productsData.products);
      } catch (error) {
        alert(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, [setAllProducts, setProductList, setLoading]);
}

export default ProductList;
