# Sarani Online Portal - Production Specification

## Working Protocol

1. Read this `plan.md` before starting every task.
2. Preserve this file as the source of truth for architecture, stack, schema, module order, and implementation decisions.
3. Do not change the project identity, stack, implementation order, table names, or bucket names unless the change is explicitly approved.
4. Build the admin CMS first. Public pages should read real published content from Supabase, not mock data.
5. When a task is complete, add a row to the `SESSION LOG` table.

## Project Identity

| Item | Value |
| --- | --- |
| Project Name | Sarani Online Portal |
| Type | Digital magazine platform for articles and issues |
| Audience | Malayalam readers, admins |
| UI/UX | Built separately; this specification defines behavior, structure, and states |
| Primary Language | Malayalam + English |
| Target Launch | 4 weeks |

## Project Overview

Sarani Online Portal is a modern digital magazine platform for publishing Malayalam magazine issues and articles. The product has two connected surfaces:

- Admin portal: a CMS where Sarani admins create issues, write articles, upload media, organize categories/tags, and publish content.
- Public site: a reader-facing website where visitors browse published issues, read articles, search, and discover featured content.

The admin portal is the content engine. It writes structured records to Supabase Postgres and image/file assets to Supabase Storage. The public site is the viewer layer. It reads only published records and renders them with SEO-friendly server components.

Content must flow like this:

```text
Admin creates content
  -> Server Action validates input
  -> Supabase DB/Storage stores content
  -> Revalidation refreshes public pages
  -> Public site renders published content
```

## Content Workflow (Offline Submission)

There is **no user submission module** built into the platform. 
1. Students submit writings OFFLINE (e.g., via WhatsApp or email to the editorial team).
2. The Admin manually creates articles in the CMS, optionally linking the content to a student profile.
3. Articles are assigned to Issues.
4. Only articles linked to published issues are considered for scoring.
5. Leaderboard scoring is handled manually by admins on the article edit page.

## Tech Stack

| Layer | Tool | Reason |
| --- | --- | --- |
| Framework | Next.js 15 App Router | Server Components, Server Actions, routing, metadata, deployment fit |
| Language | TypeScript strict mode | Strong contracts for forms, database rows, and components |
| Styling | Tailwind CSS | Fast implementation with design-token usage |
| Database | Supabase Postgres | Hosted relational data with RLS |
| Auth | Supabase Auth | Email/password login and JWT session management |
| Storage | Supabase Storage | Public image buckets and future private PDF storage |
| Editor | TipTap v2 | Rich JSON article content |
| Hosting | Vercel | Git-based deploys and cache/revalidation support |
| Slugs | `slugify` npm | Stable URL slugs from titles |
| Validation | Zod | Server-side form validation before DB writes |
| State | React hooks + Server Actions | No global client state library required |
| Types | Supabase CLI generated types | Typed DB contracts after schema is live |

## Architecture

### System Shape

```text
Admin UI (/admin/*)
  -> Server Actions
  -> Zod validation
  -> Supabase Auth session/role check
  -> Supabase Postgres + Storage
  -> revalidatePath()

Public UI (/issues, /articles, /categories, /search)
  -> Server Component queries
  -> Supabase Postgres
  -> render published content only
  -> metadata/SEO output
```

### Admin Panel Architecture

The admin panel lives under `app/(admin)/admin/*`. It should be built as a CMS, not a marketing page. Admin pages should be dense, clear, and task-focused.

Admin pages use:

- Server Components for list/detail pages.
- Server Actions for create/update/delete/publish operations.
- Client Components only where interactivity is required: TipTap editor, media picker, file upload controls, confirmation dialogs, and inline toggles.
- Supabase Auth for login and session persistence.
- Middleware and server-side guards for `/admin/*`.
- Role checks using the `profiles.role` value.

### Portal Architecture (Public vs Student)

Sarani has TWO distinct viewer interfaces:

1. **Student Portal** (`app/(student)/*`): A protected area that requires student login. It provides full access to the magazine, the student's personal profile dashboard (`/profile`), and the competitive Leaderboard.
2. **Public Portal** (`app/(public)/*`): An open, read-only clone of the magazine content. It does **not** require login. It displays only published issues and articles but explicitly **excludes** the Leaderboard and personal profiles to protect student privacy and maintain a focused public reading experience.

Both portals read only rows where `is_published = true`. They use:
- Server Components for data fetching and rendering.
- Dynamic routes for issue/article/category detail pages.
- Metadata functions for SEO and Open Graph tags.
- Empty states when there is no published content.
- No admin-only data, drafts, unpublished rows, or service-role reads.

