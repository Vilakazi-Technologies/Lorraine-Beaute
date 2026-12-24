import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  async redirects() {
    return [
      { source: "/blog", destination: "/journal", permanent: true },
      { source: "/blog/:path*", destination: "/journal/:path*", permanent: true },
      { source: "/story", destination: "/about", permanent: true },
      { source: "/tools", destination: "/devices", permanent: true },
      { source: "/fragrance", destination: "/fragrances", permanent: true },
    ];
  },
  images: {
    qualities: [75, 92],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "cdn.shopify.com" },
      { protocol: "https", hostname: "romand.co.kr" },
      { protocol: "https", hostname: "anua.kr" },
      { protocol: "https", hostname: "isntree.com" },
      { protocol: "https", hostname: "cdn-image.oliveyoung.com" },
      { protocol: "https", hostname: "global.oliveyoung.com" },
      { protocol: "https", hostname: "gdimg.gmarket.co.kr" },
      { protocol: "https", hostname: "images-kr.amoremall.com" },
      { protocol: "https", hostname: "shopby-images.cdn-nhncommerce.com" },
      { protocol: "https", hostname: "www.cosmostore.org" },
      { protocol: "https", hostname: "kyliecosmetics.com" },
      { protocol: "https", hostname: "asever.com" },
      { protocol: "https", hostname: "fimgs.net" },
      { protocol: "https", hostname: "dupearchive.com" },
      { protocol: "https", hostname: "cafe24.poxo.com" },
      { protocol: "https", hostname: "whooroyalart.cafe24.com" },
      { protocol: "https", hostname: "theordinary.com" },
      { protocol: "https", hostname: "make-on.com" },
    ],
    unoptimized: false,
  },
};

export default nextConfig;
