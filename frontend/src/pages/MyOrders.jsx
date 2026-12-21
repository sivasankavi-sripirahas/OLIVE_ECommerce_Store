
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "./MyOrders.css";
import oliveHeadphones from "../assets/olive-headphones.jpg";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await API.get("/orders/myorders");
        setOrders(response.data.orders || []);
      } catch (error) {
        setError(
          error.response?.data?.message ||
            "Unable to load your orders."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const formatPrice = (price) =>
    Number(price || 0).toLocaleString("en-LK");

  return (
    <main className="my-orders-page">
      <div className="my-orders-container">

        {/* Page Heading */}
        <div className="my-orders-heading">
          <span>OLIVÉ STORE</span>
          <h1>My Orders</h1>
          <p>View and track your recent purchases.</p>
        </div>

        {loading && <p>Loading your orders...</p>}

        {error && (
          <p className="orders-error">{error}</p>
        )}

        {!loading && !error && orders.length === 0 && (
          <div className="no-orders">
            <h2>No Orders Yet</h2>
            <p>You haven't placed any orders yet.</p>
            <Link to="/shop">Start Shopping</Link>
          </div>
        )}

        {!loading && !error && orders.length > 0 && (
          <div className="orders-list">

            {orders.map((order) => (
              <article
                className="order-card"
                key={order._id}
              >

                {/* Order Header */}
                <div className="order-card-header">
                  <div>
                    <span>ORDER ID</span>
                    <strong>{order._id}</strong>
                  </div>

                  <span
                    className={`order-status ${order.orderStatus.toLowerCase()}`}
                  >
                    {order.orderStatus}
                  </span>
                </div>

                {/* Ordered Products */}
                <div className="order-products">
                  {order.orderItems.map((item, index) => (
                    <div
                      className="order-product"
                      key={`${item.product?._id || item.product || item.name}-${index}`}
                    >

                      <div className="order-product-details">

                        <img
                          src={
                            item.name === "Wireless Headphones"
                              ? oliveHeadphones
                              : item.image || "/placeholder.png"
                          }
                          alt={item.name}
                          className="order-product-image"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = "/placeholder.png";
                          }}
                        />

                        <div className="order-product-info">
                          <span>{item.name}</span>

                          <small>
                            Quantity: {item.quantity}
                          </small>

                          {item.size && (
                            <small className="order-product-variant">
                              Size: {item.size}
                            </small>
                          )}

                          {item.colour && (
                            <small className="order-product-variant">
                              Colour: {item.colour}
                            </small>
                          )}

                          <small>
                            Unit Price: Rs. {formatPrice(item.price)}
                          </small>
                        </div>

                      </div>

                      <strong className="order-product-total">
                        Rs.{" "}
                        {formatPrice(
                          Number(item.price) * Number(item.quantity)
                        )}
                      </strong>

                    </div>
                  ))}
                </div>

                {/* Order Footer */}
                <div className="order-card-footer">
                  <span>
                    {new Date(order.createdAt).toLocaleDateString("en-LK")}
                  </span>

                  <strong>
                    Total: Rs. {formatPrice(order.totalAmount)}
                  </strong>
                </div>

              </article>
            ))}

          </div>
        )}

      </div>
    </main>
  );
}

export default MyOrders;
