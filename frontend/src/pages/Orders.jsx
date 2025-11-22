import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { orderApi } from "../api/orderApi";
import { useAuthStore } from "../store/authStore";

export default function Orders() {
  const navigate = useNavigate();
  const { token } = useAuthStore();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }
    fetchOrders();
  }, [token, navigate]);

  const fetchOrders = async () => {
    setLoading(true);
    setMessage("");
    try {
      const res = await orderApi.getMyOrders();
      setOrders(res.data.orders || res.data || []);
    } catch (error) {
      setMessage(error.response?.data?.error || "Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">My Orders</h1>
          <button
            onClick={() => navigate("/products")}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Continue Shopping
          </button>
        </div>

        {loading ? (
          <div className="text-center text-gray-600">Loading orders...</div>
        ) : message ? (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {message}
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-white rounded shadow p-8 text-center">
            <p className="text-gray-600 mb-4">You haven't placed any orders yet</p>
            <button
              onClick={() => navigate("/products")}
              className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
            >
              Shop Now
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="bg-white rounded shadow p-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4 pb-4 border-b">
                  <div>
                    <p className="text-sm text-gray-600">Order ID</p>
                    <p className="font-bold">{order.id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Date</p>
                    <p className="font-bold">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total</p>
                    <p className="font-bold text-lg">₹{order.totalPrice}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Status</p>
                    <p
                      className={`font-bold px-3 py-1 rounded text-white text-sm w-fit ${
                        order.status === "completed"
                          ? "bg-green-600"
                          : order.status === "pending"
                          ? "bg-yellow-600"
                          : order.status === "shipped"
                          ? "bg-blue-600"
                          : "bg-gray-600"
                      }`}
                    >
                      {order.status?.toUpperCase() || "PENDING"}
                    </p>
                  </div>
                </div>

                {/* Order Items */}
                <div className="mb-4">
                  <p className="font-semibold mb-2">Items:</p>
                  <div className="space-y-2">
                    {order.items?.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex justify-between text-sm bg-gray-50 p-2 rounded"
                      >
                        <span>{item.name}</span>
                        <span>
                          Qty: {item.quantity} × ₹{item.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Shipping Address */}
                {order.shippingAddress && (
                  <div className="bg-gray-50 p-4 rounded">
                    <p className="font-semibold mb-2">Shipping Address:</p>
                    <p className="text-sm text-gray-700">
                      {order.shippingAddress.firstName}{" "}
                      {order.shippingAddress.lastName}
                    </p>
                    <p className="text-sm text-gray-700">
                      {order.shippingAddress.address}
                    </p>
                    <p className="text-sm text-gray-700">
                      {order.shippingAddress.city}, {order.shippingAddress.state}{" "}
                      {order.shippingAddress.zipCode}
                    </p>
                  </div>
                )}

                <button
                  onClick={() => navigate(`/orders/${order.id}`)}
                  className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}