
import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import Cart from "./components/Cart";
import { getProducts } from "./services/productService";

function App() {
  // Products received from backend
  const [products, setProducts] = useState([]);

  // Cart state
  const [cart, setCart] = useState([]);

  // Loading and error states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch products from backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  function addToCart(product) {
    setCart((previousCart) => [...previousCart, product]);
  }

  function removeFromCart(indexToRemove) {
    setCart((previousCart) =>
      previousCart.filter((_, index) => index !== indexToRemove)
    );
  }

  return (
    <>
      <Navbar cartCount={cart.length} />

      <main className="container">
        <section className="hero">
          <h1>Welcome to ShopSphere - Explore Our Products</h1>
          <p>Discover amazing products at ShopSphere. Now Live!</p>
        </section>

        <section id="products">
          <h2>Our Products</h2>

          {loading && <p>Loading products...</p>}

          {error && <p>Error: {error}</p>}

          {!loading && !error && products.length === 0 && (
            <p>No products available.</p>
          )}

          {!loading && !error && products.length > 0 && (
            <div className="products-grid">
              {products.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onAddToCart={addToCart}
                />
              ))}
            </div>
          )}
        </section>

        <Cart
          cart={cart}
          onRemoveFromCart={removeFromCart}
        />
      </main>
    </>
  );
}

export default App;
