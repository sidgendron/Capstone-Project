import "../css/DisplayProducts.css";
import ProductCard from "./ProductCard";

function DisplayProducts({
  productList,
  setSelectedProduct,
  setProductDetailsOpen,
  loading,
  cart,
  setCart,
}) {
  const handleClick = (product) => {
    setSelectedProduct(product);
    setProductDetailsOpen(true);
  };

  return (
    <div className="container-fluid">
      {loading ? (
        <p>Loading products...</p>
      ) : (
        <>
          <h3 className="mb-4 pt-3">All Products</h3>
          <div className="displayProducts">
            {productList.length === 0 ? (
              <p>No products found.</p>
            ) : (
              productList.map((product) => (
                <div className="productItem" key={product.id}>
                  <ProductCard
                    product={product}
                    handleClick={handleClick}
                    cart={cart}
                    setCart={setCart}
                  />
                </div>
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default DisplayProducts;
