import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Background3D from "@/components/three/Background3D";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const space = Space_Grotesk({ variable: "--font-space", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "1ONE Premium — Loja oficial",
    template: "%s | 1ONE Premium",
  },
  description: "[DESCRIÇÃO SEO – definir com o cliente] Loja oficial 1ONE Premium.",
  icons: { icon: "/logo-1one.png" },
};

export const viewport: Viewport = {
  themeColor: "#05070D",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} ${space.variable} min-h-dvh antialiased`}>
        <Background3D />
        <Header />
        <main className="relative overflow-x-clip">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
