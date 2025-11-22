import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white min-h-screen flex flex-col justify-center items-center">
      <h1 className="text-5xl font-bold mb-4">Welcome to E-Commerce</h1>
      <p className="text-xl mb-8">Find the best products at unbeatable prices</p>
      <div className="flex gap-4">
        <button
          onClick={() => navigate("/products")}
          className="bg-white text-blue-600 px-6 py-3 rounded font-bold hover:bg-gray-100"
        >
          Shop Now
        </button>
        <button
          onClick={() => navigate("/login")}
          className="bg-transparent border-2 border-white px-6 py-3 rounded font-bold hover:bg-white hover:text-blue-600"
        >
          Login
        </button>
      </div>
    </div>
  );
}