import { useNavigate, useSearchParams } from "react-router-dom";

export default function Success() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get("orderId");

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex flex-col justify-center items-center p-6">
      <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-lg text-center border border-gray-100">
        <div className="w-24 h-24 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce-slow">
          <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-4xl font-extrabold text-gray-900 mb-3">Order Successful!</h1>
        <p className="text-gray-600 mb-6 text-lg">Thank you for your purchase. We're excited to serve you!</p>

        {orderId && (
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-2xl mb-6 border-2 border-blue-100">
            <p className="text-sm text-gray-600 mb-2 font-semibold">Order ID</p>
            <p className="text-2xl font-extrabold text-gray-900">{orderId}</p>
          </div>
        )}

        <div className="bg-green-50 p-6 rounded-2xl mb-8 border-2 border-green-200">
          <p className="text-gray-700 leading-relaxed">
            We'll send you an email confirmation shortly with your order details and tracking information.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <button
            onClick={() => navigate("/products")}
            className="bg-gradient-to-r from-green-600 to-emerald-600 text-white py-4 rounded-xl hover:from-green-700 hover:to-emerald-700 font-bold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300"
          >
            Continue Shopping
          </button>
          <button
            onClick={() => navigate("/orders")}
            className="bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 font-semibold shadow-md hover:shadow-lg transition-all duration-300"
          >
            View My Orders
          </button>
          <button
            onClick={() => navigate("/")}
            className="bg-gray-100 text-gray-700 py-3 rounded-xl hover:bg-gray-200 font-semibold transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}