import { useEffect } from "react";

function ProductList({ setProductList, setLoading }) {
  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);

        const productsUrl = `https://dummyjson.com/docs/products`;

        const productsResponse = await fetch(productsUrl);

        if (!productsResponse.ok) {
          throw new Error(
            `Products API request failed with status: ${productsResponse.status}.\nPlease check your internet connection and try again.`,
          );
        }

        const productsData = await productsResponse.json();

        setProductList(productsData.products);
      } catch (error) {
        alert(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, [setProductList, setLoading]);
}

export default ProductList;
