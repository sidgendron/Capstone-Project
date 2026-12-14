import { useState } from "react";
import SearchBar from "./components/SearchBar";
import ProductList from "./components/ProductList";
import ProductDetails from "./components/ProductDetails";
import DisplayProducts from "./components/DisplayProducts";
import Cart from "./components/Cart";
import "./css/App.css";

function App() {
  const [search, setSearch] = useState("");
  const [productList, setProductList] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [productDetailsOpen, setProductDetailsOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggleProductDetails = () => {
    setProductDetailsOpen(!productDetailsOpen);
  };

  const toggleCart = () => {
    setCartOpen(!cartOpen);
  };

  return (
    <div className="container-fluid m-0 p-0">
      <div className="header bg-dark w-100">
        {/*Header with icon*/}
        <div className="d-flex align-items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="30"
            height="30"
            fill="currentColor"
            viewBox="0 0 16 16"
            className="text-warning bi bi-cart-fill"
          >
            <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5M5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4m7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4m-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2m7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2" />
          </svg>

          <p className="storeName text-white ps-3 py-1 m-0">Capstone</p>
        </div>
        <SearchBar
          search={search}
          setSearch={setSearch}
          loading={loading}
          setLoading={setLoading}
        />
      </div>

      <ProductList setProductList={setProductList} setLoading={setLoading} />

      <DisplayProducts
        productList={productList}
        setSelectedProduct={setSelectedProduct}
        setProductDetailsOpen={setProductDetailsOpen}
        loading={loading}
      />

      <ProductDetails
        productDetailsOpen={productDetailsOpen}
        toggleProductDetails={toggleProductDetails}
        selectedProduct={selectedProduct}
        setCart={setCart}
      />

      <Cart cartOpen={cartOpen} toggleCart={toggleCart} cart={cart} />
    </div>
  );
}

export default App;
