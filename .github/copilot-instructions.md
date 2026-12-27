# Bhagwat.live workspace instructions

- [x] Project requirements established: premium devotional Next.js website with public pages and Supabase admin.
- [x] Project scaffolded at the workspace root.
- [x] Royal traditional Hindi UI redesign applied across public pages and admin dashboard.
- [x] Public pages, responsive styling, Supabase auth/storage/database integration and documentation added.
- [x] Placeholder content is clearly identified and must be replaced with verified organization details.
- [x] No real UPI, event, contact or speaker details were invented.
- [x] Run `npm install`, `npm run typecheck`, `npm run lint`, `npm run build` before deployment.
- [ ] Configure `.env.local`, apply the SQL migration and create the first admin account.
- [ ] Replace placeholders and test Supabase RLS, uploads, admin CRUD and payment QR behavior on a deployed domain.

Keep server secrets out of public environment variables. Preserve the distinction between payment initiation and verified payment. Use secure admin role checks and row-level security. Keep public code and admin code separated by folders and reusable components.
