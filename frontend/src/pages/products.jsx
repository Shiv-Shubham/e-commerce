import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";
import ProductCard from "../components/productCard.jsx";
import CategoryFilter from "../components/categoryFilter.jsx";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [shownProducts, setShownProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCat, setSelectedCat] = useState("all");

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    if (selectedCat === "all") {
      setShownProducts(products);
    } else {
      setShownProducts(products.filter(p => p.category?.name === selectedCat));
    }
  }, [selectedCat, products]);

  const fetchProducts = async () => {
  try {
    const res = await axiosClient.get("/products");

    const items = res.data.products; // <-- extract array properly

    setProducts(items);
    setShownProducts(items);

   const uniqueCats = [
  ...new Set(items.map(p => p.category.name))
];

    setCategories(uniqueCats);

  } catch (err) {
    console.log("Error fetching products:", err);
  }
};

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Our Products</h1>
          <p className="text-gray-600">Discover our amazing collection of products</p>
        </div>

        {/* Category Filter */}
        <CategoryFilter 
          categories={categories} 
          selected={selectedCat} 
          setSelected={setSelectedCat} 
        />

        {/* Product Grid */}
        {shownProducts.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">No products found</h2>
            <p className="text-gray-600">Try selecting a different category</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {shownProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
