import type { Metadata, Viewport } from "next";
import { Archivo, Martian_Mono } from "next/font/google";
import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { RouteScroll } from "@/components/layout/RouteScroll";
import { JsonLd } from "@/components/seo/JsonLd";
import { rootMetadata } from "@/lib/metadata";
import { siteGraph } from "@/lib/schema";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const martianMono = Martian_Mono({
  variable: "--font-martian",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const metadata: Metadata = rootMetadata;

export const viewport: Viewport = {
  themeColor: "#cdd1ce",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-ES"
      data-scroll-behavior="smooth"
      className={`${archivo.variable} ${martianMono.variable} h-full scroll-pt-28 antialiased`}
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
