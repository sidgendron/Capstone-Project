import "../css/SearchBar.css";

function SearchBar({
  search,
  setSearch,
  allProducts,
  setProductList,
  setCartOpen,
  setProductDetailsOpen,
  setSelectedProduct,
}) {
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!search.trim()) {
      alert("Please enter a product name.");
      return;
    }

    const searchResults = allProducts.filter((product) =>
      product.title.toLowerCase().includes(search.trim().toLowerCase()),
    );

    setProductList(searchResults);
    setCartOpen(false);
    setProductDetailsOpen(false);
    setSelectedProduct(null);
  };

  return (
    <div>
      <form
        className="d-flex align-items-center flex-row"
        onSubmit={handleSubmit}
      >
        <input
          id="search"
          type="text"
          name="search"
          placeholder="Search products"
          className="searchBar"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);

            if (e.target.value.trim() === "") {
              setProductList(allProducts);
            }
          }}
        />
        <button type="submit" className="searchButton">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            fill="currentColor"
            className="bi bi-search bi"
            viewBox="0 0 16 16"
          >
            <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
          </svg>
        </button>
      </form>
    </div>
  );
}

export default SearchBar;
