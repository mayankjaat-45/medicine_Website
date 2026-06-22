"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getAdminProducts } from "@/lib/productApi";

export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const res = await getAdminProducts();
      setProducts(Array.isArray(res?.data) ? res.data : []);
    } catch (error) {
      console.log("Admin products error:", error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/admin"
          className="mb-6 inline-block font-bold text-emerald-400"
        >
          ← Back to Dashboard
        </Link>

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-4xl font-black">Products</h1>

            <p className="mt-2 text-slate-400">
              Add, edit and manage products.
            </p>
          </div>

          <Link
            href="/admin/upload-products"
            className="rounded-full bg-emerald-500 px-5 py-2 text-center font-bold"
          >
            Upload Sheet
          </Link>
        </div>

        <div className="overflow-x-auto rounded-3xl bg-slate-900">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-slate-800 text-slate-300">
              <tr>
                <th className="p-4">Product</th>
                <th className="p-4">Category</th>
                <th className="p-4">Brand</th>
                <th className="p-4">Price</th>
                <th className="p-4">Stock</th>
                <th className="p-4">Prescription</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td className="p-4 text-slate-400" colSpan="8">
                    Loading products...
                  </td>
                </tr>
              ) : products.length === 0 ? (
                <tr>
                  <td className="p-4 text-slate-400" colSpan="8">
                    No products found.
                  </td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr key={product._id} className="border-t border-slate-800">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image?.url}
                          alt={product.name}
                          className="h-12 w-12 rounded-xl object-cover"
                        />

                        <div>
                          <p className="font-bold">{product.name}</p>
                          <p className="text-xs text-slate-500">
                            {product.slug}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="p-4">{product.category}</td>
                    <td className="p-4">{product.brand}</td>
                    <td className="p-4">₹{product.discountPrice}</td>
                    <td className="p-4">{product.stock}</td>

                    <td className="p-4">
                      {product.prescriptionRequired ? "Yes" : "No"}
                    </td>

                    <td className="p-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          product.isActive
                            ? "bg-emerald-500/10 text-emerald-300"
                            : "bg-red-500/10 text-red-300"
                        }`}
                      >
                        {product.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td className="p-4">
                      <button
                        type="button"
                        className="rounded-full bg-slate-800 px-4 py-2 text-xs font-bold text-slate-300"
                      >
                        Edit Demo
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
