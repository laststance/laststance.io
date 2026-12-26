/**
 * Builds the Content-Security-Policy for one environment.
 *
 * Every page is prerendered, so there is no request to mint a nonce for and
 * inline scripts stay allowed. The policy still limits where scripts, frames and
 * connections may go. Add a source here before an article embeds a new site.
 *
 * @param environment - `isDevelopment` adds what `next dev` needs; `isPreview`
 * adds the Vercel Toolbar, which Vercel injects into preview deployments only.
 * @returns The header value on one line.
 * @example
 * buildContentSecurityPolicy({ isDevelopment: false, isPreview: false })
 * // "default-src 'self'; script-src 'self' 'unsafe-inline'; …"
 */
function buildContentSecurityPolicy({ isDevelopment, isPreview }) {
  // https://vercel.com/docs/vercel-toolbar/managing-toolbar#using-a-content-security-policy
  const toolbar = (...sources) => (isPreview ? sources : [])
  // React uses eval() for error stacks, Vercel Analytics loads its debug script,
  // and code-inspector-plugin talks to a local server.
  const development = (...sources) => (isDevelopment ? sources : [])

  const directives = {
    'default-src': ["'self'"],
    'script-src': [
      "'self'",
      "'unsafe-inline'",
      ...development("'unsafe-eval'", 'https://va.vercel-scripts.com'),
      ...toolbar('https://vercel.live'),
    ],
    'style-src': [
      "'self'",
      "'unsafe-inline'",
      ...toolbar('https://vercel.live'),
    ],
    // Articles embed images from GitHub, shields.io and others.
    'img-src': ["'self'", 'data:', 'blob:', 'https:'],
    'font-src': [
      "'self'",
      ...toolbar('https://vercel.live', 'https://assets.vercel.com'),
    ],
    // Sentry goes through the /monitoring tunnel, so it needs no source of its own.
    'connect-src': [
      "'self'",
      ...development('http://localhost:*', 'ws:'),
      ...toolbar('https://vercel.live', 'wss://ws-us3.pusher.com'),
    ],
    'frame-src': [
      'https://www.youtube.com',
      // Playground runs the reader's code in a frame there.
      'https://*.codesandbox.io',
      ...toolbar('https://vercel.live'),
    ],
    // Sentry Replay compresses in a blob: worker; Safari 15.4 and older read child-src.
    'worker-src': ["'self'", 'blob:'],
    'child-src': ["'self'", 'blob:'],
    'object-src': ["'none'"],
    'base-uri': ["'self'"],
    'form-action': ["'self'"],
    'frame-ancestors': ["'none'"],
  }

  return Object.entries(directives)
    .map(([name, sources]) => [name, ...sources].join(' '))
    .join('; ')
}

/**
 * Security headers for every response, read by `headers()` in next.config.mjs.
 *
 * Strict-Transport-Security is absent because Vercel sends it on every domain.
 */
export const securityHeaders = Object.entries({
  'Content-Security-Policy': buildContentSecurityPolicy({
    isDevelopment: process.env.NODE_ENV === 'development',
    isPreview: process.env.VERCEL_ENV === 'preview',
  }),
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
}).map(([key, value]) => ({ key, value }))
