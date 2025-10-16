import React, { useState } from "react";

const products = [
  { name: "Notebook", price: 5, category: "Stationery" },
  { name: "Pen", price: 2, category: "Stationery" },
  { name: "Backpack", price: 25, category: "Bags" },
  { name: "Laptop", price: 800, category: "Electronics" },
  { name: "Headphones", price: 50, category: "Electronics" },
  { name: "Handbag", price: 45, category: "Bags" },
];

export default function ProductList() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Stationery", "Bags", "Electronics"];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((item) => item.category === selectedCategory);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Product List</h1>

      {/* Category Filter Buttons */}
      <div className="flex gap-3 mb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-lg border ${
              selectedCategory === cat
                ? "bg-blue-500 text-white"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product List */}
      <ul className="space-y-3">
        {filteredProducts.map((product, index) => (
          <li
            key={index}
            className="p-4 border rounded-lg shadow-sm flex justify-between"
          >
            <span>{product.name}</span>
            <span className="text-gray-500">${product.price}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
