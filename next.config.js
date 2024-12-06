/** @type {import('next').NextConfig} */
const nextConfig = {
  // ... other config options
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        redux: require.resolve('redux'),
      };
    }
    return config;
  },
};

module.exports = nextConfig; 