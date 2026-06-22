import Link from "next/link";

export default function AdminDashboardPage() {
  const cards = [
    {
      title: "Total Products",
      value: "124",
      desc: "Active products in store",
    },
    {
      title: "New Orders",
      value: "18",
      desc: "Orders waiting for confirmation",
    },
    {
      title: "Low Stock",
      value: "9",
      desc: "Products need stock update",
    },
    {
      title: "Prescription Orders",
      value: "6",
      desc: "Need prescription verification",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-emerald-400">
              Admin Panel
            </p>

            <h1 className="mt-2 text-4xl font-black">Dashboard</h1>

            <p className="mt-2 text-slate-400">
              Manage products, sheet uploads, orders and prescription requests.
            </p>
          </div>

          <Link
            href="/"
            className="rounded-full bg-white px-5 py-2 text-center font-bold text-slate-900"
          >
            View Website
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => (
            <div key={card.title} className="rounded-3xl bg-slate-900 p-6">
              <p className="text-sm font-bold text-slate-400">{card.title}</p>

              <h2 className="mt-3 text-4xl font-black">{card.value}</h2>

              <p className="mt-2 text-sm text-slate-500">{card.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <Link
            href="/admin/products"
            className="rounded-3xl bg-emerald-600 p-6 transition hover:-translate-y-1 hover:bg-emerald-500"
          >
            <p className="text-2xl font-black">Manage Products</p>
            <p className="mt-2 text-sm text-emerald-50">
              View, add, edit and manage product status.
            </p>
          </Link>

          <Link
            href="/admin/upload-products"
            className="rounded-3xl bg-teal-600 p-6 transition hover:-translate-y-1 hover:bg-teal-500"
          >
            <p className="text-2xl font-black">Upload Products</p>
            <p className="mt-2 text-sm text-teal-50">
              Upload products in bulk using Excel or CSV sheet.
            </p>
          </Link>

          <Link
            href="/admin/orders"
            className="rounded-3xl bg-cyan-600 p-6 transition hover:-translate-y-1 hover:bg-cyan-500"
          >
            <p className="text-2xl font-black">View Orders</p>
            <p className="mt-2 text-sm text-cyan-50">
              Check customer orders and update status.
            </p>
          </Link>
        </div>

        <div className="mt-10 rounded-3xl bg-slate-900 p-6">
          <h2 className="text-2xl font-black">Demo Note</h2>

          <p className="mt-2 text-slate-400">
            This is a frontend-only admin demo. After approval, we will connect
            admin login, database, product CRUD, sheet upload and real order
            management.
          </p>
        </div>
      </div>
    </main>
  );
}
