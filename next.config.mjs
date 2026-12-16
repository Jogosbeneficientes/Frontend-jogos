/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // Mantém a URL antiga do protótipo estático funcionando.
    return [{ source: '/campanha.html', destination: '/', permanent: false }];
  },
};

export default nextConfig;
