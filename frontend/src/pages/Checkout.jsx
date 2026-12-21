
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Truck } from "lucide-react";
import { useCart } from "../context/CartContext";
import API from "../services/api";
import "./Checkout.css";

function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const subtotal = Number(cartTotal) || 0;
  const deliveryFee = 0;
  const totalAmount = subtotal + deliveryFee;

  const formatPrice = (price) =>
    Number(price || 0).toLocaleString("en-LK");

  // Get the actual selling price
  const getProductPrice = (item) => {
    const originalPrice = Number(item.price) || 0;
    const offerPrice = Number(item.offerPrice);

    return offerPrice > 0 && offerPrice < originalPrice
      ? offerPrice
      : originalPrice;
  };

  // Get unique cart item ID
  const getCartItemId = (item) =>
    item.cartItemId ||
    `${item._id}_${item.selectedSize || "no-size"}_${item.selectedColour || "no-colour"}`;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!localStorage.getItem("token")) {
      navigate("/login");
      return;
    }

    if (cartItems.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    setLoading(true);

    try {
      const orderData = {
        orderItems: cartItems.map((item) => ({
          product: item._id,
          quantity: item.quantity,
          size: item.selectedSize || "",
          colour: item.selectedColour || "",
        })),

        shippingAddress: {
          fullName: formData.name,
          address: formData.address,
          city: formData.city,
          postalCode: formData.postalCode,
          phone: formData.phone,
        },

        paymentMethod: "Cash on Delivery",
      };

      await API.post("/orders", orderData);

      clearCart();

      alert("Order placed successfully!");

      navigate("/shop");
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to place order. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <main className="checkout-page">
        <div className="checkout-empty">
          <h2>Your Cart is Empty</h2>
          <Link to="/shop">Continue Shopping</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <div className="checkout-container">

        {/* Checkout Heading */}
        <div className="checkout-heading">
          <span>OLIVÉ STORE</span>
          <h1>Checkout</h1>
          <p>Complete your order details below.</p>
        </div>

        <div className="checkout-content">

          {/* Delivery Information */}
          <form
            className="checkout-form"
            onSubmit={handleSubmit}
          >
            <h2>Delivery Information</h2>

            {error && (
              <p className="checkout-error">{error}</p>
            )}

            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <label>Delivery Address</label>
            <textarea
              name="address"
              placeholder="Enter your delivery address"
              value={formData.address}
              onChange={handleChange}
              rows="4"
              required
            />

            <label>City</label>
            <input
              type="text"
              name="city"
              placeholder="Enter your city"
              value={formData.city}
              onChange={handleChange}
              required
            />

            <label>Postal Code</label>
            <input
              type="text"
              name="postalCode"
              placeholder="Enter your postal code"
              value={formData.postalCode}
              onChange={handleChange}
              required
            />

            {/* Payment Method */}
            <div className="checkout-payment">
              <h3>Payment Method</h3>
              <p>Cash on Delivery</p>
              <span>Pay when your order arrives.</span>
            </div>

            <button
              type="submit"
              className="place-order-button"
              disabled={loading}
            >
              {loading ? "Placing Order..." : "Place Order"}
            </button>
          </form>

          {/* Order Summary */}
          <div className="checkout-summary">
            <h2>Order Summary</h2>

            {/* Products */}
            <div className="checkout-items">
              {cartItems.map((item) => {
                const itemId = getCartItemId(item);
                const sellingPrice = getProductPrice(item);

                return (
                  <div
                    className="checkout-item"
                    key={itemId}
                  >
                    <div className="checkout-item-details">
                      <span>
                        {item.name} × {item.quantity}
                      </span>

                      {item.selectedSize && (
                        <p className="checkout-item-variant">
                          Size: {item.selectedSize}
                        </p>
                      )}

                      {item.selectedColour && (
                        <p className="checkout-item-variant">
                          Colour: {item.selectedColour}
                        </p>
                      )}
                    </div>

                    <strong>
                      Rs.{" "}
                      {formatPrice(
                        sellingPrice * item.quantity
                      )}
                    </strong>
                  </div>
                );
              })}
            </div>

            {/* Price Breakdown */}
            <div className="checkout-price-breakdown">
              <div className="checkout-price-row">
                <span>Subtotal</span>
                <strong>
                  Rs. {formatPrice(subtotal)}
                </strong>
              </div>

              <div className="checkout-price-row">
                <span>Delivery Fee</span>
                <strong className="free-delivery">
                  FREE
                </strong>
              </div>
            </div>

            {/* Total */}
            <div className="checkout-total">
              <span>Total Amount</span>
              <strong>
                Rs. {formatPrice(totalAmount)}
              </strong>
            </div>

            {/* Delivery Message */}
            <div className="checkout-free-delivery">
              <Truck size={21} />
              <span>Delivery within 2 - 3 Working Days</span>
            </div>

            <p className="checkout-payment-method">
              Payment Method: Cash on Delivery
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Checkout;
