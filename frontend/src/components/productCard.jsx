import { useNavigate } from "react-router-dom";
import { useCartStore } from "../store/cartStore";

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = async (e) => {
    e.stopPropagation();
    try {
      await addItem(product.id, 1);
      alert("Added to cart!");
    } catch (error) {
      alert("Failed to add to cart");
    }
  };

  return (
    <div
      onClick={() => navigate(`/products/${product.id}`)}
      className="border p-3 rounded shadow bg-white hover:shadow-lg transition cursor-pointer"
    >
      <img
        src={product.ProductImage?.[0]?.url || "https://via.placeholder.com/200"}
        alt={product.name}
        className="h-40 w-full object-cover rounded"
      />
      <h3 className="font-bold mt-2 text-sm line-clamp-2">{product.name}</h3>
      <p className="text-gray-600 text-xs line-clamp-2">{product.description}</p>
      <p className="font-semibold text-lg mt-1">₹{product.price}</p>
      <button
        onClick={handleAddToCart}
        className="w-full mt-2 bg-blue-600 text-white py-1 rounded hover:bg-blue-700 text-sm"
      >
        Add to Cart
      </button>
    </div>
  );
}