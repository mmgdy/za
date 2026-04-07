/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async headers() {
    return [{
      source: '/(.*)',
      headers: [{
        key: 'Content-Security-Policy',
        value: [
          "default-src 'self'",
          "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://pgw.paysky.io",
          "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
          "font-src 'self' https://fonts.gstatic.com",
          "connect-src 'self' https://api.anthropic.com https://api.groq.com https://generativelanguage.googleapis.com https://pgw.paysky.io",
          "frame-src https://pgw.paysky.io",
          "img-src 'self' data: https:",
        ].join('; ')
      }]
    }]
  }
}
export default nextConfig
