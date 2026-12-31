/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // GitHub Pages needs playground/index.html, not playground.html next to a playground folder.
  trailingSlash: true,
  images: {
    unoptimized: true
  },
}

module.exports = nextConfig
