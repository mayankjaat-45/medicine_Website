"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { getProductBySlug } from "@/lib/productApi";

export default function ProductDetailPage() {
  const params = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProduct = async () => {
    try {
      setLoading(true);

      const res = await getProductBySlug(params.slug);
      setProduct(res?.data || null);
    } catch (error) {
      console.log("Product detail error:", error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (params?.slug) {
      fetchProduct();
    }
  }, [params?.slug]);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#F8FAFC] px-6 py-10">
        <div className="mx-auto max-w-6xl">
          <p className="font-bold text-slate-500">Loading product...</p>
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="min-h-screen bg-[#F8FAFC] px-6 py-10">
        <div className="mx-auto max-w-6xl rounded-3xl bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-black text-slate-900">
            Product not found
          </h1>

          <Link
            href="/products"
            className="mt-5 inline-block rounded-full bg-emerald-600 px-6 py-3 font-bold text-white"
          >
            Back to Products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8FAFC] px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/products"
          className="mb-6 inline-block font-bold text-emerald-700"
        >
          ← Back to Products
        </Link>

        <div className="grid gap-10 rounded-3xl bg-white p-5 shadow-sm md:grid-cols-2 md:p-8">
          <div>
            <img
              src={product.image?.url}
              alt={product.name}
              className="h-[320px] w-full rounded-3xl object-cover md:h-[480px]"
            />
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-emerald-600">
              {product.category}
            </p>

            <h1 className="mt-2 text-4xl font-black leading-tight text-slate-900">
              {product.name}
            </h1>

            <p className="mt-2 text-slate-500">Brand: {product.brand}</p>

            <div className="mt-5 flex items-center gap-3">
              <span className="text-3xl font-black text-slate-900">
                ₹{product.discountPrice}
              </span>

              <span className="text-lg text-slate-400 line-through">
                ₹{product.price}
              </span>
            </div>

            <p className="mt-5 text-base leading-7 text-slate-600">
              {product.description}
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm font-bold text-slate-500">Stock</p>
                <p className="mt-1 text-lg font-black text-slate-900">
                  {product.stock} Available
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm font-bold text-slate-500">Prescription</p>
                <p className="mt-1 text-lg font-black text-slate-900">
                  {product.prescriptionRequired ? "Required" : "Not Required"}
                </p>
              </div>
            </div>

            {product.prescriptionRequired && (
              <div className="mt-6 rounded-2xl border border-orange-200 bg-orange-50 p-4 text-orange-800">
                <p className="font-black">Prescription Required</p>
                <p className="mt-1 text-sm">
                  This product requires prescription confirmation before order
                  processing.
                </p>
              </div>
            )}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/cart"
                className="rounded-full bg-emerald-600 px-8 py-3 text-center font-bold text-white"
              >
                Add to Cart
              </Link>

              <Link
                href="/checkout"
                className="rounded-full bg-slate-900 px-8 py-3 text-center font-bold text-white"
              >
                Buy Now
              </Link>

              <a
                href={`https://wa.me/919999999999?text=I am interested in ${product.name}`}
                target="_blank"
                className="rounded-full border border-emerald-600 px-8 py-3 text-center font-bold text-emerald-700"
              >
                WhatsApp Enquiry
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
