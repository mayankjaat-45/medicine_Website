import Link from "next/link";
import { products } from "@/data/products";

export default function HomePage() {
  const featuredProducts = products.slice(0, 4);

  const categories = [
    {
      title: "Dog Medicine",
      desc: "Tablets, supplements and care products for dogs.",
    },
    {
      title: "Cat Medicine",
      desc: "Essential healthcare and wellness products for cats.",
    },
    {
      title: "Cattle Medicine",
      desc: "Minerals, supplements and cattle care products.",
    },
    {
      title: "Pet Grooming",
      desc: "Tick, flea, coat and hygiene products.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#F8FAFC]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-600 px-6 py-20 text-white">
        <div className="absolute right-[-120px] top-[-120px] h-80 w-80 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute bottom-[-120px] left-[-120px] h-80 w-80 rounded-full bg-white/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-3 text-sm font-black uppercase tracking-[0.25em] text-emerald-100">
              Veterinary Medicine Store
            </p>

            <h1 className="text-4xl font-black leading-tight md:text-6xl">
              Trusted Vet Medicines & Pet Care Products Online
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-8 text-emerald-50">
              Buy veterinary medicines, supplements, grooming products, cattle
              care and pet wellness products from one clean online store.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/products"
                className="rounded-full bg-white px-8 py-3 text-center font-black text-emerald-700"
              >
                Shop Products
              </Link>

              <Link
                href="/admin"
                className="rounded-full border border-white/70 px-8 py-3 text-center font-black text-white"
              >
                View Admin Demo
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4">
              <div>
                <p className="text-3xl font-black">500+</p>
                <p className="text-sm text-emerald-100">Products</p>
              </div>

              <div>
                <p className="text-3xl font-black">24/7</p>
                <p className="text-sm text-emerald-100">WhatsApp Support</p>
              </div>

              <div>
                <p className="text-3xl font-black">COD</p>
                <p className="text-sm text-emerald-100">Available</p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-white/10 p-4 backdrop-blur">
            <img
              src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=900"
              alt="Veterinary products"
              className="h-[420px] w-full rounded-[1.5rem] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-5 md:grid-cols-4">
          {[
            "Prescription Product Support",
            "Bulk Product Upload by Sheet",
            "Admin Order Management",
            "WhatsApp Order Enquiry",
          ].map((item) => (
            <div key={item} className="rounded-3xl bg-white p-5 shadow-sm">
              <p className="text-lg font-black text-slate-900">{item}</p>
              <p className="mt-2 text-sm text-slate-500">
                Frontend demo ready. Backend can be connected after approval.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8">
          <h2 className="text-3xl font-black text-slate-900">
            Shop by Category
          </h2>
          <p className="mt-2 text-slate-600">
            Easy category-wise browsing for customers.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              href="/products"
              key={category.title}
              className="rounded-3xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <p className="text-xl font-black text-slate-900">
                {category.title}
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                {category.desc}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-black text-slate-900">
              Featured Products
            </h2>
            <p className="mt-2 text-slate-600">
              Sample products for client demo.
            </p>
          </div>

          <Link href="/products" className="font-black text-emerald-700">
            View All Products →
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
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

              <h3 className="mt-1 line-clamp-2 font-black text-slate-900">
                {product.name}
              </h3>

              <p className="mt-1 text-sm text-slate-500">{product.brand}</p>

              <div className="mt-3 flex items-center gap-2">
                <span className="text-lg font-black text-slate-900">
                  ₹{product.discountPrice}
                </span>
                <span className="text-sm text-slate-400 line-through">
                  ₹{product.price}
                </span>
              </div>

              <span className="mt-4 block rounded-full bg-emerald-600 py-2.5 text-center font-bold text-white">
                View Product
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Admin Demo CTA */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="rounded-[2rem] bg-slate-950 p-8 text-white md:p-10">
          <div className="grid gap-8 md:grid-cols-[1fr_340px] md:items-center">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.25em] text-emerald-400">
                Admin Panel Demo
              </p>

              <h2 className="mt-3 text-3xl font-black md:text-4xl">
                Manage Products, Orders & Sheet Upload
              </h2>

              <p className="mt-4 leading-7 text-slate-400">
                The admin can view product list, upload products through
                Excel/CSV sheet, check orders and manage prescription-based
                order flow.
              </p>
            </div>

            <Link
              href="/admin"
              className="rounded-full bg-emerald-500 px-8 py-4 text-center font-black text-white"
            >
              Open Admin Demo
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
