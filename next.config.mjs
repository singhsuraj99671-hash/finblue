/** @type {import('next').NextConfig} */
const nextConfig = {
  // Cloudflare Pages / static hosting: full static export, no server runtime.
  output: 'export',
  trailingSlash: true,
  images: {
    // next/image optimization API needs a server; static export has none.
    // We pre-size and lazy-load images manually instead (see components).
    unoptimized: true,
  },
  reactStrictMode: true,
  experimental: {
    typedRoutes: true,
  },
};

export default nextConfig;
