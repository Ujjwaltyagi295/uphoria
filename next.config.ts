/** @type {import('next').NextConfig} */
const nextConfig = {
    productionBrowserSourceMaps: false,

  images: {
    domains: ['images.pexels.com'],
    formats: ['image/avif', 'image/webp'],
  },
};

module.exports = nextConfig
