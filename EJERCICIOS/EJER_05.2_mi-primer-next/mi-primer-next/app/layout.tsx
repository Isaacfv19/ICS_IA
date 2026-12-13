import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Guía del centro",
  description: "Aulas, talleres y laboratorios del centro",
};

const ENLACE =
  "underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className="flex min-h-screen flex-col bg-zinc-50 text-zinc-900">
        {/* Enlace de salto: oculto hasta que recibe foco con Tab */}
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:bg-white focus:px-3 focus:py-2 focus:text-zinc-900"
        >
          Saltar al contenido
        </a>
        <header className="bg-zinc-900 text-white">
          <nav
            aria-label="Principal"
            className="mx-auto flex max-w-3xl gap-6 px-6 py-4"
          >
            <Link href="/" className={ENLACE}>Inicio</Link>
            <Link href="/aulas" className={ENLACE}>Aulas</Link>
            <Link href="/sobre" className={ENLACE}>Sobre</Link>
          </nav>
        </header>
        <main id="contenido" className="mx-auto w-full max-w-3xl flex-1 px-6 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
