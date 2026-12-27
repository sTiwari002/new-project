# Database setup

Apply `migrations/001_initial_schema.sql` in the Supabase SQL Editor for the project you created. Then enable email/password sign-in in **Authentication → Providers**.

To grant the first administrator, create their Auth user in **Authentication → Users** (disable public signup), copy the user UUID, then run:

```sql
insert into public.admin_users (user_id)
values ('YOUR_AUTH_USER_UUID');
```

Only project owners should add rows to `admin_users`. The application has no public signup path. Row-level security policies restrict content writes and media uploads to users granted this role. Public contact form submissions are insert-only; only administrators can read them.
