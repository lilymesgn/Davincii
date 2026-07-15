/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Allows importing .glb / .gltf 3D model files as static assets from /public/models
  webpack(config) {
    config.module.rules.push({
      test: /\.(glb|gltf)$/,
      type: "asset/resource",
    });
    return config;
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
};

module.exports = nextConfig;
