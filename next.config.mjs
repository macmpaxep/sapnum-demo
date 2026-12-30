/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // Кнопка называется KZ, поэтому такой адрес могут набрать руками.
      { source: "/kz", destination: "/kk", permanent: false },
      { source: "/kz/promo", destination: "/kk/promo", permanent: false },
      { source: "/demo", destination: "/feed", permanent: true },
      { source: "/demo/:path*", destination: "/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
