/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // We can add configurations like rewrites or image domains if needed
  images: {
    unoptimized: true
  }
};

module.exports = nextConfig;
