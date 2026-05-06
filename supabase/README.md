# Supabase Setup

Run the migration in Supabase SQL Editor or with the Supabase CLI after linking the project.

```powershell
npx supabase link --project-ref rtrzirmwckcvatyctbyy
npx supabase db push
```

After the first admin user signs up, promote that account in SQL:

```sql
update public.profiles
set role = 'admin'
where email = 'admin@example.com';
```

The migration creates the schema, indexes, RLS policies, storage buckets, and storage policies needed by the app.

The profile trigger migration creates a `profiles` row whenever a Supabase Auth user signs up. New users start with the `user` role; promote the first admin manually.
