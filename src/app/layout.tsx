import type { Metadata, Viewport } from "next";
import { Fragment_Mono, Mona_Sans } from "next/font/google";
import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { RouteScroll } from "@/components/layout/RouteScroll";
import { JsonLd } from "@/components/seo/JsonLd";
import { rootMetadata } from "@/lib/metadata";
import { siteGraph } from "@/lib/schema";
import "./globals.css";

const mona = Mona_Sans({
  variable: "--font-mona",
  subsets: ["latin"],
  axes: ["wdth"],
});

const fragment = Fragment_Mono({
  variable: "--font-fragment",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = rootMetadata;

export const viewport: Viewport = {
  themeColor: "#f4f5f8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-ES"
      data-scroll-behavior="smooth"
      className={`${mona.variable} ${fragment.variable} h-full scroll-pt-28 antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background font-sans text-foreground">
        <noscript>
          <style>
            {
              ".dossier-motion{opacity:1!important;transform:none!important;clip-path:none!important}.dossier-motion-fx{visibility:hidden!important}"
            }
          </style>
        </noscript>
        <Suspense fallback={null}>
          <RouteScroll />
        </Suspense>
        <JsonLd data={siteGraph()} />
        <Navbar />
        <main id="contenido" className="flex flex-1 flex-col">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
