/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Compile the shared workspace packages from source (no pre-build step needed).
  transpilePackages: ["@crave-radar/types"],
  typedRoutes: true,
  webpack: (config) => {
    // The shared packages use NodeNext-style `.js` import specifiers that point
    // at `.ts` sources. Teach webpack to resolve them so web + api can share one
    // import style.
    config.resolve.extensionAlias = {
      ".js": [".ts", ".tsx", ".js"],
      ".jsx": [".tsx", ".jsx"],
    };
    return config;
  },
};

export default nextConfig;
