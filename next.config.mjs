/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack(config) {
    // Treat every .svg import as a React component (matches the old
    // Vite `?react` imports used throughout the Components/ folder).
    const fileLoaderRule = config.module.rules.find((rule) =>
      rule.test?.test?.('.svg')
    );

    config.module.rules.push({
      test: /\.svg$/i,
      issuer: fileLoaderRule.issuer,
      use: ['@svgr/webpack'],
    });
    fileLoaderRule.exclude = /\.svg$/i;

    return config;
  },
};

export default nextConfig;
