# Stripe Transaction Redirect Automation

## What it does
- Listens to `Transaction` creation (`afterCreate` hook).
- Looks up currency and amount, then calls Stripe Checkout API to create a payment session.
- Builds success/cancel URLs embedding the `transactionId`.
- Returns the Stripe `url` (redirect link) alongside the created transaction; stores the Stripe session ID in `referenceNumber` when not already set.
- Logs and skips gracefully if Stripe credentials are missing or amounts are invalid.

## Configuration
- Required env vars:
  - `STRIPE_SECRET_KEY`: Stripe secret key.
  - `STRIPE_SUCCESS_URL`: Frontend success route (must allow query params `transactionId` and `session_id`).
  - `STRIPE_CANCEL_URL`: Frontend cancel route (must allow query param `transactionId`).
- Optional but recommended:
  - Ensure currencies exist in DB; falls back to `usd` if none found.

## How it works (step by step)
1) App boot calls `registerAutomations()` in `src/server.ts`.
2) `registerTransactionStripeRedirectWorkflow` adds an `afterCreate` hook to `Transaction`.
3) On `Transaction.create(...)`:
   - Loads currency code; default to `usd`.
   - Converts amount to cents and validates it's positive.
   - Posts to Stripe Checkout (`/v1/checkout/sessions`) with product name from `description` or the transaction ID.
   - On success:
     - Captures `session.url` as `paymentRedirectUrl` (available on the returned plain object).
     - Saves `session.id` into `referenceNumber` if it was empty.
4) Logs success or detailed errors via pino; does not throw to avoid breaking transaction creation.

## How to use
- Create a transaction through the existing API/flow.
- In the creation response, look for `paymentRedirectUrl` and redirect the user to that URL to complete payment.
- For already-created transactions, rerun creation with a new record; this automation only runs on `afterCreate`.

## Troubleshooting
- Missing redirect URL: check `STRIPE_SECRET_KEY` presence and amount > 0.
- Wrong currency: verify the `currencyId` on the transaction maps to a row with `currencyCode`.
- Stripe errors: consult server logs for the exact Stripe response text.
