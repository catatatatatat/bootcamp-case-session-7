"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products?limit=5")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
    );
  };

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-center">Product Showcase</h1>

      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Search product..."
          className="bg-white text-black border border-gray-300 rounded-md px-4 py-2 w-1/2 focus:outline-none focus:ring focus:ring-blue-300"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid md:grid-cols-3 gap-6 ">
        {filtered.map((product) => (
          <div
            key={product.id}
            className="bg-white text-black rounded-xl shadow-md hover:shadow-lg transition p-5 flex flex-col items-center text-center"
          >
            <img
              src={product.image}
              alt={product.title}
              className="w-40 h-40 object-contain mb-3"
            />
            <h3 className="font-semibold text-center mb-2 line-clamp-2">
              {product.title}
            </h3>
            <p className="text-blue-600 font-medium mb-3">${product.price}</p>

            <div className="flex gap-2">
              <Link
                href={`/products/${product.id}`}
                className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
              >
                View Details
              </Link>

              <button
                onClick={() => toggleFavorite(product.id)}
                className={`px-3 py-1 rounded ${
                  favorites.includes(product.id)
                    ? "bg-yellow-400 text-black"
                    : "bg-gray-200 text-gray-800"
                } hover:opacity-80`}
              >
                {favorites.includes(product.id) ? "★ Favorited" : "☆ Favorite"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-gray-500 mt-10">No products found.</p>
      )}
    </div>
  );
}
