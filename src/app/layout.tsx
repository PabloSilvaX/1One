import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Background3D from "@/components/three/Background3D";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CookieBanner from "@/components/layout/CookieBanner";
import { LOGO_ICON } from "@/components/ui/Logo";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const space = Space_Grotesk({ variable: "--font-space", subsets: ["latin"] });

// Endereço público usado nos links de prévia (WhatsApp, Instagram...). Com domínio
// próprio, defina NEXT_PUBLIC_SITE_URL; na Vercel o domínio de produção já vem pronto.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const description =
  "Padrão premium, do lote ao seu endereço. Alta pureza, laudo por lote e procedência rastreável — monte o pedido e finalize pelo WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "1ONE Premium — Loja oficial",
    template: "%s | 1ONE Premium",
  },
  description,
  icons: { icon: LOGO_ICON },
  // a imagem vem de src/app/opengraph-image.jpg (gerada por npm run gerar:previa)
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "1ONE Premium",
    title: "1ONE Premium — Loja oficial",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "1ONE Premium — Loja oficial",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0d0d0d",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} ${space.variable} min-h-dvh antialiased`}>
        <Background3D />
        <Header />
        <main className="relative overflow-x-clip">{children}</main>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
