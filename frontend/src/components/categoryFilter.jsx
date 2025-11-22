export default function CategoryFilter({ categories, selected, setSelected }) {
  return (
    <div className="mb-6 flex gap-2 flex-wrap">
      <button
        onClick={() => setSelected("all")}
        className={`px-4 py-2 rounded font-semibold transition ${
          selected === "all"
            ? "bg-blue-600 text-white"
            : "bg-gray-300 text-gray-700 hover:bg-gray-400"
        }`}
      >
        All Products
      </button>
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setSelected(cat)}
          className={`px-4 py-2 rounded font-semibold transition ${
            selected === cat
              ? "bg-blue-600 text-white"
              : "bg-gray-300 text-gray-700 hover:bg-gray-400"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}