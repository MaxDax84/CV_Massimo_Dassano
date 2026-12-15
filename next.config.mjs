const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https:",
  "font-src 'self' data:",
  "media-src 'self' https://strvid.nyc3.cdn.digitaloceanspaces.com",
  "frame-src https://maps.google.com https://www.google.com",
  "connect-src 'self' https://*.vercel-insights.com https://*.vercel-scripts.com",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ')

const VIAGGIO_ORIGIN = 'https://cv-viaggio-interstellare.vercel.app'

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Content-Security-Policy', value: csp },
        ],
      },
      {
        // pagina separata, fuori dai motori di ricerca (vale anche per i suoi file)
        source: '/cv-stellare/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ]
  },
  // vecchio indirizzo della pagina, già mandato in giro: porta al nuovo
  async redirects() {
    return [
      { source: '/viaggio', destination: '/cv-stellare', permanent: false },
      { source: '/viaggio/:path+', destination: '/cv-stellare/:path+', permanent: false },
    ]
  },
  // /cv-stellare è un altro progetto Vercel (cv-viaggio-interstellare, configurato con basePath '/cv-stellare').
  // Il browser vede solo massimodassano.it: la richiesta viene girata lato server, quindi la CSP resta
  // quella di 'self' e il codice 3D non entra in questo sito. Nessun link dalla homepage, non è in sitemap.
  async rewrites() {
    // due regole: con `:path*` il percorso vuoto diventa `/cv-stellare/` (con la barra) e l'altro progetto la
    // toglie con un redirect, che il browser rincorre all'infinito
    return [
      { source: '/cv-stellare', destination: `${VIAGGIO_ORIGIN}/cv-stellare` },
      { source: '/cv-stellare/:path+', destination: `${VIAGGIO_ORIGIN}/cv-stellare/:path+` },
    ]
  },
}

export default nextConfig
