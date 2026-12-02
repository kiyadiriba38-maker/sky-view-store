# Sky View Store

A futuristic, mobile-responsive marketplace for Ethiopia, built with Next.js 16, React 19, Payload CMS 3, and PostgreSQL.

## Marketplace features

- Responsive storefront with search, categories, filters, sorting, deals, and product comparison
- Product detail pages, product galleries, variants, stock information, and customer reviews
- Customer registration and sign-in, account pages, notifications, and order history
- Simulated cart and checkout flow; no real payment is collected
- Seller applications, seller workspace, product submissions, and moderation workflows
- Admin workspace for orders, seller applications, listing moderation, reports, and audit history
- English, Amharic, and Afaan Oromo storefront languages
- Ethiopian Birr (ETB) as the storefront currency
- Demo catalogue and reviews are marked as demo content and excluded from real seller reputation and revenue reporting

## Important launch safeguards

- **Payments:** checkout is simulated. Live payment processing is not enabled.
- **Google sign-in:** requires a Google Web OAuth client ID. See [Google sign-in setup](docs/google-sign-in-setup.md).
- **Email:** without an SMTP provider, Payload writes email messages to the service console. Configure a provider before relying on email notifications.
- **Seller moderation:** keep `LISTING_MODERATOR_EMAIL` unset until a responsible adult store administrator is designated. Seller listings remain unpublished until policy review.
- **Media:** Render's ephemeral filesystem is not durable storage. Configure Vercel Blob or S3-compatible object storage before relying on uploaded media in production.

### Neon Object Storage on Render

The Neon project is in `aws-us-east-1`. The production and preview branches each have a public-read bucket named `sky-view-product-media`. Configure the matching branch-specific S3 credentials on each Render service; never share a preview credential with production.

Set these Render environment variables (use the endpoint and credentials for that service's Neon branch):

```dotenv
STORAGE_PROVIDER=s3
S3_BUCKET=sky-view-product-media
S3_ENDPOINT=https://<branch-id>.storage.<neon-proxy-host>
S3_REGION=us-east-1
S3_ACCESS_KEY_ID=<branch-scoped-Neon-storage-credential-id>
S3_SECRET_ACCESS_KEY=<branch-scoped-Neon-storage-secret>
NEXT_PUBLIC_STORAGE_URL=<S3_ENDPOINT>/sky-view-product-media
BUCKET_PREFIX=sky-view-store
```

The production bucket is attached to Neon branch `production`; the preview bucket is attached to `sky-view-marketplace-dev`. The S3 endpoint must match the same branch as the credential. The bucket is public-read so uploaded product images can load in storefront pages; only the server receives write credentials. Do not commit credentials or paste them into source files.
- **Production:** keep the feature branch preview separate from the production service until browser-based checkout, account, admin, and moderation flows have been tested and all required providers are configured.

## Local development

Requirements: Node.js 24+ and pnpm.

1. Install dependencies:

   ```bash
   pnpm install --frozen-lockfile
   ```

2. Create `.env.local` using [`.env.example`](.env.example). Configure a PostgreSQL database and unique values for `PAYLOAD_SECRET` and `PREVIEW_SECRET`.

3. Start the development server:

   ```bash
   pnpm dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

## Build and quality checks

The production build runs database migrations, generates Payload types, checks TypeScript, runs ESLint, and compiles Next.js:

```bash
pnpm run build
```

The GitHub Actions workflow `.github/workflows/marketplace-checks.yml` runs the marketplace checks for pull requests.

## Demo catalogue

The isolated development database branch contains 25 demo categories, 1,000 demo products, and 2,000 demo reviews. Demo records are explicitly marked and must not be treated as real customer orders, seller performance, or revenue.

## Database seeding safety

- `pnpm seed` resets the connected database before seeding. It is blocked in production and requires the temporary `ALLOW_DATABASE_RESET=true` opt-in, plus a unique `SEED_ADMIN_EMAIL` and a strong `SEED_ADMIN_PASSWORD` (at least 16 characters). Use it only with a disposable development database.
- `pnpm seed:marketplace` adds or refreshes demo catalogue content without resetting the database. It is blocked in production and requires `ALLOW_DEMO_SEED=true` after confirming the development database connection.
- Never set either opt-in on the production service.

## First administrator setup

A responsible adult store owner must create the first administrator from a trusted machine connected to the intended database. The one-time command refuses to run without explicit confirmation, a unique email, and a strong password:

```bash
export ALLOW_ADMIN_BOOTSTRAP=true
export CONFIRM_ADMIN_BOOTSTRAP=CREATE_FIRST_ADMIN
export BOOTSTRAP_ADMIN_EMAIL=owner@example.com
export BOOTSTRAP_ADMIN_PASSWORD='replace-with-a-unique-password-of-16-or-more-characters'
pnpm bootstrap:admin
unset ALLOW_ADMIN_BOOTSTRAP CONFIRM_ADMIN_BOOTSTRAP BOOTSTRAP_ADMIN_EMAIL BOOTSTRAP_ADMIN_PASSWORD
```

Set these values only in the temporary shell environment for the command; do not commit them or leave them on the hosted service. The bootstrap command refuses to create another administrator once one already exists. After setup, sign in normally and set `LISTING_MODERATOR_EMAIL` to the responsible adult administrator's email if seller listing moderation is ready.

## Deployment

The project is deployed from the feature branch to the isolated Render preview service. Configure the environment values from [`.env.example`](.env.example) in the Render dashboard; do not commit secrets. Review the [Google sign-in setup](docs/google-sign-in-setup.md) for OAuth and adult-moderator setup.

The production Render service tracks `master`. Do not merge the feature branch or change the production service until the release checks and required account/provider setup are complete. Follow the [production release checklist](docs/production-release-checklist.md) before requesting release approval.
