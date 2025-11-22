import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { productApi } from "../api/productApi";
import { useCartStore } from "../store/cartStore";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    setLoading(true);
    try {
      const res = await productApi.getOne(id);
      setProduct(res.data);
    } catch (error) {
      setMessage("Failed to load product details");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    try {
      await addItem(product.id, quantity);
      setMessage("✅ Added to cart successfully!");
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      setMessage("❌ Failed to add to cart");
    }
  };

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (value > 0) {
      setQuantity(value);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex justify-center items-center">
        <p className="text-gray-600">Loading product details...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center">
        <p className="text-gray-600 mb-4">Product not found</p>
        <button
          onClick={() => navigate("/products")}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <button
        onClick={() => navigate("/products")}
        className="mb-6 text-blue-600 hover:text-blue-800 font-semibold"
      >
        ← Back to Products
      </button>

      <div className="max-w-5xl mx-auto bg-white rounded shadow-lg p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Product Image */}
          <div className="flex flex-col">
            <img
              src={
                product.ProductImage?.[0]?.url ||
                "https://via.placeholder.com/400"
              }
              alt={product.name}
              className="h-96 object-cover rounded mb-4"
            />
            <div className="flex gap-2">
              {product.ProductImage?.map((img, idx) => (
                <img
                  key={idx}
                  src={img.url}
                  alt={`Product ${idx}`}
                  className="h-20 w-20 object-cover rounded cursor-pointer hover:opacity-75"
                />
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div>
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>

            {/* Category */}
            {product.category && (
              <p className="text-sm text-gray-600 mb-4">
                Category: <span className="font-semibold">{product.category.name}</span>
              </p>
            )}

            {/* Rating */}
            <div className="flex items-center mb-4">
              <div className="text-yellow-400">
                {"★".repeat(Math.floor(product.rating || 4))}
                {"☆".repeat(5 - Math.floor(product.rating || 4))}
              </div>
              <span className="ml-2 text-gray-600">
                ({product.reviews || 0} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="mb-6">
              <p className="text-4xl font-bold text-green-600">₹{product.price}</p>
              {product.originalPrice && (
                <>
                  <p className="text-lg text-gray-400 line-through">
                    ₹{product.originalPrice}
                  </p>
                  <p className="text-sm text-red-600">
                    {Math.round(
                      ((product.originalPrice - product.price) /
                        product.originalPrice) *
                        100
                    )}
                    % OFF
                  </p>
                </>
              )}
            </div>

            {/* Stock Status */}
            <p
              className={`mb-6 font-semibold ${
                product.stock > 0 ? "text-green-600" : "text-red-600"
              }`}
            >
              {product.stock > 0
                ? `In Stock (${product.stock} available)`
                : "Out of Stock"}
            </p>

            {/* Description */}
            <div className="mb-6">
              <h2 className="text-xl font-bold mb-2">Description</h2>
              <p className="text-gray-700 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Product Details */}
            {product.details && (
              <div className="mb-6">
                <h2 className="text-xl font-bold mb-2">Details</h2>
                <ul className="list-disc list-inside space-y-1 text-gray-700">
                  {Array.isArray(product.details) ? (
                    product.details.map((detail, idx) => (
                      <li key={idx}>{detail}</li>
                    ))
                  ) : (
                    <li>{product.details}</li>
                  )}
                </ul>
              </div>
            )}

            {/* Add to Cart Section */}
            <div className="border-t pt-6">
              {message && (
                <p
                  className={`mb-4 p-3 rounded text-center ${
                    message.includes("✅")
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {message}
                </p>
              )}

              <div className="flex gap-4 mb-4">
                <div className="flex-1">
                  <label className="block text-sm font-semibold mb-2">
                    Quantity:
                  </label>
                  <select
                    value={quantity}
                    onChange={handleQuantityChange}
                    className="w-full border p-2 rounded"
                    disabled={product.stock === 0}
                  >
                    {Array.from({ length: Math.min(10, product.stock) }, (_, i) => (
                      <option key={i + 1} value={i + 1}>
                        {i + 1}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className="flex-1 bg-blue-600 text-white py-2 px-6 rounded font-bold hover:bg-blue-700 disabled:bg-gray-400"
                >
                  🛒 Add to Cart
                </button>
              </div>

              <button
                onClick={() => navigate("/products")}
                className="w-full bg-gray-300 text-gray-700 py-2 rounded font-bold hover:bg-gray-400"
              >
                Continue Shopping
              </button>
            </div>

            {/* Additional Info */}
            <div className="mt-6 p-4 bg-blue-50 rounded">
              <p className="text-sm text-gray-700">
                ✓ Free shipping on orders above ₹500
              </p>
              <p className="text-sm text-gray-700">✓ 30-day return policy</p>
              <p className="text-sm text-gray-700">✓ 1-year warranty</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}