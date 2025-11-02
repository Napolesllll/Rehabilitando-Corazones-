/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['localhost', 'uploadthing.com'],
  },
  experimental: {
    serverActions: true,
  },
}

module.exports = nextConfig