### Supabase Role

Supabase provides:

- Auth: email/password admin login.
- Postgres: structured content tables.
- RLS: public/admin access boundaries.
- Storage: cover images, editor images, author avatars, and future PDFs.
- Generated types: final TypeScript DB contract.

### Server vs Client Boundaries

Server-only:

- Supabase server client creation.
- Service role usage, if needed for internal admin-only operations.
- Server Actions.
- Zod validation.
- DB writes.
- Revalidation.
- Metadata generation.

Client-only:

- TipTap editor.
- Image picker/upload UI.
- Form interaction state.
- Toast messages.
- Confirmation dialogs.
- Search input state when progressive search is added.

Never expose `SUPABASE_SERVICE_ROLE_KEY` to client components.

## Environment Variables

Required runtime variables:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_SITE_NAME=Sarani
```

Rules:

- `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` may be used by browser-safe Supabase clients.
- `SUPABASE_SERVICE_ROLE_KEY` is server-only and must never be imported into client components.
- `.env.local` must remain gitignored.
- Vercel must receive the same production-safe environment variables before deployment.
- Service role keys must be rotated if exposed outside trusted secret storage.

## Database Model

### `profiles`

Purpose: Stores app-level user metadata linked to Supabase Auth users.

Important fields:

- `id`: references `auth.users(id)`.
- `email`: unique login email.
- `full_name`: optional display name.
- `avatar_url`: optional profile image.
- `role`: `admin`, `editor`, or `user`.
- `created_at`, `updated_at`: audit timestamps.

Relationships:

- `issues.created_by` references `profiles.id`.
- `articles.created_by` references `profiles.id`.
- `media.uploaded_by` references `profiles.id`.

UI usage:

- Admin role checks.
- Future admin account display.
- Future author/editor attribution if needed.

Written by:

- Auth profile trigger.
- Admin user management, if added later.

Read by:

- Middleware/server guards.
- Admin dashboard/account area.

### `issues`

Purpose: Represents magazine editions.

Important fields:

- `title`: issue title.
- `slug`: unique public route segment.
- `description`: issue summary.
- `cover_image_url`: public cover image URL.
- `issue_number`: unique magazine number.
- `is_published`: public visibility flag.
- `published_at`: timestamp set when publishing.
- `created_by`: admin profile id.

Relationships:

- One issue has many articles through `articles.issue_id`.

UI usage:

- Admin issue list, create, edit, publish, delete.
- Article form issue selector.
- Public issue archive.
- Public issue detail page with linked articles.

Written by:

- Issue module Server Actions.

Read by:

- Admin dashboard.
- Article form.
- Public issues pages.

### `categories`

Purpose: Editorial taxonomy for article grouping.

Important fields:

- `name`: unique category label.
- `slug`: unique route segment.
- `description`: optional public/archive text.
- `color`: UI badge color.

Relationships:

- Many-to-many with articles through `article_categories`.

UI usage:

- Admin category CRUD.
- Article form category assignment.
- Article cards and detail badges.
- Public category archive pages.

Written by:

- Category module Server Actions.

Read by:

- Article form.
- Public article cards/detail pages.
- Public category routes.

### `articles`

Purpose: Stores each published or draft article.

Important fields:

- `issue_id`: optional relation to an issue.
- `title`: article title.
- `slug`: unique public route segment.
- `excerpt`: card/SEO summary.
- `content`: TipTap JSON content.
- `cover_image_url`: public article cover image URL.
- `author_name`: article byline.
- `author_image_url`: optional author image.
- `is_published`: public visibility flag.
- `is_featured`: homepage/editorial highlight flag.
- `read_time_minutes`: calculated or manually adjusted estimate.
- `sort_order`: future issue-order control.
- `published_at`: timestamp set when publishing.

Relationships:

- Belongs to one optional issue.
- Many-to-many with categories.
- Many-to-many with tags.

UI usage:

- Admin article list/create/edit/publish.
- Public article cards.
- Public article detail page.
- Homepage latest/featured sections.
- Issue detail article lists.

Written by:

- Article module Server Actions.

Read by:

- Admin dashboard/list/edit pages.
- Public homepage, article archive, issue detail, category archive, search.

### `article_categories`

Purpose: Join table between articles and categories.

Important fields:

- `article_id`
- `category_id`

Relationships:

- Many-to-many mapping from articles to categories.

UI usage:

- Article form category assignment.
- Category archive filtering.
- Article badges.

Written by:

- Article save/update flow.

Read by:

- Public article cards/detail.
- Public category pages.

### `tags`

Purpose: Lightweight keyword taxonomy for articles.

Important fields:

- `name`: unique tag label.
- `slug`: unique tag route/search key.

Relationships:

- Many-to-many with articles through `article_tags`.

UI usage:

- Admin tag CRUD.
- Article form tag assignment.
- Public article detail tag display.
- Future tag archive/search.

Written by:

- Tag module.
- Article form when creating new tags, if allowed.

Read by:

- Article form.
- Article detail pages.
- Search/filter features.

### `article_tags`

Purpose: Join table between articles and tags.

Important fields:

- `article_id`
- `tag_id`

Written by:

- Article save/update flow.

Read by:

- Article detail pages and future tag filters.

### `media`

Purpose: Tracks uploaded files stored in Supabase Storage.

Important fields:

- `bucket`: bucket name.
- `file_path`: storage object path.
- `public_url`: URL used by UI/content.
- `file_name`: original or display name.
- `file_size`: byte size.
- `mime_type`: uploaded file type.
- `uploaded_by`: admin profile id.

UI usage:

- Media library list.
- Media picker.
- Cover image selection.
- TipTap inline image selection.

Written by:

- Upload Server Action after successful storage upload.

Read by:

- Admin media library.
- Media picker.
- Forms that need image selection.

### `settings`

Purpose: Key-value site configuration.

Important fields:

- `key`: setting name.
- `value`: setting value.
- `updated_at`: audit timestamp.

UI usage:

- Admin settings page.
- Public metadata/site identity.
- Future homepage/social configuration.

Written by:

- Settings module.

Read by:

- Root layout, metadata generation, public header/footer.

## RLS and Security

### Public Access

Public users can read:

- `issues` where `is_published = true`.
- `articles` where `is_published = true`.
- `categories`.
- `tags`.
- `article_categories`.
- `article_tags`.
- Public storage buckets: `issue-covers`, `article-covers`, `editor-images`, `author-avatars`.

Public users cannot view drafts, the leaderboard, admin data, or private user profiles. No public signup is permitted.

### Student Access

Students log in via Supabase Auth. Student accounts are explicitly created by the Admin (using generated emails like `<roll>@sarani.local`).
Students can view:
- The full student portal.
- The leaderboard.
- Their own profile.

### Admin Access

Admins can create, update, delete, and publish:

- issues
- articles
- categories
- tags
- article category/tag assignments
- media
- settings

Admin access is based on `profiles.role = 'admin'`.

### `is_admin()`

The SQL helper checks whether `auth.uid()` has a matching `profiles` row with `role = 'admin'`.

Expected behavior:

- Returns `true` only for authenticated admin users.
- Used inside RLS policies.
- Runs as a security definer function with a fixed search path.

### Profiles Protection

- Users can read their own profile.
- Admins can read all profiles.
- Profile writes are restricted to admins and auth-trigger setup.
- Future user-facing profile edits must be explicitly scoped to the owning user.

### Unauthorized Access

Backend behavior:

- Server Actions must validate session and role before admin writes.
- RLS must reject unauthorized DB operations.
- Public queries must always filter by `is_published = true`.

UI behavior:

- Unauthenticated admin route access redirects to `/login` when auth is enabled.
- Non-admin authenticated users redirect to `/` or their profile.
- Forms show a clear error if a server action fails.
- Admin-only buttons must not appear on public pages.

## Leaderboard Rules

- The leaderboard is based ONLY on articles that are inside **published issues** and have an associated **article score**.
- Scores are grouped by the student profile (author identity).
- The leaderboard is **not visible** in the Public Portal; it is exclusively available in the Student Portal to logged-in students.

## Storage Flow

### Buckets

| Bucket | Visibility | Purpose | Uploaders | Readers |
| --- | --- | --- | --- | --- |
| `issue-covers` | Public | Issue cover images | Admin | Public + Admin |
| `article-covers` | Public | Article cover images | Admin | Public + Admin |
| `editor-images` | Public | Inline TipTap images | Admin | Public + Admin |
| `author-avatars` | Public | Author images | Admin | Public + Admin |
| `pdfs` | Private | Future PDF assets | Admin | Admin/future controlled access |

### Upload Process

```text
Admin selects file
  -> client validates basic type/size
  -> Server Action validates file again
  -> upload to selected bucket
  -> get public URL if bucket is public
  -> insert row in media table
  -> return URL/path to form
