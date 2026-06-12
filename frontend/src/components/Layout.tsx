import Link from "next/link";
import { ReactNode } from "react";

const navItems = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Blog", "/blog"],
  ["Dashboard", "/dashboard"],
  ["Booking", "/booking"],
  ["Contact", "/contact"],
  ["Profile", "/profile"],
];

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-white text-black">
      <header className="sticky top-0 z-50 border-b border-cyan-100 bg-white/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
          <Link href="/" className="text-lg font-bold text-cyan-600">Food For Body</Link>
          <div className="flex flex-wrap gap-3 text-sm">
            {navItems.map(([label, href]) => (
              <Link key={href} href={href} className="rounded-md px-2 py-1 text-black hover:bg-cyan-50 hover:text-cyan-700">
                {label}
              </Link>
            ))}
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-10">{children}</main>
    </div>
  );
}
