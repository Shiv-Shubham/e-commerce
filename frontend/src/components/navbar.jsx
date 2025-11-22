import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { useCartStore } from "../store/cartStore";

export default function Navbar() {
  const navigate = useNavigate();
  const { user, logout, token } = useAuthStore();
  const cartItems = useCartStore((state) => state.items);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div
          onClick={() => navigate("/")}
          className="text-2xl font-bold cursor-pointer hover:text-blue-400"
        >
          🛍️ E-Shop
        </div>

        <div className="flex gap-4 items-center">
          <button
            onClick={() => navigate("/products")}
            className="hover:text-blue-400"
          >
            Products
          </button>

          {token && (
            <button
              onClick={() => navigate("/orders")}
              className="hover:text-blue-400"
            >
              📦 Orders
            </button>
          )}

          <button
            onClick={() => navigate("/cart")}
            className="relative hover:text-blue-400"
          >
            🛒 Cart
            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-600 text-white px-2 py-1 rounded-full text-xs">
                {cartItems.length}
              </span>
            )}
          </button>

          {token ? (
            <>
              <span className="text-sm">👤 {user?.name || "User"}</span>
              <button
                onClick={handleLogout}
                className="bg-red-600 px-3 py-1 rounded hover:bg-red-700"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => navigate("/login")}
                className="bg-blue-600 px-3 py-1 rounded hover:bg-blue-700"
              >
                Login
              </button>
              <button
                onClick={() => navigate("/register")}
                className="bg-green-600 px-3 py-1 rounded hover:bg-green-700"
              >
                Register
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}