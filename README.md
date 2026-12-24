# JILTRUST website
`npm install && npm run dev`, then open http://localhost:3000/fr
Copy .env.example to .env.local; without the mail variables the form returns an error. Text lives in lib/content.ts.
## Deploy (Cloudflare Workers Builds)
Build command: `npx opennextjs-cloudflare build`. Deploy command: `npx opennextjs-cloudflare deploy`.
Runtime variables and secrets: SITE_URL, TURNSTILE_SITE_KEY, TURNSTILE_SECRET_KEY, RESEND_API_KEY, CONTACT_TO, CONTACT_FROM.
The contact form refuses all messages until the Turnstile and mail values are set.
Local Workers preview: put the same values in .dev.vars, then `npm run preview`.

## Before launch
Complete legal/privacy placeholders (mention Turnstile, Resend, Cloudflare), verify CNDP obligations, run `npm audit`.
