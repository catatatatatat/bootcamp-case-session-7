"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function ProductDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${slug}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [slug]);

  if (!product) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="text-black max-w-2xl mx-auto bg-white rounded-xl shadow p-6">
      <img
        src={product.image}
        alt={product.title}
        className="w-60 h-60 object-contain mx-auto mb-4"
      />
      <h1 className="text-2xl font-bold mb-2 text-center">{product.title}</h1>
      <p className="text-gray-600 text-center mb-2">Category: {product.category}</p>
      <p className="text-blue-600 text-center font-semibold text-xl mb-4">
        ${product.price}
      </p>
      <p className="text-gray-700 mb-6">{product.description}</p>

      <div className="text-center">
        <Link
          href="/"
          className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}
