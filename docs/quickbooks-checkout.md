# QuickBooks checkout status

The cart currently saves product IDs in the browser and displays published fees for
review. **Payment collection, QuickBooks OAuth, payment processing, durable orders,
and checkout are not implemented.** The checkout button is intentionally disabled;
setting environment variables will not enable it. Do not enter or send card details
through this app in its current state.

The owner requested embedded QuickBooks Payments and an existing Intuit developer
app is available. A production integration still needs:

1. A PCI-scoped security review of the embedded card-entry/tokenization approach,
   HTTPS, provider-approved integration and an Intuit Payments-enabled account.
   Tokenizing in the browser does not by itself prove PCI compliance.
2. A confidential OAuth 2.0 authorization and reconnection flow for the Payments
   scope, plus durable encrypted server-side storage and concurrency-safe rotation of
   refresh tokens. Never expose client secrets or OAuth tokens to the browser.
3. Server-side catalog validation and price calculation, a durable order record,
   idempotent charge requests and reconciliation for uncertain outcomes, plus a
   tested way to handle declines, failures, refunds, and order fulfillment.
4. Confirmation of taxes, government fees, discounts, overlapping services,
   package rebate eligibility, and the exact accounting/receipt workflow. Package
   prices are now derived from the Oct 2026 Ancillary Services Price List (see
   `docs/pricing.md`), but cart amounts are still estimates and must not be used as
   an authoritative payment amount.
5. End-to-end testing against the correct Intuit sandbox and production review.

Typical deployment configuration for that *future* implementation will include an
Intuit client ID and client secret, an approved OAuth redirect URI and environment,
plus connection information for a durable database and an encryption key. Their
exact variable names depend on the implementation. No QuickBooks environment
variables are currently consumed by this project, so there are no payment secrets
to add to Vercel yet. Never put secrets in `VITE_` variables or commit them.

Intuit references:
- https://developer.intuit.com/app/developer/qbpayments/docs/develop/authentication-and-authorization/oauth-2.0
- https://developer.intuit.com/docs/api/payments/tokens
