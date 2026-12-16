import { Card, CardBody, CardText } from "reactstrap";
import "../css/CartItem.css";

function CartItem({ cartItem, setCart }) {
  const discountedPrice =
    cartItem.price - (cartItem.price * cartItem.discountPercentage) / 100;

  const increment = () => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === cartItem.id ? { ...item, count: item.count + 1 } : item,
      ),
    );
  };

  const decrement = () => {
    if (cartItem.count > 1) {
      setCart((prevCart) =>
        prevCart.map((item) =>
          item.id === cartItem.id ? { ...item, count: item.count - 1 } : item,
        ),
      );
    } else {
      removeItem();
    }
  };

  const removeItem = () => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== cartItem.id));
  };

  return (
    <div>
      <Card className="cartItemCard">
        <img
          src={cartItem.thumbnail}
          alt={cartItem.title}
          className="cartItemImage"
        />

        <CardBody className="cartItemCardBody">
          <CardText>
            <h5 style={{ fontSize: "18px" }}>{cartItem.title}</h5>
            <p
              style={{
                color: "#6C757D",
                fontSize: "14px",
                marginBottom: "3px",
              }}
            >
              {cartItem.category}
            </p>
            <p className="cartItemPrice">${discountedPrice.toFixed(2)}</p>
          </CardText>

          <div className="cartItemCounter">
            <button type="button"
              className="cartItemCounterButton decrement"
              onClick={decrement}
            >
              -
            </button>
            <p className="p-0 m-0">{cartItem.count}</p>
            <button type="button"
              className="cartItemCounterButton increment"
              style={{ backgroundColor: "#476dcd", color: "#ffffff" }}
              onClick={increment}
            >
              +
            </button>
          </div>

          <div className="cartItemDivider">
            <CardText className="p-0 m-0">
              <p className="m-0 p-0" style={{ color: "#6C757D" }}>
                Subtotal
              </p>
              <p className="cartItemTotalPrice">
                ${(discountedPrice * cartItem.count).toFixed(2)}
              </p>
            </CardText>

            <button type="button" className="removeButton" onClick={removeItem}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                fill="currentColor"
                className="bi bi-trash3-fill"
                viewBox="0 0 16 16"
              >
                <path d="M11 1.5v1h3.5a.5.5 0 0 1 0 1h-.538l-.853 10.66A2 2 0 0 1 11.115 16h-6.23a2 2 0 0 1-1.994-1.84L2.038 3.5H1.5a.5.5 0 0 1 0-1H5v-1A1.5 1.5 0 0 1 6.5 0h3A1.5 1.5 0 0 1 11 1.5m-5 0v1h4v-1a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5M4.5 5.029l.5 8.5a.5.5 0 1 0 .998-.06l-.5-8.5a.5.5 0 1 0-.998.06m6.53-.528a.5.5 0 0 0-.528.47l-.5 8.5a.5.5 0 0 0 .998.058l.5-8.5a.5.5 0 0 0-.47-.528M8 4.5a.5.5 0 0 0-.5.5v8.5a.5.5 0 0 0 1 0V5a.5.5 0 0 0-.5-.5" />
              </svg>
            </button>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}

export default CartItem;
