import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import "./globals.css";

const canonicalBase = process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined;
const themeInitializer = `(()=>{try{const t=localStorage.getItem('s4-theme');const v=t==='light'||t==='dark'?t:t==='system'?(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'):'dark';document.documentElement.dataset.theme=v;document.documentElement.dataset.themeChoice=t||'dark'}catch{document.documentElement.dataset.theme='dark'}})()`;

export const metadata: Metadata = {
  metadataBase: canonicalBase,
  title: { default: "Sociedad 4.0 — El futuro ya está aquí", template: "%s | Sociedad 4.0" },
  description: "Revista de Historia Universal 101 del ITLA sobre revolución tecnológica, inteligencia artificial y desigualdad social. Edición diciembre 2026.",
  applicationName: "Sociedad 4.0",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  openGraph: { type: "website", locale: "es_DO", siteName: "Sociedad 4.0", title: "Sociedad 4.0", description: "El futuro ya está aquí. ¿Estamos preparados?", ...(canonicalBase ? { images: ["/images/branding/og-image.png"] } : {}) },
  icons: { icon: "/images/branding/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="es-DO" data-theme="dark" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeInitializer }} /></head><body><a className="skip-link" href="#main">Saltar al contenido</a><SiteHeader /><div className="editorial-ticker" aria-label="Tema de la edición"><span>HISTORIA</span><b>×</b><span>TECNOLOGÍA</span><b>×</b><span>SOCIEDAD</span><b>×</b><span>ECONOMÍA</span><b>×</b><span className="editorial-ticker__edition">PRIMERA EDICIÓN · DICIEMBRE 2026</span></div>{children}<SiteFooter /></body></html>;
}
