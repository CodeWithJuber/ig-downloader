/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export', // enable static export
  images: { unoptimized: true },
};

export default nextConfig;
