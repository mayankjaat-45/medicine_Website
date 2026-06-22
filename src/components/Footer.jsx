import Link from "next/link";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "Cart", href: "/cart" },
  { name: "Checkout", href: "/checkout" },
];

const adminLinks = [
  { name: "Admin Dashboard", href: "/admin" },
  { name: "Manage Products", href: "/admin/products" },
  { name: "Upload Sheet", href: "/admin/upload-products" },
  { name: "Orders", href: "/admin/orders" },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 px-6 py-12 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500 text-xl font-black text-white">
                V
              </div>

              <div>
                <p className="text-lg font-black leading-none">VetMeds</p>
                <p className="mt-1 text-xs font-bold text-emerald-400">
                  Veterinary Store Demo
                </p>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
              Frontend demo for veterinary medicine e-commerce website with
              product listing, cart, checkout, admin panel, sheet upload and
              order management flow.
            </p>
          </div>

          <div>
            <h3 className="font-black">Quick Links</h3>

            <div className="mt-4 flex flex-col gap-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-bold text-slate-400 hover:text-emerald-400"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-black">Admin Demo</h3>

            <div className="mt-4 flex flex-col gap-3">
              {adminLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-bold text-slate-400 hover:text-emerald-400"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-black">Contact Demo</h3>

            <div className="mt-4 space-y-3 text-sm text-slate-400">
              <p>
                <span className="font-bold text-white">Phone:</span> +91 99999
                99999
              </p>

              <p>
                <span className="font-bold text-white">Email:</span>{" "}
                info@vetmeds-demo.com
              </p>

              <p>
                <span className="font-bold text-white">Location:</span> India
              </p>

              <a
                href="https://wa.me/919999999999?text=I am interested in veterinary medicine products"
                target="_blank"
                className="inline-block rounded-full bg-emerald-500 px-5 py-2.5 font-black text-white"
              >
                WhatsApp Enquiry
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-slate-800 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 VetMeds Demo. All rights reserved.</p>

          <p>
            Design and Developed by{" "}
            <span className="font-black text-emerald-400">
              Maytech_Solution
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
