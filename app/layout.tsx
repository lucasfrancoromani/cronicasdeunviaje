// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import { Inter, Poppins } from "next/font/google";
import Link from "next/link";
import NavBar from "./NavBar";
import Image from "next/image";

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const headingFont = Poppins({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "Crónicas de un Viaje",
  description:
    "Crónicas de un Viaje: el proyecto de viajes de Lucas y Laura. Vlogs, historias reales y guías para animarte a moverte por el mundo.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const year = new Date().getFullYear();

  return (
    <html lang="es">
      <body
        className={`${bodyFont.variable} ${headingFont.variable} font-sans antialiased`}
      >
        <div className="min-h-screen flex flex-col bg-gradient-to-b from-sky-50 via-white to-amber-50/40">
          {/* NAV */}
          <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/80 backdrop-blur">
            <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 md:py-4">
              {/* LOGO + MARCA */}
              <Link href="/" className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-2xl bg-gradient-to-tr from-brand.sky to-brand.sun flex items-center justify-center shadow-soft-lg overflow-hidden">
                  <Image
                    src="/cronicas-logo.png"
                    alt="Crónicas de un Viaje"
                    width={48}
                    height={48}
                    className="h-8 w-auto object-contain"
                    priority
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm md:text-base font-heading font-semibold leading-tight text-slate-900">
                    Crónicas de un Viaje
                  </span>
                  <span className="text-[11px] text-slate-500 leading-none">
                    Vlogs, historias y guías de viaje
                  </span>
                </div>
              </Link>

              {/* NAVBAR CLIENT COMPONENT */}
              <NavBar />

              {/* BADGE “AHORA” */}
              <div className="hidden md:flex flex-col items-end text-[11px]">
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-emerald-800 border border-emerald-100">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Ahora: Italia
                </span>
                <span className="mt-1 text-slate-500">
                  {year} · Nuevos episodios en camino
                </span>
              </div>
            </div>
          </header>

          {/* CONTENIDO */}
          <main className="flex-1">
            <div className="mx-auto w-full max-w-6xl px-4 py-7 md:py-10 lg:py-12">
              {children}
            </div>
          </main>

          {/* FOOTER */}
          <footer className="border-t border-slate-200/70 bg-white/70">
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-4 md:flex-row md:items-center md:justify-between">
              <p className="text-[11px] md:text-xs text-slate-500">
                © {year} Crónicas de un Viaje · Lucas &amp; Laura
              </p>
              <div className="flex flex-wrap gap-2 text-[11px] md:text-xs text-slate-500">
                <span className="rounded-full border border-slate-200 px-3 py-1">
                  Instagram
                </span>
                <span className="rounded-full border border-slate-200 px-3 py-1">
                  YouTube
                </span>
                <span className="rounded-full border border-slate-200 px-3 py-1">
                  TikTok
                </span>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
