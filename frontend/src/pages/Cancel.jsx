import { useNavigate } from "react-router-dom";

export default function Cancel() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-100 to-red-50 flex flex-col justify-center items-center p-6">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md text-center">
        <div className="text-6xl mb-4">❌</div>
        <h1 className="text-3xl font-bold text-red-600 mb-2">Order Cancelled</h1>
        <p className="text-gray-600 mb-6">
          Your order has been cancelled. Your items remain in your cart.
        </p>

        <div className="flex flex-col gap-3">
          <button
            onClick={() => navigate("/cart")}
            className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 font-semibold"
          >
            Back to Cart
          </button>
          <button
            onClick={() => navigate("/products")}
            className="bg-gray-400 text-white py-2 rounded hover:bg-gray-500 font-semibold"
          >
            Continue Shopping
          </button>
          <button
            onClick={() => navigate("/")}
            className="bg-gray-200 text-gray-700 py-2 rounded hover:bg-gray-300 font-semibold"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}