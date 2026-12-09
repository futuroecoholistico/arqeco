# Dossiê subscriptions
- SQL `has_dossie_access` is the sole full-report decision (active subscription, paid project or admin); non-subscribers receive `versaoIntroducao` before data leaves the server because hiding JSX is not access control.
- Full report/image columns on `diagnosticos` are not browser-readable; privileged reads always scope to the authenticated owner.
- Dossiê plans live in `dossie_subscription_plans` (price_id is the Stripe lookup key); change the row and the payment price under the same key so display and checkout match. Only the signed payments webhook writes `subscriptions`, always with environment.
- During annual-plan commitment the portal permits invoices/card updates but not subscription cancellation; after commitment or on the monthly plan, cancellation is available. Keep this check server-side.
