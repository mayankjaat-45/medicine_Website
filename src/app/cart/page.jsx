import Link from "next/link";
import { products } from "@/data/products";

export default function CartPage() {
  const cartItems = products.slice(0, 2);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + Number(item.discountPrice || 0),
    0,
  );

  const deliveryCharge = 50;
  const total = subtotal + deliveryCharge;

  return (
    <main className="min-h-screen bg-[#F8FAFC] px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/products"
          className="mb-6 inline-block font-bold text-emerald-700"
        >
          ← Continue Shopping
        </Link>

        <h1 className="text-4xl font-black text-slate-900">My Cart</h1>
        <p className="mt-2 text-slate-600">
          Demo cart with sample veterinary products.
        </p>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div
                key={item._id}
                className="flex flex-col gap-4 rounded-3xl bg-white p-4 shadow-sm sm:flex-row"
              >
                <img
                  src={item.image?.url}
                  alt={item.name}
                  className="h-32 w-full rounded-2xl object-cover sm:w-32"
                />

                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase text-emerald-600">
                      {item.category}
                    </p>

                    <h2 className="mt-1 text-xl font-black text-slate-900">
                      {item.name}
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      Brand: {item.brand}
                    </p>

                    {item.prescriptionRequired && (
                      <p className="mt-2 inline-block rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-700">
                        Prescription Required
                      </p>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <p className="text-lg font-black text-slate-900">
                      ₹{item.discountPrice}
                    </p>

                    <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700">
                      Qty: 1
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="h-fit rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-black text-slate-900">
              Order Summary
            </h2>

            <div className="mt-5 space-y-4 text-sm text-slate-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-slate-900">₹{subtotal}</span>
              </div>

              <div className="flex justify-between">
                <span>Delivery Charge</span>
                <span className="font-bold text-slate-900">
                  ₹{deliveryCharge}
                </span>
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between text-lg font-black text-slate-900">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>
              </div>
            </div>

            <Link
              href="/checkout"
              className="mt-6 block rounded-full bg-emerald-600 py-3 text-center font-bold text-white"
            >
              Proceed to Checkout
            </Link>

            <a
              href="https://wa.me/919999999999?text=I want to place an order for veterinary products"
              target="_blank"
              className="mt-3 block rounded-full border border-emerald-600 py-3 text-center font-bold text-emerald-700"
            >
              Order on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
