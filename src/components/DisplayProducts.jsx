import React from "react";

function DisplayProducts({
  productList,
  setSelectedProduct,
  setProductDetailsOpen,
  loading,
}) {
  const handleClick = (product) => {
    setSelectedProduct(product);
    setProductDetailsOpen(true);
  };

  return (
    <div>
      {loading ? (
        <p>Loading products...</p>
      ) : (
        <>
          <h2 className="mb-4">All Products</h2>
          <div className="row justify-content-center g-4">
            {productList.map((product) => (
              <div
                className="col-md-6"
                key={product.id}
                tag="button"
                action
                onClick={() => handleClick(product)}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default DisplayProducts;
