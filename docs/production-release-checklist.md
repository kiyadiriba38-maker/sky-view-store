# Production release checklist

This checklist is the release gate for the Sky View Store marketplace. The feature-branch preview and the production service must remain separate until every required check is complete.

## Required owner configuration

- [ ] A responsible adult store owner has completed the one-time first-administrator bootstrap from a trusted machine.
- [ ] The bootstrap environment variables have been removed from the local shell after use.
- [ ] A responsible adult administrator has reviewed marketplace seller policies and is ready to moderate listings.
- [ ] Set `LISTING_MODERATOR_EMAIL` only after the designated adult administrator account is verified.
- [ ] Configure durable media storage with either Vercel Blob or S3-compatible storage. Do not rely on Render's ephemeral filesystem for production uploads.
- [ ] Configure Google Identity Services with the correct authorized JavaScript origins if Google sign-in is wanted.
- [ ] Configure SMTP and CallMeBot values together before setting `SEND_EMAIL_WHATSAPP=true`. Otherwise leave notifications disabled.
- [ ] Confirm the production database connection, migration plan, backup, and restore procedure.

## Preview acceptance tests

Run these on the deployed preview using real browser sessions and desktop/mobile viewports:

- [ ] Homepage, navigation, category browsing, search, filters, sorting, deals, and product comparison.
- [ ] Product detail pages, galleries, variants, stock states, and related products.
- [ ] Registration, email/password sign-in, sign-out, session persistence, and account pages.
- [ ] Google first-time sign-in and existing-account sign-in, if configured.
- [ ] Cart grouping, quantity changes, item removal, and cart persistence.
- [ ] Simulated checkout creates an order for the signed-in customer. Verify that no payment provider is contacted and that the order is marked demo.
- [ ] Stock is reserved on order creation and restored exactly once on cancellation.
- [ ] Customers cannot read another customer's orders or change order status, return decisions, or review verification fields.
- [ ] Return requests are limited to delivered orders owned by the signed-in customer.
- [ ] Genuine reviews require a completed non-demo purchase and only one verified review per customer/product.
- [ ] Seller applications remain pending until reviewed by the designated moderator.
- [ ] Seller listings remain drafts until policy review and publication by the designated moderator.
- [ ] Reports, notifications, moderation actions, and audit history work as expected.
- [ ] All pages are usable at narrow mobile widths; check keyboard navigation, labels, focus states, and accessible status messages.
- [ ] Demo products and reviews are clearly identified as sample content.

## Automated checks

- [ ] GitHub Actions typecheck and lint pass.
- [ ] Production build passes.
- [ ] Run `pnpm smoke:preview` against the latest deployed preview. It checks the homepage, security headers, health endpoint, Google nonce response, robots file, and sitemap.
- [ ] Review Render build and runtime logs for errors after deployment.
- [ ] Confirm the latest preview deploy corresponds to the intended feature-branch commit.

## Production release

- [ ] The store owner has accepted the preview and completed the browser tests above.
- [ ] Confirm no real payment processing is enabled; checkout remains simulated.
- [ ] Confirm production secrets and provider credentials are configured directly in Render, never in source control.
- [ ] Obtain explicit production release approval.
- [ ] Merge the feature branch only after approval, then deploy the production service as a separate operation.
- [ ] Verify production health, storefront, authentication, and logs after deployment.

## Known external dependencies

The codebase cannot complete owner-controlled tasks by itself: OAuth credentials, durable storage credentials, notification provider credentials, the adult moderator account, live browser acceptance, and production approval must be supplied or performed by the store owner.