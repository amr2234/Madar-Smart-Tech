# Madar Smart Tech — deployment

## Build and run

```bash
npm ci
npm run check
npm run build
npm start
```

The production server serves `dist/public` and the API from the port in `PORT` (default `5000`). Use a Node.js 20+ host such as Railway, Render, DigitalOcean, AWS, or a VPS. This Express application should be deployed as a Node web service rather than as a static-only Vercel project.

## Required environment variables

```env
NODE_ENV=production
PORT=5000
RESEND_API_KEY=re_xxxxxxxxx
CONTACT_TO_EMAIL=team@your-real-domain.sa
CONTACT_FROM_EMAIL=Madar Website <website@your-verified-domain.sa>
```

The contact form intentionally returns `503` until the email variables are configured. Verify the sending domain with Resend before launch.

## Pre-launch content checklist

- Confirm the legal Arabic and English company name.
- Replace `hello@madartech.sa` if that mailbox/domain is not owned by the company.
- Replace the generic LinkedIn URL with the official company profile.
- Confirm the portfolio examples and obtain client approval before publishing names or results.
- Add the production domain to your hosting configuration and test the contact form end-to-end.

## Output

- Client: `dist/public/`
- Server: `dist/index.cjs`
