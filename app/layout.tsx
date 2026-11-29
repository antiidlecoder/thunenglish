import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Englischkurse in Thun bei Dr. Berger | Kostenlose Probestunde",
  description:
    "English Language Academy by Dr. Berger, PhD: Englischkurse in Thun und online – Konversationsclub, Allgemeines Englisch und Akademisches Englisch für alle Niveaus. Die erste Lektion ist gratis.",
};

export const viewport: Viewport = {
  themeColor: "#fbf9f3",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de-CH" className="antialiased">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
