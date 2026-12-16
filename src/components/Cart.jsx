import "../css/Cart.css";
import CartItem from "./CartItem";

function Cart({
  cartOpen,
  setCartOpen,
  cart,
  setCart,
  setProductDetailsOpen,
  setSelectedProduct,
}) {
  if (!cartOpen) {
    return null;
  }

  return (
    <div className="m-3">
      <div className="displayCart">
        {cart.length === 0 ? (
          <div className="emptyCart">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="55"
              height="55"
              fill="currentColor"
              className="bi bi-bag-fill"
              viewBox="0 0 16 16"
              style={{ color: "#989fa5" }}
            >
              <path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1m3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4z" />
            </svg>

            <h2 className="mt-4 mb-3">Your Cart is Empty</h2>

            <p className="mb-4">
              Looks like you haven't added anything to your cart yet. Start
              shopping to fill it up!
            </p>

            <button
              type="button"
              className="continueShoppingButton"
              onClick={() => {
                setCartOpen(false);
                setProductDetailsOpen(false);
                setSelectedProduct(null);
              }}
            >
              Continue Shopping
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="30"
                height="30"
                fill="currentColor"
                className="bi bi-arrow-right-short"
                viewBox="0 0 16 16"
              >
                <path
                  fill-rule="evenodd"
                  d="M4 8a.5.5 0 0 1 .5-.5h5.793L8.146 5.354a.5.5 0 1 1 .708-.708l3 3a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708-.708L10.293 8.5H4.5A.5.5 0 0 1 4 8"
                />
              </svg>
            </button>
          </div>
        ) : (
          <div>
            <h3>Shopping cart</h3>

            {cart.map((cartItem) => (
              <div className="cartItem" key={cartItem.id}>
                <CartItem cartItem={cartItem} setCart={setCart} />
              </div>
            ))}

            <div>
              <h2>Order Summary</h2>
              <p>Items: </p>
              <p>Shipping:</p>

              <div></div>

              <p>Total:</p>

              <button>Proceed to Checkout</button>
              <button onClick={() => setCartOpen(false)}>
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;
