export default function CategoryFilter({ categories, selected, setSelected }) {
  return (
    <div className="mb-8 flex gap-3 flex-wrap">
      <button
        onClick={() => setSelected("all")}
        className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 ${
          selected === "all"
            ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-105"
            : "bg-white text-gray-700 hover:bg-gray-100 shadow-md hover:shadow-lg border border-gray-200"
        }`}
      >
        All Products
      </button>
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setSelected(cat)}
          className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 ${
            selected === cat
              ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-105"
              : "bg-white text-gray-700 hover:bg-gray-100 shadow-md hover:shadow-lg border border-gray-200"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}