# BE YOU Dental Clinic Landing Page

Futuristic dental clinic landing page built with modular HTML, CSS, and JavaScript with Supabase-ready form integrations.

## Stack

- Frontend: HTML5, CSS3, Vanilla JavaScript (ES modules)
- Backend/Data/Auth-ready: Supabase
- Deployment: Vercel
- Security/DNS/CDN: Cloudflare

## Project Structure

```text
/
├── index.html
├── assets/
│   ├── images/
│   ├── icons/
│   └── videos/
├── css/
│   ├── style.css
│   ├── animations.css
│   └── responsive.css
├── js/
│   ├── app.js
│   ├── animations.js
│   ├── supabase.js
│   └── particles.js
├── .env
├── supabase-schema.sql
├── vercel.json
└── README.md
```

## Features Implemented

- Dark blue glassmorphism dental UI with gradient ambient lighting
- Floating ambient objects with glow effects
- Parallax mouse movement and cursor glow
- Particle canvas background animation
- Smooth scrolling, sticky nav, and active nav highlighting
- Intersection Observer reveal animations
- Animated counters and testimonial slider
- Dynamic Publications/News rendering from JavaScript
- Newsletter + contact forms with Supabase integration
- Mobile menu and responsive layout for desktop/tablet/mobile
- SEO basics (semantic structure, meta tags, proper headings)

## Supabase Setup

1. Create a Supabase project.
2. Open SQL Editor and run `supabase-schema.sql`.
3. In Project Settings -> API, copy:
   - Project URL
   - Anon public key
4. Place values in `.env`:

```env
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_ANON_KEY=your-public-anon-key
```

### Environment Injection Note

This project reads values from `window.__ENV` in `js/supabase.js`.

For static deployments, inject variables during build/deploy by replacing placeholders in JS or serving an environment bootstrap script before `app.js`, for example:

```html
<script>
  window.__ENV = {
    SUPABASE_URL: "https://your-project-ref.supabase.co",
    SUPABASE_ANON_KEY: "your-public-anon-key"
  };
</script>
```

Use only the anon key in frontend code. Never expose service-role keys.

## Local Run

Use a static server (to support module imports):

```bash
npx serve .
```

## Vercel Deployment

1. Push this project to a Git repository.
2. Import repository in Vercel.
3. Add environment variables in Vercel Project Settings:
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
4. Deploy.
5. Verify headers from `vercel.json` are active.

## Cloudflare Security + CDN Best Practices

- Proxy DNS through Cloudflare (orange cloud enabled).
- Enable **Always Use HTTPS** and **Automatic HTTPS Rewrites**.
- Enable **WAF managed rules** and **Bot Fight Mode**.
- Add rate limiting rules:
  - `/rest/v1/contacts` and `/rest/v1/newsletter_subscribers`
  - Example: 10 req/min per IP burst with challenge/block
- Enable caching for static assets with long TTL.
- Use Cloudflare APO or cache rules for HTML where appropriate.
- Enable Brotli compression and HTTP/3.
- Add custom firewall rules for suspicious countries/ASNs if needed.

## Performance Checklist (Lighthouse Target 90+)

- Keep image formats modern (WebP/AVIF) and sized correctly.
- Lazy load non-critical images.
- Avoid layout shifts by reserving media dimensions.
- Keep animation on transform/opacity only.
- Minify CSS/JS for production.
- Use immutable caching for static assets (already in `vercel.json`).

## Security Headers Included

Defined in `vercel.json`:

- `Content-Security-Policy`
- `Strict-Transport-Security`
- `X-Frame-Options`
- `X-Content-Type-Options`
- `Referrer-Policy`
- `Permissions-Policy`

## Production Notes

- Keep Supabase RLS enabled.
- Restrict insert policies as needed (captcha token, allow-list, edge validation).
- Add Supabase Auth flows later with protected routes/pages.
- Consider Vercel serverless/edge proxy for sensitive write paths and abuse controls.
