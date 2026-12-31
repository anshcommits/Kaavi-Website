# Kaavi — Events & Travels

Premium portfolio website for Kaavi, an events and travel organising agency based in Bengaluru, India.

## Stack
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- File-backed enquiry storage (local JSON) with optional webhook forwarding

## Setup
```bash
npm install
cp .env.example .env.local   # optional
npm run dev
```
Open http://localhost:3000

## Enquiry backend
The contact form posts to `/api/enquiry`. By default, enquiries are validated server-side and stored in `data/enquiries.json` (created automatically, gitignored).

### Optional environment variables
Create `.env.local`:

```env
# Optional: forward enquiries to an external webhook (e.g. Zapier, Make, form backend)
ENQUIRY_WEBHOOK_URL=

# Optional: contact details shown on the site (the defaults below are already set)
NEXT_PUBLIC_KAAVI_PHONE=+91 9187818027
NEXT_PUBLIC_KAAVI_PHONE_2=+91 7406055568
NEXT_PUBLIC_KAAVI_EMAIL=Kaavi.eventstravels@gmail.com
NEXT_PUBLIC_KAAVI_WHATSAPP=919187818027
# Optional: real Instagram profile URL (leave blank to hide the Instagram link)
NEXT_PUBLIC_KAAVI_INSTAGRAM=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### Connecting a real database (e.g. Supabase)
To use Supabase instead of local file storage:
1. Create a Supabase project and an `enquiries` table.
2. Add `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to `.env.local` (server-only, never `NEXT_PUBLIC_`).
3. Replace the storage logic in `src/lib/enquiries.ts` with a Supabase insert using the service role key.

## Notes
- Testimonial and statistics sections have been removed from the landing page.
- Contact details (email, phone numbers, WhatsApp) are configured via the environment variables above and use the business details by default.
