/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  trailingSlash: true,
  basePath: process.env.NODE_ENV === 'production' ? '/practise' : '',
  assetPrefix: process.env.NODE_ENV === 'production' ? '/practise/' : '',
};

export default nextConfig;
