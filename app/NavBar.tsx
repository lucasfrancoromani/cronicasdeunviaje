"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavBar() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Inicio" },
    { href: "/destinos", label: "Destinos" },
    { href: "/episodios", label: "Episodios" },
    { href: "/guias", label: "Guías" },
    { href: "/nosotros", label: "Sobre nosotros" },
  ];

  return (
    <nav className="hidden md:flex items-center gap-4">
      {links.map((link) => {
        const isActive = pathname === link.href;

        return (
          <Link
            key={link.href}
            href={link.href}
            className={`px-3 py-1.5 rounded-full text-[11px] md:text-xs transition-colors ${
              isActive
                ? "bg-sky-600 text-white shadow-soft-lg border border-sky-700"
                : "text-slate-600 hover:text-sky-700"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
