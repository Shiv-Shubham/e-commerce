import { useNavigate } from "react-router-dom";

export default function Cancel() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-pink-50 to-orange-50 flex flex-col justify-center items-center p-6">
      <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-lg text-center border border-gray-100">
        <div className="w-24 h-24 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>
        <h1 className="text-4xl font-extrabold text-gray-900 mb-3">Order Cancelled</h1>
        <p className="text-gray-600 mb-6 text-lg">
          Your order has been cancelled. Don't worry, your items are still in your cart.
        </p>

        <div className="bg-red-50 p-6 rounded-2xl mb-8 border-2 border-red-200">
          <p className="text-gray-700 leading-relaxed">
            You can review your cart and try again when you're ready. We're here to help!
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <button
            onClick={() => navigate("/cart")}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl hover:from-blue-700 hover:to-purple-700 font-bold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300"
          >
            Back to Cart
          </button>
          <button
            onClick={() => navigate("/products")}
            className="bg-gray-100 text-gray-700 py-3 rounded-xl hover:bg-gray-200 font-semibold transition-colors"
          >
            Continue Shopping
          </button>
          <button
            onClick={() => navigate("/")}
            className="bg-gray-50 text-gray-600 py-3 rounded-xl hover:bg-gray-100 font-semibold transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}