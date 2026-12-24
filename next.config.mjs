const csp="default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'none'; base-uri 'self'; form-action 'self'";
const h=Object.entries({'X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin','Strict-Transport-Security':'max-age=63072000','Permissions-Policy':'camera=(), microphone=(), geolocation=()',
...(process.env.NODE_ENV==='production'?{'Content-Security-Policy':csp}:{})}).map(([key,value])=>({key,value}));
export default {poweredByHeader:false,
 headers:async()=>[{source:'/(.*)',headers:h}],
 redirects:async()=>[{source:'/',destination:'/fr',permanent:false}]};
