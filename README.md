# Bhagwat.live

A premium responsive website for Shrimad Bhagwat Katha programs, schedule, photo gallery, contact and UPI seva. Built with Next.js App Router, TypeScript, Tailwind CSS 4, Supabase and `qrcode.react`.

> **Launch readiness:** No actual events, organizer contact details, UPI ID, Supabase project credentials, or approved photos were supplied. The site intentionally contains no fabricated program dates or payment identity. Configure the items below before launch. The hero background is a replaceable visual placeholder.

## Requirements

- Node.js 20.9 or later and npm
- A Supabase project (database, Auth and Storage)
- A verified organization UPI ID before enabling donations

## Install and run locally

1. Copy `.env.example` to `.env.local` and add your Supabase URL and public anon/publishable key.
2. Install dependencies with `npm install`.
3. Apply the database script in `database/migrations/001_initial_schema.sql` in the Supabase SQL Editor.
4. Create an administrator as described in [database/README.md](database/README.md).
5. Start the development server with `npm run dev`, then open `http://localhost:3000`.

Without Supabase credentials the public site still renders its empty, clearly labeled states. Admin login, content management, gallery uploads and contact-message storage require Supabase configuration.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Valid HTTP(S) Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` or `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase public key; RLS is mandatory |
| `NEXT_PUBLIC_SITE_URL` | Canonical public URL used by site/event QR codes and metadata; set to the deployed origin |
| `NEXT_PUBLIC_SITE_NAME` | Optional fallback brand name (database setting takes precedence) |
| `NEXT_PUBLIC_UPI_ID` | Optional verified UPI fallback; leave blank until confirmed |
| `NEXT_PUBLIC_UPI_PAYEE_NAME` | Optional UPI payee fallback |
| `NEXT_PUBLIC_CONTACT_PHONE` | Optional contact fallback |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Optional international-format phone fallback |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Optional contact fallback |
| `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_YOUTUBE_URL`, `NEXT_PUBLIC_FACEBOOK_URL` | Optional public social-link fallbacks |

Never place Supabase service-role keys, bank secrets, UPI PINs, or administrator passwords in `NEXT_PUBLIC_*` variables. Do not commit `.env.local`.

## Admin panel

Open `/admin/login` and sign in with the Auth account that the project owner added to `public.admin_users`. Public account creation is intentionally not exposed. The dashboard can:

- Create, edit, publish, and delete upcoming/completed programs with dates, schedule, venue, address, directions, description, per-event contact and image.
- Upload and manage gallery photos by devotional category.
- Update brand/homepage copy, Katha Vachak name, contact/social/venue details and UPI payee settings.

Media is stored in the public `site-media` bucket; upload and delete permissions are limited by Storage RLS to designated admins. Program/gallery reads are public; writes require the administrator role. Admin edits are reflected on public pages after save.

## Donation and QR behavior

- Donation QR and the UPI deep link are created from the currently selected amount, purpose, optional donor name, verified UPI ID and payee name.
- If no valid UPI ID is configured, payment initiation and its QR remain disabled; no fake QR or recipient is provided.
- “Continue with UPI” only asks the device to open a UPI app. The website has **no payment gateway, webhook, or bank verification**, and never claims a payment succeeded. Donors must verify the result in their UPI/bank app.
- The website QR uses `NEXT_PUBLIC_SITE_URL`. Each program has a unique QR linked to its detail URL. The QR controls export PNG files locally in the browser.

## Contact form

Messages are stored in the Supabase `contact_messages` table. There is no email/SMS delivery integration configured; administrators can review stored messages through Supabase with the admin account. Add a verified mail service and abuse controls before relying on notifications or high-volume public submissions.

## Checks

```sh
npm run typecheck
npm run lint
npm run build
```

A live integration test requires a configured Supabase project and admin account. Test uploads, edits, public reads and RLS permissions in a non-production project before publishing.

## Deploy

1. Push the project to a private or public Git repository.
2. Import it into Vercel (recommended for Next.js) or another host that supports Next.js 16.
3. Configure the same environment variables in the host's production settings. Set `NEXT_PUBLIC_SITE_URL` to the real HTTPS domain, e.g. `https://bhagwat.live`, then redeploy.
4. Configure the production Supabase Auth URL allow-list and redirect URLs for your domain.
5. Apply the SQL migration, create the initial admin user, and test RLS using an admin and a non-admin account.
6. Enter confirmed organizer, speaker, program, map, social and UPI details in Admin. Add approved photos and replace the hero image.
7. Verify site, event and UPI QR codes on a second device; test navigation, mobile layout and form/database behavior.

## Project structure

- `src/app` — public routes, admin routes, metadata, styles, loading/error states
- `src/components` — navigation, program/gallery/QR, donation/contact and admin UI
- `src/lib` — Supabase clients, content queries, types, site config and auth checks
- `database/migrations` — schema, RLS policies and Storage configuration
- `database/README.md` — initial admin creation instructions
