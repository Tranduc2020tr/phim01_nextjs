/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: '5gb',
    },
  },
  // Tăng giới hạn kích thước body cho API routes
  api: {
    bodyParser: {
      sizeLimit: '5gb',
    },
  },
};

export default nextConfig;
