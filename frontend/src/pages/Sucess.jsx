import { useNavigate, useSearchParams } from "react-router-dom";

export default function Success() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get("orderId");

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-100 to-green-50 flex flex-col justify-center items-center p-6">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md text-center">
        <div className="text-6xl mb-4">✅</div>
        <h1 className="text-3xl font-bold text-green-600 mb-2">Order Successful!</h1>
        <p className="text-gray-600 mb-4">Thank you for your purchase.</p>

        {orderId && (
          <div className="bg-gray-100 p-4 rounded mb-6">
            <p className="text-sm text-gray-600">Order ID</p>
            <p className="text-lg font-bold text-gray-800">{orderId}</p>
          </div>
        )}

        <p className="text-gray-600 mb-6">
          We'll send you an email confirmation shortly with your order details and tracking information.
        </p>

        <div className="flex flex-col gap-3">
          <button
            onClick={() => navigate("/products")}
            className="bg-green-600 text-white py-2 rounded hover:bg-green-700 font-semibold"
          >
            Continue Shopping
          </button>
          <button
            onClick={() => navigate("/")}
            className="bg-gray-400 text-white py-2 rounded hover:bg-gray-500 font-semibold"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}