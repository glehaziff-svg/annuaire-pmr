import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "./components/NavBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Annuaire PMR",
  description:
    "Annuaire communautaire des lieux accessibles aux personnes à mobilité réduite.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <a
          href="#contenu-principal"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-blue-700 focus:px-4 focus:py-2 focus:text-white"
        >
          Aller au contenu principal
        </a>
        <NavBar />
        <main id="contenu-principal" className="flex-1">
          {children}
        </main>
        <footer className="border-t border-black/10 py-6 text-center text-sm text-zinc-600 dark:border-white/10 dark:text-zinc-400">
          Annuaire PMR — projet communautaire, données soumises par les utilisateurs.
        </footer>
      </body>
    </html>
  );
}
