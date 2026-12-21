
import { useEffect, useState } from "react";
import API from "../services/api";
import "./AdminOrders.css";

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await API.get("/orders");
      setOrders(response.data.orders || []);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to load orders."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, orderStatus) => {
    try {
      const response = await API.put(
        `/orders/${orderId}/status`,
        { orderStatus }
      );

      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order._id === orderId
            ? {
                ...order,
                orderStatus: response.data.order.orderStatus,
              }
            : order
        )
      );
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Unable to update order status."
      );
    }
  };

  const formatPrice = (price) =>
    Number(price || 0).toLocaleString("en-LK");

  return (
    <main className="admin-orders-page">
      <div className="admin-orders-container">

        {/* Page Heading */}
        <div className="admin-orders-heading">
          <span>OLIVÉ ADMIN</span>
          <h1>Manage Orders</h1>
          <p>View and manage customer orders.</p>
        </div>

        {loading && <p>Loading orders...</p>}

        {error && (
          <p className="admin-orders-error">{error}</p>
        )}

        {!loading && !error && orders.length === 0 && (
          <p className="admin-orders-empty">
            No orders found.
          </p>
        )}

        {!loading && !error && orders.length > 0 && (
          <div className="admin-orders-list">

            {orders.map((order) => (
              <article
                className="admin-order-card"
                key={order._id}
              >

                {/* Order Header */}
                <div className="admin-order-header">
                  <div>
                    <span>ORDER ID</span>
                    <strong>{order._id}</strong>
                  </div>

                  <select
                    value={order.orderStatus}
                    onChange={(e) =>
                      handleStatusChange(
                        order._id,
                        e.target.value
                      )
                    }
                  >
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>

                {/* Customer Details */}
                <div className="admin-customer-info">
                  <h3>Customer Details</h3>

                  <p>
                    Name: {order.user?.name || "N/A"}
                  </p>

                  <p>
                    Email: {order.user?.email || "N/A"}
                  </p>
                </div>

                {/* Product Details */}
                <div className="admin-order-products">
                  <h3>Ordered Products</h3>

                  {order.orderItems.map((item, index) => (
                    <div
                      className="admin-order-product"
                      key={`${item.product?._id || item.product || item.name}-${index}`}
                    >

                      <div className="admin-order-product-info">

                        <img
                          src={item.image || "/placeholder.png"}
                          alt={item.name}
                          className="admin-order-product-image"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = "/placeholder.png";
                          }}
                        />

                        <div className="admin-order-product-details">
                          <strong>{item.name}</strong>

                          <span>
                            Quantity: {item.quantity}
                          </span>

                          {item.size && (
                            <span className="admin-order-variant">
                              Size: {item.size}
                            </span>
                          )}

                          {item.colour && (
                            <span className="admin-order-variant">
                              Colour: {item.colour}
                            </span>
                          )}

                          <span>
                            Unit Price: Rs.{" "}
                            {formatPrice(item.price)}
                          </span>
                        </div>

                      </div>

                      <strong className="admin-order-product-total">
                        Rs.{" "}
                        {formatPrice(
                          Number(item.price) * Number(item.quantity)
                        )}
                      </strong>

                    </div>
                  ))}
                </div>

                {/* Order Footer */}
                <div className="admin-order-footer">
                  <span>
                    {new Date(order.createdAt).toLocaleDateString("en-LK")}
                  </span>

                  <strong>
                    Total: Rs.{" "}
                    {formatPrice(order.totalAmount)}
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

export default AdminOrders;
