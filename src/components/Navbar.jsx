"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingCart, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "Cart", href: "/cart" },
  { name: "Checkout", href: "/checkout" },
  { name: "Admin Demo", href: "/admin" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-600 text-xl font-black text-white">
            V
          </div>

          <div>
            <p className="text-lg font-black leading-none text-slate-900">
              VetMeds
            </p>
            <p className="mt-1 text-xs font-bold text-emerald-700">
              Veterinary Store Demo
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                isActive(link.href)
                  ? "bg-emerald-600 text-white"
                  : "text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/cart"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-emerald-100 hover:text-emerald-700"
          >
            <ShoppingCart size={20} />
          </Link>

          <a
            href="https://wa.me/919999999999?text=I am interested in veterinary medicine products"
            target="_blank"
            className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-black text-white"
          >
            WhatsApp Order
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-900 md:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-100 bg-white px-6 py-4 md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-2xl px-4 py-3 text-sm font-bold ${
                  isActive(link.href)
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-50 text-slate-700"
                }`}
              >
                {link.name}
              </Link>
            ))}

            <a
              href="https://wa.me/919999999999?text=I am interested in veterinary medicine products"
              target="_blank"
              className="rounded-2xl bg-slate-900 px-4 py-3 text-center text-sm font-black text-white"
            >
              WhatsApp Order
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
