Project description: frontend-only e-commerce storefront using React and CSS, which allows users to browse products retrieved from an API, search for products, view product details, and manage a shopping cart.

Student name: Sydney Gendron-Silva.

Set up/run instructions:

1. Download the project from GitHub.
2. Open the project folder in a terminal and run the command "npm install" to install the dependencies.
3. In the terminal, also install Reactstrap and Boostrap by running the command "npm install reactstrap bootstrap".
4. To see the application, run the command "npm run dev" in the terminal, and open the returned local URL.

Required features implemented:

- Fetch products from DummyJSON using useEffect and fetch (or an equivalent asynchronous approach).
- Display product cards dynamically using reusable React components and .map().
- Each card must show an image, title, price, category, rating, and an Add to Cart button.
- Provide a way to view additional information about a product.
- Display a loading indicator while products are being fetched and a clear error message if the request fails.
- Allow users to select a product and view its image, title, description, price, rating, and an Add to Cart button.
- Details may appear in a modal, expanded panel, or separate view. React Router is not required.
- Provide a controlled search input that filters the displayed products by title, case-insensitively.
- Show an informative message when no products match the search.
- Add products to the cart.
- Display products currently in the cart.
- Increase and decrease the quantity of a selected cart item.
- Remove a selected item from the cart.
- If a product is added again, increase its quantity instead of creating a duplicate cart entry.
- Display the total item count and dynamically calculated cart subtotal.
- Prevent negative quantities; removing an item when its quantity reaches zero is acceptable.
- Display a useful message when the cart is empty.
- Use several focused, reusable components rather than placing the entire application in one component.
- Use props to pass data to children and callback props when children need to request changes in parent-owned state.
- Manage changing UI data using useState, and handle API fetching appropriately using useEffect.
- Use immutable updates when modifying arrays or objects in state.
- Use appropriate conditional rendering, list keys, imports, and exports.
- Keep files and functions reasonably organized and readable.
- Use a consistent, readable layout with recognizable buttons, inputs, and navigation between application areas.
- Make the site reasonably usable on desktop and mobile screens.
- Provide helpful feedback for loading, errors, no search results, and an empty cart.
- Plain CSS, Bootstrap, Reactstrap, Tailwind, and similar styling approaches are allowed.

Vercel URL: https://capstone-project-beta-azure.vercel.app/

AI disclosure: Copilot (view the PDF submitted).
