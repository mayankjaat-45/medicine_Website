"use client";

import { useState } from "react";
import Link from "next/link";
import { createOrder } from "@/lib/orderApi";

export default function CheckoutPage() {
  const [form, setForm] = useState({
    customerName: "",
    phone: "",
    email: "",
    city: "",
    address: "",
    paymentMethod: "Cash on Delivery",
  });

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async () => {
    try {
      if (!form.customerName || !form.phone || !form.address) {
        alert("Name, phone and address are required");
        return;
      }

      setLoading(true);
      setSuccessMsg("");

      const payload = {
        ...form,
        items: [
          {
            product: "1",
            name: "Pet Calcium Supplement",
            quantity: 1,
            price: 399,
          },
        ],
        totalAmount: 399,
      };

      const res = await createOrder(payload);

      setSuccessMsg(`Order placed successfully. Order No: ${res.data.orderNo}`);
    } catch (error) {
      alert(error.message || "Order failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/cart"
          className="mb-6 inline-block font-bold text-emerald-700"
        >
          ← Back to Cart
        </Link>

        <div className="rounded-3xl bg-white p-6 shadow-sm md:p-8">
          <h1 className="text-4xl font-black text-slate-900">Checkout</h1>

          <p className="mt-2 text-slate-600">
            Customer details and delivery information.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <input
              name="customerName"
              value={form.customerName}
              onChange={handleChange}
              className="rounded-2xl border p-4 outline-none focus:border-emerald-600"
              placeholder="Full Name *"
            />

            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="rounded-2xl border p-4 outline-none focus:border-emerald-600"
              placeholder="Phone Number *"
            />

            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              className="rounded-2xl border p-4 outline-none focus:border-emerald-600"
              placeholder="Email Address"
            />

            <input
              name="city"
              value={form.city}
              onChange={handleChange}
              className="rounded-2xl border p-4 outline-none focus:border-emerald-600"
              placeholder="City"
            />

            <textarea
              name="address"
              value={form.address}
              onChange={handleChange}
              className="rounded-2xl border p-4 outline-none focus:border-emerald-600 md:col-span-2"
              rows="4"
              placeholder="Full Delivery Address *"
            />

            <select
              name="paymentMethod"
              value={form.paymentMethod}
              onChange={handleChange}
              className="rounded-2xl border p-4 outline-none focus:border-emerald-600 md:col-span-2"
            >
              <option>Cash on Delivery</option>
              <option>UPI Payment</option>
              <option>Online Payment - Coming Soon</option>
            </select>

            <div className="rounded-2xl border border-orange-200 bg-orange-50 p-4 md:col-span-2">
              <p className="font-bold text-orange-800">
                Prescription Upload Option
              </p>
              <p className="mt-1 text-sm text-orange-700">
                For prescription products, customer can upload prescription.
              </p>
              <input type="file" className="mt-3 text-sm" />
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading}
              className="rounded-full bg-emerald-600 py-3 font-bold text-white disabled:opacity-60 md:col-span-2"
            >
              {loading ? "Placing Order..." : "Place Order Demo"}
            </button>

            {successMsg && (
              <div className="rounded-2xl bg-emerald-50 p-4 font-bold text-emerald-700 md:col-span-2">
                {successMsg}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
