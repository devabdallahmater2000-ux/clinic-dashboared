import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: '5mb', // يمكنك زيادتها إلى 10mb أو أكثر حسب الحاجة
    },
    optimizePackageImports: ['@vercel/turbopack-next'],
  },
  // إعدادات الخطوط
  // إعدادات الشبكة
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
