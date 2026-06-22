"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getProducts } from "@/lib/productApi";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  const categories = [
    "All",
    "Dog Medicine",
    "Cat Medicine",
    "Supplements",
    "Grooming",
    "Cattle Medicine",
    "Poultry Medicine",
    "Prescription Medicine",
  ];

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const res = await getProducts();
      setProducts(Array.isArray(res?.data) ? res.data : []);
    } catch (error) {
      console.log("Products error:", error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter((product) => product.category === activeCategory);

  return (
    <main className="min-h-screen bg-[#F8FAFC] px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-4xl font-black text-slate-900">
            Veterinary Products
          </h1>

          <p className="mt-2 text-slate-600">
            Medicines, supplements and pet care products.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-3">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setActiveCategory(item)}
              className={`rounded-full border px-5 py-2 text-sm font-bold transition ${
                activeCategory === item
                  ? "border-emerald-600 bg-emerald-600 text-white"
                  : "bg-white text-slate-700 hover:border-emerald-600 hover:text-emerald-700"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="font-bold text-slate-500">Loading products...</p>
        ) : filteredProducts.length === 0 ? (
          <p className="font-bold text-slate-500">No products found.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <Link
                key={product._id}
                href={`/products/${product.slug}`}
                className="rounded-3xl bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <img
                  src={product.image?.url}
                  alt={product.name}
                  className="h-44 w-full rounded-2xl object-cover"
                />

                <p className="mt-4 text-xs font-bold uppercase text-emerald-600">
                  {product.category}
                </p>

                <h2 className="mt-1 line-clamp-2 font-black text-slate-900">
                  {product.name}
                </h2>

                <p className="mt-1 text-sm text-slate-500">{product.brand}</p>

                <div className="mt-3 flex items-center gap-2">
                  <span className="text-lg font-black text-slate-900">
                    ₹{product.discountPrice}
                  </span>

                  <span className="text-sm text-slate-400 line-through">
                    ₹{product.price}
                  </span>
                </div>

                {product.prescriptionRequired && (
                  <p className="mt-3 rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-700">
                    Prescription Required
                  </p>
                )}

                <span className="mt-4 block w-full rounded-full bg-emerald-600 py-2.5 text-center font-bold text-white">
                  View Product
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
