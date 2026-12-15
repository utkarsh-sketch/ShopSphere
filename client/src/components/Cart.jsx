
function Cart({ cart, onRemoveFromCart }) {
    const total = cart.reduce(
      (sum, item) => sum + item.price,
      0
    );
  
    return (
      <section className="cart">
        <h2>Your Cart</h2>
  
        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            {cart.map((item, index) => (
              <div className="cart-item" key={index}>
                <span>{item.name}</span>
  
                <span>
                  ₹{item.price.toLocaleString("en-IN")}
                </span>
  
                <button
                  className="remove-btn"
                  onClick={() => onRemoveFromCart(index)}
                >
                  Remove
                </button>
              </div>
            ))}
  
            <h3>
              Total: ₹{total.toLocaleString("en-IN")}
            </h3>
          </>
        )}
      </section>
    );
  }
  
  export default Cart;
  