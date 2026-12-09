
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

function Cart() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    cartTotal,
  } = useCart();

  return (
    <div className="cart-page">
      <h1>My Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Your Cart is Empty!</h2>
          <p>Looks like you haven't added anything yet.</p>
          <Link to="/" className="continue-btn">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="cart-layout">

          <div className="cart-products">
            {cartItems.map((item) => (
              <div className="cart-card" key={item.id}>

                <div className="cart-image">
                  <img src={item.image} alt={item.title} />
                </div>

                <div className="cart-info">
                  <h3>{item.title}</h3>

                  <p className="cart-price">
                    ${item.price.toFixed(2)}
                  </p>

                  <div className="cart-actions">

                    <div className="quantity-control">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            item.quantity - 1
                          )
                        }
                      >
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            item.quantity + 1
                          )
                        }
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      className="remove-btn"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>

                  </div>

                  <p className="item-subtotal">
                    Subtotal: ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>

              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Total Items</span>
              <span>
                {cartItems.reduce(
                  (total, item) => total + item.quantity,
                  0
                )}
              </span>
            </div>

            <div className="summary-row total-row">
              <span>Total Price</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>

            <button
              type="button"
              className="checkout-btn"
              onClick={() =>
                alert("Checkout feature coming soon!")
              }
            >
              Proceed to Checkout
            </button>

            <Link to="/" className="continue-btn">
              Continue Shopping
            </Link>
          </div>

        </div>
      )}
    </div>
  );
}

export default Cart;
