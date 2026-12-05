/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  typescript: { ignoreBuildErrors: false },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
    ],
  },
  async rewrites() {
    return [
      { source: '/api/collections/:path*', destination: 'http://localhost:8000/api/collections/:path*' },
      {
        source: '/api/auth/register',
        destination: 'http://localhost:8000/api/auth/register',
      },
      {
        source: '/api/auth/login',
        destination: 'http://localhost:8000/api/auth/login',
      },
      {
        source: '/api/auth/shared/wishlist/:path*',
        destination: 'http://localhost:8000/api/auth/shared/wishlist/:path*',
      },
      { source: '/api/auth/refresh', destination: 'http://localhost:8000/api/auth/refresh' },
      { source: '/api/auth/session', destination: 'http://localhost:8000/api/auth/session' },
      { source: '/api/auth/logout', destination: 'http://localhost:8000/api/auth/logout' },
      {
        source: '/api/users/current/stats',
        destination: 'http://localhost:8000/api/users/current/stats',
      },
      {
        source: '/api/users/current',
        destination: 'http://localhost:8000/api/users/current',
      },
      {
        source: '/api/wish',
        destination: 'http://localhost:8000/api/wish',
      },
      {
        source: '/api/wish/recent',
        destination: 'http://localhost:8000/api/wish/recent',
      },
      {
        source: '/api/wish/ideas',
        destination: 'http://localhost:8000/api/wish/ideas',
      },
      {
        source: '/api/wish/:id/copy',
        destination: 'http://localhost:8000/api/wish/:id/copy',
      },
      {
        source: '/api/wish/:id',
        destination: 'http://localhost:8000/api/wish/:id',
      },
      {
        source: '/api/wish/create',
        destination: 'http://localhost:8000/api/wish/create',
      },
      {
        source: '/api/analytics',
        destination: 'http://localhost:8000/api/analytics',
      },
    ];
  },
};

module.exports = async () => {
  const { default: createNextIntlPlugin } = await import('next-intl/plugin');

  return createNextIntlPlugin()(nextConfig);
};
