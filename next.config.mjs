const staticCache = "public, max-age=2592000, stale-while-revalidate=604800";

const nextConfig = {
  compress: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2592000,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "**",
        pathname: "/**",
      },
    ],
  },
  async headers() {
    return [
      ...["/work/:path*", "/products/:path*", "/partners/:path*", "/icons/:path*", "/brand/:path*", "/bg-image/:path*", "/globe-bg.webp", "/og-default.png"].map(
        (source) => ({
          source,
          headers: [{ key: "Cache-Control", value: staticCache }],
        }),
      ),
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [];
  },
};

export default nextConfig;