import type { Metadata, Viewport } from "next";
import "@fontsource-variable/unbounded/wght.css";
import "@fontsource-variable/jetbrains-mono/wght.css";
import "@fontsource-variable/inter/wght.css";
import PwaRegister from "@/components/PwaRegister";
import VisitorHelp from "@/components/VisitorHelp";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SAPNUM: каталог товаров и услуг от компаний",
    template: "%s — SAPNUM",
  },
  description:
    "Компании показывают товары и услуги, заказчики находят их через поиск и звонят напрямую. Год размещения и академии за 15 000 ₸.",
  keywords: [
    "каталог компаний",
    "товары и услуги для бизнеса",
    "разместить компанию",
    "Казахстан",
  ],
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: siteUrl,
    siteName: "SAPNUM",
    title: "SAPNUM: каталог товаров и услуг от компаний",
    description:
      "Компании показывают товары и услуги, заказчики находят их через поиск и звонят напрямую.",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SAPNUM: каталог товаров и услуг от компаний",
    description: "Компании показывают товары и услуги, заказчики звонят им напрямую.",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "SAPNUM",
  },
  icons: {
    icon: [
      { url: "/favicon.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#171717",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "SAPNUM",
    url: siteUrl,
    description:
      "Каталог товаров и услуг от компаний.",
  };

  return (
    <html lang="ru">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('theme');if(t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches){document.documentElement.classList.add('dark')}}catch(e){}`,
          }}
        />
      </head>
      <body className="font-body antialiased">
        <VisitorHelp />
        {children}
        <PwaRegister />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
