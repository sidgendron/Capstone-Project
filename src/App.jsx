import { useState } from "react";
import SearchBar from "./components/SearchBar";
import ProductList from "./components/ProductList";
import ProductDetails from "./components/ProductDetails";
import DisplayProducts from "./components/DisplayProducts";
import Cart from "./components/Cart";
import "./css/App.css";

function App() {
  const [search, setSearch] = useState("");
  const [allProducts, setAllProducts] = useState([]);
  const [productList, setProductList] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [productDetailsOpen, setProductDetailsOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const itemCount = cart.reduce((total, item) => total + item.count, 0);

  return (
    <div className="container-fluid m-0 p-0">
      <div className="header bg-dark w-100">
        {/*Store name with icon*/}
        <div className="d-flex align-items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="33"
            height="33"
            fill="currentColor"
            viewBox="0 0 16 16"
            className="bi bi-cart-fill"
            style={{ color: "#fa8e00" }}
          >
            <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5M5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4m7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4m-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2m7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2" />
          </svg>

          <p className="storeName text-white ps-3 py-1 m-0">Capstone</p>
        </div>
        {/*Search bar and cart button*/}
        <div className="d-flex align-items-center flex-row justify-content-end gap-lg-5 gap-md-3 gap-sm-1">
          <SearchBar
            search={search}
            setSearch={setSearch}
            allProducts={allProducts}
            setProductList={setProductList}
            setCartOpen={setCartOpen}
            setProductDetailsOpen={setProductDetailsOpen}
            setSelectedProduct={setSelectedProduct}
          />

          <button
            type="button"
            className="cartButton"
            onClick={() => setCartOpen(true)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="38"
              height="38"
              fill="currentColor"
              className="bi bi-basket2-fill bg-dark cartIcon"
              viewBox="0 0 16 16"
            >
              <path d="M5.929 1.757a.5.5 0 1 0-.858-.514L2.217 6H.5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h.623l1.844 6.456A.75.75 0 0 0 3.69 15h8.622a.75.75 0 0 0 .722-.544L14.877 8h.623a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5h-1.717L10.93 1.243a.5.5 0 1 0-.858.514L12.617 6H3.383zM4 10a1 1 0 0 1 2 0v2a1 1 0 1 1-2 0zm3 0a1 1 0 0 1 2 0v2a1 1 0 1 1-2 0zm4-1a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0v-2a1 1 0 0 1 1-1" />
            </svg>

            {itemCount > 0 ? (
              <span className="cartItemCount">{itemCount}</span>
            ) : null}
          </button>
        </div>
      </div>

      <ProductList
        setAllProducts={setAllProducts}
        setProductList={setProductList}
        setLoading={setLoading}
      />

      {cartOpen ? (
        <Cart
          cartOpen={cartOpen}
          setCartOpen={setCartOpen}
          cart={cart}
          setCart={setCart}
          setProductDetailsOpen={setProductDetailsOpen}
          setSelectedProduct={setSelectedProduct}
        />
      ) : productDetailsOpen ? (
        <ProductDetails
          productDetailsOpen={productDetailsOpen}
          setProductDetailsOpen={setProductDetailsOpen}
          selectedProduct={selectedProduct}
          setSelectedProduct={setSelectedProduct}
          cart={cart}
          setCart={setCart}
        />
      ) : (
        <DisplayProducts
          productList={productList}
          setSelectedProduct={setSelectedProduct}
          setProductDetailsOpen={setProductDetailsOpen}
          loading={loading}
          cart={cart}
          setCart={setCart}
        />
      )}
    </div>
  );
}

export default App;
