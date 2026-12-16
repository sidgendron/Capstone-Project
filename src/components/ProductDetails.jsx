import "../css/ProductDetails.css";
import { Card, CardBody, CardText, Button } from "reactstrap";

function ProductDetails({
  productDetailsOpen,
  setProductDetailsOpen,
  selectedProduct,
  setSelectedProduct,
  cart,
  setCart,
}) {
  if (!selectedProduct || !productDetailsOpen) {
    return null;
  }

  const discountedPrice =
    selectedProduct.price -
    (selectedProduct.price * selectedProduct.discountPercentage) / 100;
  const discount = selectedProduct.price - discountedPrice;
  const stars = 5;

  const addToCart = () => {
    const existingItem = cart.find((item) => item.id === selectedProduct.id);

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === selectedProduct.id
            ? { ...item, count: item.count + 1 }
            : item,
        ),
      );
    } else {
      setCart([...cart, { ...selectedProduct, count: 1 }]);
    }
  };

  return (
    <div className="productDetailsContainer">
      <button
        className="backButton"
        onClick={() => {
          setProductDetailsOpen(false);
          setSelectedProduct(null);
        }}
      >
        Back to results
      </button>

      <div className="row">
        <div className="col-12 col-lg-4 d-flex justify-content-center align-items-center">
          <img
            className="productDetailsImage"
            src={selectedProduct.thumbnail}
            alt={selectedProduct.title}
          />
        </div>

        <div className="col-12 col-lg-4">
          <div className="productDetails">
            <h1 className="fs-3">{selectedProduct.title}</h1>
            <p className="storeLink">
              Visit the {selectedProduct.category} Store
            </p>

            <div className="d-flex align-items-center mb-2">
              {[...Array(stars)].map((e, i) => (
                <svg
                  key={i}
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  fill={
                    Math.round(selectedProduct.rating) >= i + 1
                      ? "#FFC107"
                      : "#E4E4E7"
                  }
                  className="bi bi-star-fill"
                  viewBox="0 0 16 16"
                  style={{ marginRight: "3px" }}
                >
                  <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                </svg>
              ))}
              {Math.round(selectedProduct.rating)} ratings
            </div>

            <div className="divider"></div>

            <p className="mb-0 pb-0">
              Price:{" "}
              <span className="price">${discountedPrice.toFixed(2)}</span>
            </p>

            <div className="d-flex align-items-center gap-3">
              <p>
                List Price:{" "}
                <span className="text-decoration-line-through">
                  ${selectedProduct.price}
                </span>
              </p>
              <p>
                You Save: ${discount.toFixed(2)} (
                {Math.trunc(selectedProduct.discountPercentage)}%)
              </p>
            </div>

            <h3 style={{ marginTop: "10px", fontSize: "18px" }}>
              About this item
            </h3>
            <p>{selectedProduct.description}</p>
          </div>
        </div>

        <div className="col-12 col-lg-4">
          <Card>
            <CardBody>
              <CardText>
                <p className="price">${discountedPrice.toFixed(2)}</p>
                <p style={{ color: "#014ea7" }}>
                  FREE delivery{" "}
                  <span style={{ color: "#000000", fontWeight: "bold" }}>
                    Tomorrow, Dec 16
                  </span>
                </p>

                <p className="inStock">In Stock</p>
              </CardText>

              <Button
                type="submit"
                className="addToCartButton bg-warning"
                onClick={addToCart}
              >
                Add to Cart
              </Button>
              <Button type="submit" className="buyNowButton">
                Buy Now
              </Button>

              <p className="sellerInformation">Ships from CST Store</p>
              <p className="sellerInformation">Sold by CST Store</p>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
