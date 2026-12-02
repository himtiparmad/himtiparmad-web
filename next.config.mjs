/** @type {import('next').NextConfig} */
const isDev = process.env.NODE_ENV === "development";

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  onDemandEntries: {
    // Keep dev server memory low: dispose inactive pages after 60s
    maxInactiveAge: 60 * 1000,
    pagesBufferLength: 2,
  },
  images: {
    unoptimized: true,
    qualities: [75, 90, 95],
  },
  experimental: {
    optimizePackageImports: [
      "@iconify/react",
      "lucide-react",
      "framer-motion",
      "react-icons",
    ],
  },
};

export default nextConfig;
