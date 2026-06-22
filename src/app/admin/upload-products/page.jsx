"use client";

import Link from "next/link";
import { useState } from "react";
import { uploadProductsSheet } from "@/lib/productApi";

export default function UploadProductsPage() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleUpload = async () => {
    try {
      if (!file) {
        alert("Please select Excel or CSV file");
        return;
      }

      setLoading(true);
      setResult(null);

      const res = await uploadProductsSheet(file);
      setResult(res);
    } catch (error) {
      alert(error.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/admin"
          className="mb-6 inline-block font-bold text-emerald-400"
        >
          ← Back to Dashboard
        </Link>

        <h1 className="text-4xl font-black">Upload Products by Sheet</h1>

        <p className="mt-2 text-slate-400">
          Admin can upload Excel or CSV file to add products in bulk.
        </p>

        <div className="mt-8 rounded-3xl border border-dashed border-slate-600 bg-slate-900 p-8 text-center md:p-10">
          <p className="text-2xl font-black">Upload Product Sheet</p>

          <p className="mt-2 text-slate-400">Supported format: .xlsx, .csv</p>

          <input
            type="file"
            accept=".xlsx,.csv"
            onChange={(e) => setFile(e.target.files?.[0])}
            className="mt-6 w-full rounded-2xl bg-slate-800 p-4 text-sm text-slate-300"
          />

          {file && (
            <p className="mt-3 text-sm font-bold text-emerald-400">
              Selected: {file.name}
            </p>
          )}

          <button
            type="button"
            onClick={handleUpload}
            disabled={loading}
            className="mt-6 rounded-full bg-emerald-500 px-8 py-3 font-bold text-white disabled:opacity-60"
          >
            {loading ? "Uploading..." : "Upload Products Demo"}
          </button>
        </div>

        {result && (
          <div className="mt-6 rounded-3xl bg-emerald-500/10 p-5 text-emerald-300">
            <p className="font-black">{result.message}</p>

            {result.data && (
              <p className="mt-2 text-sm">
                Created: {result.data.created} | Updated: {result.data.updated}{" "}
                | Failed: {result.data.failed}
              </p>
            )}
          </div>
        )}

        <div className="mt-8 rounded-3xl bg-slate-900 p-6">
          <h2 className="text-xl font-black">Required Sheet Columns</h2>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="text-slate-300">
                <tr>
                  <th className="p-3">Column</th>
                  <th className="p-3">Example</th>
                  <th className="p-3">Required</th>
                </tr>
              </thead>

              <tbody className="text-slate-400">
                <tr className="border-t border-slate-800">
                  <td className="p-3">name</td>
                  <td className="p-3">Pet Calcium Supplement</td>
                  <td className="p-3">Yes</td>
                </tr>

                <tr className="border-t border-slate-800">
                  <td className="p-3">category</td>
                  <td className="p-3">Supplements</td>
                  <td className="p-3">Yes</td>
                </tr>

                <tr className="border-t border-slate-800">
                  <td className="p-3">brand</td>
                  <td className="p-3">VetCare</td>
                  <td className="p-3">No</td>
                </tr>

                <tr className="border-t border-slate-800">
                  <td className="p-3">price</td>
                  <td className="p-3">450</td>
                  <td className="p-3">Yes</td>
                </tr>

                <tr className="border-t border-slate-800">
                  <td className="p-3">discountPrice</td>
                  <td className="p-3">399</td>
                  <td className="p-3">No</td>
                </tr>

                <tr className="border-t border-slate-800">
                  <td className="p-3">stock</td>
                  <td className="p-3">20</td>
                  <td className="p-3">Yes</td>
                </tr>

                <tr className="border-t border-slate-800">
                  <td className="p-3">prescriptionRequired</td>
                  <td className="p-3">Yes / No</td>
                  <td className="p-3">No</td>
                </tr>

                <tr className="border-t border-slate-800">
                  <td className="p-3">imageUrl</td>
                  <td className="p-3">https://image-link.com/product.jpg</td>
                  <td className="p-3">No</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 rounded-3xl bg-slate-900 p-6">
          <h2 className="text-xl font-black">Sample Sheet Format</h2>

          <pre className="mt-4 overflow-x-auto rounded-2xl bg-slate-950 p-4 text-xs text-slate-300">
            {`name,category,brand,price,discountPrice,stock,prescriptionRequired,imageUrl
Pet Calcium Supplement,Supplements,VetCare,450,399,20,No,https://image-link.com/img.jpg
Deworming Tablet,Dog Medicine,PetLife,280,240,35,Yes,https://image-link.com/img.jpg`}
          </pre>
        </div>
      </div>
    </main>
  );
}
