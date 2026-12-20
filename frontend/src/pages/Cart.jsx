
import { Link } from "react-router-dom";
import { Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import oliveHeadphones from "../assets/olive-headphones.jpg";
import "./Cart.css";

function Cart() {
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    cartTotal,
  } = useCart();

  const getProductImage = (product) => {
    return product.name === "Wireless Headphones"
      ? oliveHeadphones
      : product.image;
  };

  return (
    <main className="cart-page">
      <div className="cart-container">

        <div className="cart-heading">
          <span>YOUR SHOPPING BAG</span>
          <h1>My Cart</h1>
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <ShoppingBag size={45} />
            <h2>Your Cart is Empty</h2>
            <p>Looks like you haven't added anything yet.</p>

            <Link to="/shop" className="continue-shopping">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="cart-content">

            <div className="cart-items">
              {cartItems.map((item) => (
                <div className="cart-item" key={item._id}>

                  <img
                    src={getProductImage(item)}
                    alt={item.name}
                  />

                  <div className="cart-item-info">
                    <span>{item.category}</span>

                    <h3>{item.name}</h3>

                    <strong>
                      Rs. {Number(item.price).toLocaleString("en-LK")}
                    </strong>

                    <div className="cart-quantity">
                      <button
                        type="button"
                        disabled={item.quantity <= 1}
                        onClick={() =>
                          updateQuantity(item._id, item.quantity - 1)
                        }
                      >
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        type="button"
                        disabled={item.quantity >= item.stock}
                        onClick={() =>
                          updateQuantity(item._id, item.quantity + 1)
                        }
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="remove-cart-item"
                    aria-label="Remove product"
                    onClick={() => removeFromCart(item._id)}
                  >
                    <Trash2 size={19} />
                  </button>

                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h2>Order Summary</h2>

              <div className="cart-total-row">
                <span>Total</span>

                <strong>
                  Rs. {Number(cartTotal).toLocaleString("en-LK")}
                </strong>
              </div>

              <Link
                to="/checkout"
                className="checkout-button"
              >
                Proceed to Checkout
              </Link>

              <Link to="/shop" className="back-shopping-link">
                Continue Shopping
              </Link>
            </div>

          </div>
        )}

      </div>
    </main>
  );
}

export default Cart;
