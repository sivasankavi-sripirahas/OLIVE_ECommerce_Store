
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

  const getProductPrice = (product) => {
    const price = Number(product.price) || 0;
    const offerPrice = Number(product.offerPrice);

    const hasOffer =
      product.offerPrice !== null &&
      product.offerPrice !== undefined &&
      product.offerPrice !== "" &&
      offerPrice > 0 &&
      offerPrice < price;

    return hasOffer ? offerPrice : price;
  };

  const getCartItemId = (item) => {
    return (
      item.cartItemId ||
      `${item._id}_${item.selectedSize || "no-size"}_${item.selectedColour || "no-colour"}`
    );
  };

  return (
    <main className="cart-page">
      <div className="cart-container">

        {/* Cart Heading */}
        <div className="cart-heading">
          <span>YOUR SHOPPING BAG</span>
          <h1>My Cart</h1>
        </div>

        {/* Empty Cart */}
        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <ShoppingBag size={45} />

            <h2>Your Cart is Empty</h2>

            <p>
              Looks like you haven't added anything yet.
            </p>

            <Link
              to="/shop"
              className="continue-shopping"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="cart-content">

            {/* Cart Items */}
            <div className="cart-items">
              {cartItems.map((item) => {
                const itemId = getCartItemId(item);
                const productPrice = getProductPrice(item);

                const hasOffer =
                  productPrice < Number(item.price);

                return (
                  <div
                    className="cart-item"
                    key={itemId}
                  >
                    {/* Product Image */}
                    <img
                      src={getProductImage(item)}
                      alt={item.name}
                    />

                    {/* Product Information */}
                    <div className="cart-item-info">
                      <span>{item.category}</span>

                      <h3>{item.name}</h3>

                      {/* Product Price */}
                      <strong>
                        Rs. {productPrice.toLocaleString("en-LK")}
                      </strong>

                      {hasOffer && (
                        <del className="cart-original-price">
                          Rs. {Number(item.price).toLocaleString("en-LK")}
                        </del>
                      )}

                      {/* Selected Size */}
                      {item.selectedSize && (
                        <p className="cart-item-variant">
                          <span>Size:</span> {item.selectedSize}
                        </p>
                      )}

                      {/* Selected Colour */}
                      {item.selectedColour && (
                        <p className="cart-item-variant">
                          <span>Colour:</span> {item.selectedColour}
                        </p>
                      )}

                      {/* Quantity */}
                      <div className="cart-quantity">
                        <button
                          type="button"
                          disabled={item.quantity <= 1}
                          onClick={() =>
                            updateQuantity(
                              itemId,
                              item.quantity - 1
                            )
                          }
                        >
                          -
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          type="button"
                          disabled={
                            item.quantity >= Number(item.stock)
                          }
                          onClick={() =>
                            updateQuantity(
                              itemId,
                              item.quantity + 1
                            )
                          }
                        >
                          +
                        </button>
                      </div>

                      {/* Subtotal */}
                      <p className="cart-item-subtotal">
                        Subtotal: Rs.{" "}
                        {(productPrice * item.quantity).toLocaleString("en-LK")}
                      </p>
                    </div>

                    {/* Remove Item */}
                    <button
                      type="button"
                      className="remove-cart-item"
                      aria-label={`Remove ${item.name} from cart`}
                      onClick={() => removeFromCart(itemId)}
                    >
                      <Trash2 size={19} />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Order Summary */}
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

              <Link
                to="/shop"
                className="back-shopping-link"
              >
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
