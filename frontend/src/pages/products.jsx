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
      setShownProducts(products.filter(p => p.category === selectedCat));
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
    <div className="p-6 bg-gray-100 min-h-screen">

      <h1 className="text-2xl font-bold mb-4">Products</h1>

      <CategoryFilter 
        categories={categories} 
        selected={selectedCat} 
        setSelected={setSelectedCat} 
      />

      {/* Product Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {shownProducts.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

    </div>
  );
}
