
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
        setOrders(response.data.orders);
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

  return (
    <main className="my-orders-page">
      <div className="my-orders-container">
        <div className="my-orders-heading">
          <span>OLIVE STORE</span>
          <h1>My Orders</h1>
          <p>View and track your recent purchases.</p>
        </div>

        {loading && <p>Loading your orders...</p>}

        {error && <p className="orders-error">{error}</p>}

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
              <article className="order-card" key={order._id}>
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

                <div className="order-products">
                  {order.orderItems.map((item, index) => (
                    <div className="order-product" key={item.product?._id || index}>
  <div className="order-product-details">
    <img
      src={
        item.name === "Wireless Headphones"
          ? oliveHeadphones
          : item.image
      }
      alt={item.name}
      className="order-product-image"
    />

    <div>
      <span>{item.name}</span>
      <small>Quantity: {item.quantity}</small>
    </div>
  </div>

  <strong>
    Rs. {(item.price * item.quantity).toLocaleString("en-LK")}
  </strong>
</div>
                  ))}
                </div>

                <div className="order-card-footer">
                  <span>
                    {new Date(order.createdAt).toLocaleDateString("en-LK")}
                  </span>
                  <strong>
                    Total: Rs. {Number(order.totalAmount).toLocaleString("en-LK")}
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
