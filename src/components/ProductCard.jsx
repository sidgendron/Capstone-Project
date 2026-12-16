import "../css/ProductCard.css";
import { Card, CardBody, CardTitle, CardText, Button } from "reactstrap";

function ProductCard({ product, handleClick, cart, setCart }) {
  const stars = 5;
  const discountedPrice =
    product.price - (product.price * product.discountPercentage) / 100;

  const addToCart = () => {
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, count: item.count + 1 } : item,
        ),
      );
    } else {
      setCart([...cart, { ...product, count: 1 }]);
    }
  };

  return (
    <Card className="productCard">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="productImage"
        onClick={() => handleClick(product)}
      />

      <CardBody className="productCardBody">
        <CardTitle
          className="productTitle"
          style={{ color: "#014ea7" }}
          onClick={() => handleClick(product)}
        >
          {product.title}
        </CardTitle>

        <CardText tag="div" className="productCardText">
          <div className="d-flex align-items-center mb-2">
            {[...Array(stars)].map((e, i) => (
              <svg
                key={i}
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill={
                  Math.round(product.rating) >= i + 1 ? "#FFC107" : "#E4E4E7"
                }
                className="bi bi-star-fill"
                viewBox="0 0 16 16"
                style={{ marginRight: "3px" }}
              >
                <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
              </svg>
            ))}
            {Math.round(product.rating)}
          </div>

          <div className="d-flex align-items-center gap-3">
            <p className="mb-0">${discountedPrice.toFixed(2)} </p>
            <span style={{ textDecoration: "line-through", color: "#6C757D" }}>
              ${product.price}
            </span>
          </div>
          <p
            style={{
              color: "#A90416",
              fontSize: "13px",
              marginBottom: "7px",
              fontWeight: "bold",
            }}
          >
            Save {Math.trunc(product.discountPercentage)}%
          </p>
          <p
            style={{ color: "#6C757D", fontSize: "13px", marginBottom: "3px" }}
          >{`In ${product.category}`}</p>
        </CardText>

        {product.stock > 0 ? (
          <Button
            type="submit"
            className="productButton cardAddToCartButton bg-warning"
            onClick={addToCart}
          >
            Add to Cart
          </Button>
        ) : (
          <Button
            type="submit"
            className="productButton"
            style={{ backgroundColor: "#CCCCD2" }}
          >
            Sold Out
          </Button>
        )}
      </CardBody>
    </Card>
  );
}

export default ProductCard;
