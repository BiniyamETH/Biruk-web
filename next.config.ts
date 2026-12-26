import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // GitHub Pages only serves static files, so the whole site is exported to `out/`.
  output: 'export',
  // Keeps the original URLs: /about/ -> out/about/index.html
  trailingSlash: true,
};

export default nextConfig;
