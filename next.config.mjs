/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // Кнопка называется KZ, поэтому такой адрес могут набрать руками.
      { source: "/kz", destination: "/kk", permanent: false },
      { source: "/kz/consult", destination: "/kk/consult", permanent: false },
      // Страница конкурса приостановлена 31.12.2026. Чтобы вернуть её, удалите эти три строки
      // и верните promoPath в lib/offer.ts, components/VisitorHelp.tsx и app/sitemap.ts. Метки рекламы Next.js переносит сам.
      { source: "/promo", destination: "/consult", permanent: false },
      { source: "/kk/promo", destination: "/kk/consult", permanent: false },
      { source: "/kz/promo", destination: "/kk/consult", permanent: false },
      { source: "/demo", destination: "/feed", permanent: true },
      { source: "/demo/:path*", destination: "/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