```

### Upload Validation

- Accept only allowed image MIME types for image buckets: `image/jpeg`, `image/png`, `image/webp`, and `image/gif` if animated images are intentionally allowed.
- Enforce max file size before upload.
- Generate safe file paths with timestamp/random suffix.
- Never trust the client-provided filename as a storage path.
- Store original filename separately in `media.file_name`.

### Deletion

Media deletion should:

1. Confirm in UI.
2. Delete the storage object.
3. Delete the `media` table row.
4. Warn if the image is currently referenced by an article/issue/settings value.

If storage deletion succeeds but DB deletion fails, show an error and log enough context for manual cleanup.

## Folder Structure and Responsibilities

```text
app/
  (admin)/
    layout.tsx
    login/page.tsx
    admin/
      page.tsx
      issues/
      articles/
      categories/
      media/
      settings/
      students/
  (public)/
    layout.tsx
    page.tsx
    issues/
    articles/
    categories/
    search/
    authors/
  (student)/
    layout.tsx
    profile/
    leaderboard/
  api/
    revalidate/route.ts
    og/route.tsx
  layout.tsx
  not-found.tsx

components/
  admin/
  public/

lib/
  supabase/
  actions/
  queries/
  validations/
  utils/

types/
```

### `app/(admin)`

Owns admin route structure. Pages should load data server-side and pass only necessary props to client components.

Responsibilities:

- Dashboard.
- Login.
- CRUD pages.
- Admin module layouts.
- Admin loading/error/empty states.

### `app/(public)`

Owns reader-facing routes.

Responsibilities:

- Homepage.
- Issue archive/detail.
- Article archive/detail.
- Category archive.
- Search.
- SEO metadata.

### `components/admin`

Reusable admin CMS components:

- Forms.
- Data tables.
- Publish toggles.
- TipTap editor.
- Image uploader.
- Media picker.
- Confirmation dialogs.
- Empty states and form error summaries.

### `components/public`

Reusable reader-facing components:

- Issue cards.
- Article cards.
- Article content renderer.
- Search bar/results.
- Category badges.
- Public empty states.

### `lib/supabase`

Supabase client factories:

- `client.ts`: browser client.
- `server.ts`: request/session-aware server client.
- `admin.ts`: server-only service role client, used only behind admin protections when needed.
- `middleware.ts`: auth session refresh/protection helper when auth is active.

### `lib/actions`

Server Actions for mutations:

- Issue CRUD and publish.
- Article CRUD and publish.
- Category/tag CRUD.
- Upload and media deletion.
- Settings update.
- Auth login/logout when enabled.

### `lib/queries`

Read-only DB queries:

- Public queries must filter published content.
- Admin queries may read drafts after auth/role protection.
- Query functions should return Supabase results or normalized objects consistently.

### `lib/validations`

Zod schemas:

- Issue schema.
- Article schema.
- Category schema.
- Tag schema.
- Media/upload schema.
- Settings schema.

### `lib/utils`

Small pure helpers:

- Slug generation.
- Slug uniqueness helpers.
- Read-time calculation.
- Date formatting.
- TipTap plain-text extraction.
- Storage path creation.

### `types`

Type definitions:

- Supabase generated `Database` type.
- App-level DTOs and action result types.
- TipTap content type helpers.

## Admin Modules

### Dashboard

Purpose: Gives admins a clear CMS overview and entry points.

UI:

- Total issues.
- Published issues.
- Total articles.
- Published articles.
- Draft articles.
- Category count.
- Media count.
- Recent articles.
- Recent issues.
- Quick actions: new issue, new article, media library, categories.

Data sources:

- `issues`
- `articles`
- `categories`
- `media`

Backend:

- Server Component query.
- Admin-only read.
- Should not use public-only published filters.

States:

- Loading: skeleton stat blocks and list rows.
- Empty: dashboard shows zero counts and quick actions.
- Error: show compact error panel with retry guidance.

### Login

Purpose: Authenticates admins before protected CMS access.

UI:

- Email input.
- Password input.
- Submit button.
- Error message area.

Backend:

- Supabase `signInWithPassword`.
- Middleware refreshes session cookies.
- After login, fetch `profiles.role`.
- Redirect admin users to `/admin`.
- Redirect non-admin users to `/`.

States:

- Loading: disabled submit button.
- Error: invalid credentials, missing profile, non-admin role.
- Success: redirect to dashboard.

Implementation timing:

- Login/auth protection is part of production admin foundation.
- During early local admin module construction, active route protection can be parked only if the app is not deployed publicly.

### Issues

#### List Page

UI:

- Table with cover thumbnail, issue number, title, slug, published status, updated date.
- Actions: edit, publish/unpublish, delete.
- Search/filter by title or issue number.
- Empty state with "New issue" action.

Backend:

- Query all issues for admin.
- Publish toggle updates `is_published` and `published_at`.
- Delete uses Server Action and revalidates admin/public issue paths.

#### Create Page

Fields:

- `title` required.
- `issue_number` required positive integer.
- `description` optional.
- `cover_image_url` optional, filled by upload/picker.

Behavior:

- Generate slug from title.
- Validate with Zod.
- Insert row into `issues`.
- Revalidate `/admin/issues` and `/issues`.
- Redirect or show success state.

#### Edit Page

Behavior:

- Load issue by id.
- Allow updating title, issue number, description, cover, slug if editable.
- Preserve slug unless title change intentionally regenerates it.
- Show articles linked to the issue or link to issue article list.

#### Delete

Rules:

- Confirm before delete.
- Because articles use `on delete set null`, issue deletion must warn that articles will become unlinked.
- Revalidate admin and public issue/article pages.

#### Cover Upload

Rules:

- Upload to `issue-covers`.
- Store public URL in `issues.cover_image_url`.
- Store metadata in `media`.

### Articles

#### List Page

UI:

- Table/card list with title, issue, author, published status, featured status, updated date.
- Filters: issue, status, featured, category.
- Actions: edit, publish/unpublish, delete.
- Empty state with "New article" action.

#### Create/Edit Form

Fields:

- `title` required.
- `slug` generated from title and unique.
- `excerpt` optional, max 300 chars.
- `issue_id` optional but selectable.
- `content` TipTap JSON required before publish.
- `cover_image_url` optional draft, recommended before publish.
- `author_name` required.
- `author_image_url` optional.
- `read_time_minutes` calculated from content text.
- `is_featured` boolean.
- `categories` optional multi-select.
- `tags` optional multi-select/free-create if supported.

#### TipTap Editor

Behavior:

- Stores JSON in `articles.content`.
- Toolbar supports headings, bold, italic, lists, quote, link, image.
- Editor image uploads go to `editor-images`.
- JSON save happens through article form Server Action.
- Plain text extraction supports read-time calculation and search indexing later.

#### Publish

Rules:

- Drafts may save with partial fields.
- Publishing requires valid title, slug, author, non-empty content, and excerpt or content-derived summary.
- Publish sets `is_published = true` and `published_at = now()` if no published date exists.
- Unpublish sets `is_published = false`; `published_at` may be preserved for history or cleared by explicit product decision. Current plan clears on unpublish unless changed.

#### Slug Uniqueness

Rules:

- Generate from title.
- Check DB for duplicates.
- If duplicate exists, append stable suffix.
- Do not change existing slug automatically on edit unless user confirms.

### Categories

UI:

- List categories with name, slug, color, description, article count.
- Create/edit form.
- Delete confirmation.

Validation:

- Name required and unique.
- Slug required and unique.
- Color must be valid hex if provided.

Public usage:

- Article badges.
- Category archive route `/categories/[slug]`.
- Future filters on article archive/search.

Delete rules:

- Deleting category cascades `article_categories` rows.
- Confirm because articles lose that classification.

### Tags

UI:

- List tags with name, slug, article count.
- Create/edit/delete.
- Assign inside article form.

Validation:

- Name required and unique.
- Slug required and unique.

Public usage:

- Article detail tags.
- Future tag archive/search.

### Media Library

UI:

- Upload button.
- Grid/list view.
- Bucket filter.
- Search by filename.
- File metadata: name, bucket, size, MIME type, uploaded date.
- Copy/use URL action.
- Delete action with confirmation.

Backend:

- Upload to selected bucket.
- Insert `media` row after upload.
- Delete storage object and DB row.

Bucket mapping:

- Issue forms use `issue-covers`.
- Article cover forms use `article-covers`.
- TipTap inline images use `editor-images`.
- Author images use `author-avatars`.
- PDFs use `pdfs` later.

### Settings

Settings should be stored as rows in `settings`.

Initial keys:

- `site_name`
- `site_logo_url`
- `homepage_title`
- `homepage_description`
- `social_facebook`
- `social_instagram`
- `social_youtube`
- `contact_email`

UI:

- Form grouped by site identity, social links, SEO defaults.
- Save button.
- Success/error message.

Backend:

- Upsert settings by key.
- Revalidate public layout/homepage/metadata.

## Public Site

### Homepage

Purpose: Main reader entry point.

Layout:

- Hero section with Sarani identity.
- Featured articles.
- Latest articles.
- Latest issues.
- Search entry point.

Data source:

- `articles` where `is_published = true`.
- `issues` where `is_published = true`.
- `settings` for site metadata when enabled.

Behavior:

- Server Component fetch.
- Empty states if no published content.
- Never render drafts.

SEO:

- Title from site name.
- Description from settings or default Sarani description.
- Canonical `/`.

Mobile:

- Single-column stacked layout.
- Cards must remain readable and tappable.

### Issues Page

Purpose: Browse published magazine editions.

Layout:

- Page title.
- Issue card grid.
- Each card shows cover, title, issue number, description, published date.

Data:

- Published `issues`, ordered by `published_at desc`.

Empty state:

- "No published issues yet."

### Issue Detail Page

Route: `/issues/[slug]`

Purpose: Show one issue and its published articles.

Data:

- Issue by slug where `is_published = true`.
- Articles where `issue_id = issue.id` and `is_published = true`.

Behavior:

- If issue not found or unpublished, return not-found.
- Render cover, description, metadata, article list.

SEO:

- Title: `{issue.title} | Sarani`.
- Description from issue description.
- OG image from cover.

### Articles Page

Purpose: Browse all published articles.

Layout:

- Page title.
- Article list/grid.
- Filters for category/issue/status only where public-appropriate.

Data:

- Published articles ordered by `published_at desc`.

Empty:

- "No published articles yet."

### Article Detail Page

Route: `/articles/[slug]`

Purpose: Render full article.

Data:

- Article by slug where `is_published = true`.
- Related articles from same issue/category.
- Categories/tags.

Rendering:

- TipTap JSON converted to semantic HTML.
- Images must include alt text when available.
- External links should be safe.

SEO:

- Title: `{article.title} | Sarani`.
- Description from excerpt.
- OG image from cover.
- Article published time from `published_at`.

### Categories Page

Route: `/categories/[slug]`

Purpose: Archive articles by category.

Data:

- Category by slug.
- Published articles joined through `article_categories`.

Behavior:

- Not-found for missing category.
- Empty state if category exists but has no published articles.

### Search Page

Purpose: Find public content.

Initial behavior:

- Search input.
- Query parameter `q`.
- Server-side result rendering.

Data:

- Published articles only.
- Search title, excerpt, author, and later extracted content text if indexed.

States:

- Empty query: show search prompt.
- No results: show no-result state.
- Error: show retry message.

## SEO and Metadata

Title rules:

- Default: `Sarani`.
- Template: `%s | Sarani`.
- Article: article title.
- Issue: issue title.
- Category: category name.

Description rules:

- Article description from excerpt.
- Issue description from issue description.
- Homepage description from settings or default.
- Fallback descriptions must be concise and content-specific.

Open Graph:

- Article OG image from `articles.cover_image_url`.
- Issue OG image from `issues.cover_image_url`.
- Fallback OG image from site settings when available.

Sitemap:

- Include homepage.
- Include published articles.
- Include published issues.
- Include categories.
- Exclude admin routes, drafts, login, and private content.

Robots:

- Allow public pages.
- Disallow `/admin`.
- Disallow `/login`.

Canonical:

- Use `NEXT_PUBLIC_SITE_URL`.
- Public dynamic pages must emit canonical URLs.

Index/noindex:

- Public published content is indexable.
- Admin, login, drafts, and search result pages can be noindex unless product explicitly wants indexed search pages.

## Validation and Forms

### General Rules

- Every Server Action validates with Zod before DB writes.
- Client-side validation improves UX but is not trusted.
- Empty strings should be normalized to `null` where DB fields are nullable.
- Slugs must be lowercase, URL-safe, and unique.
- IDs must be UUIDs.

### Issue Schema

Protects:

- Required title.
- Positive integer issue number.
- Optional valid cover URL.
- Optional description.

### Article Schema

Protects:

- Required title.
- Excerpt max length.
- Required author.
- Optional valid issue UUID.
- Optional valid cover URL.
- Read time range.
- Featured boolean.
- Publish requirements.

### Category Schema

Protects:

- Required unique name.
- Unique slug.
- Optional valid hex color.
- Optional description.

### Tag Schema

Protects:

- Required unique name.
- Unique slug.

### Upload Schema

Protects:

- Bucket allowlist.
- MIME type.
- File size.
- Filename normalization.

## UI/UX States

All major pages should define:

- Loading state: skeletons for lists/forms where data is fetched.
- Empty state: clear message plus next action.
- Error state: readable error text and retry/back action.
- Success state: toast/message or redirect.
- Confirmation dialogs: destructive actions only.
- Disabled state: prevent duplicate submissions.
- Accessibility: labels for inputs, keyboard reachable controls, focus visible states, semantic headings.
- Responsive behavior: admin tables may convert to compact rows/cards on small screens.

Admin UI principles:

- No decorative marketing hero sections.
- Dense but readable layouts.
- Predictable navigation.
- Cards only for stats, repeated items, modals, and framed tools.
- Buttons should clearly map to actions.

Public UI principles:

- Malayalam content must have comfortable line height.
- Article pages should prioritize reading.
- Cards must expose title, excerpt, metadata, and image where available.
- Public pages must handle empty content gracefully.

## Implementation Order

### Phase 0 - Setup and Infra

Scope:

- Next.js setup.
- Supabase project setup.
- `.env.local`.
- Database schema and storage buckets.
- Supabase generated types.

Output:

- App boots locally.
- DB schema ready.
- Storage buckets ready.

### Phase 1 - Admin Foundation

Scope:

- Admin dashboard.
- Login.
- Protected `/admin/*` routes.
- Admin role check.
- Shared admin layout.
- Server Action result patterns.

Output:

- Admin CMS shell ready.
- Auth ready for protected modules.

### Phase 2 - Issue Module

Scope:

- Create issue.
- Edit issue.
- Delete issue.
- Publish/unpublish.
- Upload cover.
- Issue list.

Output:

- Magazine editions can be managed end to end.

### Phase 3 - Article Module

Scope:

- Create article.
- Select issue.
- Write content with TipTap.
- Add cover image.
- Generate unique slug.
- Save TipTap JSON.
- Assign categories/tags.
- Calculate read time.
- Publish/unpublish.

Output:

- Articles can be written and published from admin CMS.

### Phase 4 - Media, Categories, Tags, Settings

Scope:

- Media upload/list/delete.
- Category CRUD.
- Tag CRUD.
- Settings CRUD.

Output:

- Editorial taxonomy and assets are manageable.

### Phase 5 - Public Website

Scope:

- Homepage.
- Latest articles.
- Latest issues.
- Featured articles.
- Issue detail page.
- Article detail page.
- Category pages.

Output:

- Readers can browse and read published content.

### Phase 6 - Advanced

Scope:

- Search.
- SEO.
- OG images.
- Sitemap.
- Robots.
- Performance.
- Polish.

Output:

- Production-ready public discoverability and performance.

### Phase 7 - Student Portal & Scoring

Scope:

- Student management (admin-created accounts).
- Article scoring system.
- Leaderboard (student-only).
- Public content filtering layer.

Output:

- Secure student portal with leaderboard and profile views.

## Real Data Flow

### Create Issue

```text
Issue form
  -> Zod validate
  -> generate slug
  -> optional cover upload
  -> insert/update issues
  -> revalidate admin/public issue routes
  -> success state
```

### Create Article

```text
Article form
  -> validate fields
  -> upload cover if selected
  -> TipTap JSON collected
  -> extract plain text for read time
  -> generate unique slug
  -> insert articles
  -> insert category/tag joins
  -> revalidate admin/public article routes
  -> success state
```

### Show Article

```text
/articles/[slug]
  -> fetch article by slug
  -> require is_published = true
  -> fetch issue/categories/tags
  -> render TipTap JSON
  -> output metadata
```

## Risks and Edge Cases

- Duplicate slugs: must check DB and append suffix.
- Unauthorized access: must be blocked by middleware, server checks, and RLS.
- Upload failure: do not write DB URL if storage upload fails.
- DB write failure after upload: return error and provide cleanup path.
- Broken image URLs: public components need fallback display.
- Empty database: admin dashboard and public pages need empty states.
- Missing issue relation: articles can be standalone; UI should show "No issue" or omit issue metadata.
- Unpublished content leakage: public queries must always filter `is_published = true`.
- Stale caches: publish/unpublish actions must revalidate affected public paths.
- Service role misuse: service role must remain server-only and protected.
- Profile missing after signup: profile trigger should create profile rows; login flow must handle missing profile clearly.
- Category/tag deletion: confirm because article classifications are removed.
- Editor JSON shape changes: renderer must handle unsupported nodes without crashing.
- Long Malayalam titles: UI must wrap cleanly on mobile.
- Network errors: forms must show clear retryable failure states.

## Current Position

| Area | Status |
| --- | --- |
| Setup | Complete locally |
| Supabase schema files | Complete locally |
| Environment keys | Complete locally |
| Admin dashboard foundation | Started |
| Admin auth | Planned for protected production flow; active wiring may be parked during local CMS construction |
| Issue module | Basic scaffold exists; full edit/delete/publish/upload still required |
| Article module | Next major CMS module after issue foundation |
| Public UI | Partial scaffold only |
| SEO/search | Planned |

## SESSION LOG

| Date | Task | Status | Notes |
| --- | --- | --- | --- |
| 2026-05-03 | Created project plan file | Complete | Added working protocol, architecture summary, implementation areas, and session log. |
| 2026-05-03 | Started Next.js production scaffold | Complete | Added Next.js 15 TypeScript structure, Supabase clients, middleware, starter public/admin pages, schemas, actions, queries, components, and environment example. |
| 2026-05-03 | Configured Supabase MCP and Agent Skills | Partial | Added Supabase remote MCP config and enabled remote MCP client support; installed `supabase` and `supabase-postgres-best-practices` Agent Skills. `codex mcp login/list` is blocked in this shell by Windows Access Denied while loading Codex config. |
| 2026-05-04 | Added Supabase initial migration | Complete | Created schema, indexes, updated-at triggers, RLS policies, storage buckets, and storage policies; updated Supabase setup notes and project URL example. |
| 2026-05-04 | Added Supabase environment keys | Complete | Created local `.env.local` with project URL, anon key, service role key, and site metadata. |
| 2026-05-04 | Implemented admin auth actions | Complete | Added Supabase email/password login, logout action/button, login errors, and profile auto-create trigger migration for new Auth users. |
| 2026-05-04 | Started admin panel foundation | Complete | Parked active login/protection for later, added service-role admin client, dashboard stats, recent content lists, and quick CMS actions. |
| 2026-05-04 | Expanded production specification | Complete | Reworked `plan.md` into a full module-by-module implementation blueprint covering architecture, data model, RLS, storage, admin/public pages, validation, UI states, SEO, risks, and execution order. |
| 2026-05-04 | Built admin issue management | Complete | Added service-role admin issue queries/actions, issue list table, edit route, reusable create/edit form, publish toggle, delete confirmation, empty/error states, and revalidation. |
| 2026-05-04 | Built admin article core module | Complete | Added article list table, create/edit routes, issue selector, TipTap JSON field, read-time calculation, featured flag, publish toggle, delete confirmation, admin queries/actions, and revalidation. |
| 2026-05-05 | Applied Warm Cream Theme to all public pages | Complete | Updated Articles, Issues, Categories, Search, Article detail, Issue detail pages + ArticleCard + SearchBar to warm cream palette (`#fdf6e3`, `#2c241b`, `#e6c27a`). |
| 2026-05-05 | Fixed RLS and settings sync | Complete | Added public read policy to settings table; switched `getSettings` to `createAdminClient` to bypass RLS; added `force-dynamic` to public homepage to prevent stale caching. |
| 2026-05-05 | SEO Phase 6 — Sitemap & Robots | Complete | Created `app/sitemap.ts` (dynamic, includes articles/issues/categories) and `app/robots.ts` (blocks /admin, links sitemap). |
| 2026-05-05 | Global SEO Metadata | Complete | Added full OpenGraph, Twitter Card, robots, keywords, and `metadataBase` to `app/layout.tsx`; added per-article and per-issue `generateMetadata` with dynamic fields. |
| 2026-05-05 | Added missing public pages | Complete | Created `/authors` (lists unique authors from published articles), `/about` (brand/mission page), `/categories` (index of all categories). |
| 2026-05-05 | Enhanced Admin TipTap Editor | Complete | Added image upload button to toolbar with file picker; uploads to `editor-images` bucket via `uploadMedia` action; inserts public URL into editor content. |
| 2026-05-05 | Dynamic OG Image API | Complete | Created `app/api/og/route.tsx` (Edge runtime, Noto Sans Malayalam font, cream/gold design); wired into article and issue `generateMetadata`. |
| 2026-05-05 | Search page improvements | Complete | Added filter tabs (All / Articles / Issues) using URL `?type=` param; optimised by skipping irrelevant DB queries when filtered. |
| 2026-05-05 | Uploaded hero image to Supabase Storage | Complete | Uploaded `public/sarani/hero-scene.png` to `editor-images` bucket; updated `home_hero_image_url` setting in DB to the Supabase public URL. |
| 2026-05-05 | Planned: Student Profiles + Scoring + Leaderboard | Planned | Comprehensive plan saved in `implementation_plan.md`. Covers Phase 1–5: DB migration, student admin CRUD, article scoring form, public leaderboard, author profile pages, and student self-view at /profile. NEXT STEP: Execute Phase 1 migration SQL, then build Phase 2 server layer. |
| 2026-05-05 | Updated architecture for student portal + public portal + offline workflow | Complete | Added auth model, portal split, offline submission context, and leaderboard visibility rules to `plan.md`. |

