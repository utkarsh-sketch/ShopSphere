
function Navbar({ cartCount }) {
    return (
      <nav className="navbar">
        <h2 className="logo">ShopSphere</h2>
  
        <div className="nav-links">
          <a href="#products">Products</a>
          <span className="cart-count">
            Cart ({cartCount})
          </span>
        </div>
      </nav>
    );
  }
  
  export default Navbar;
  