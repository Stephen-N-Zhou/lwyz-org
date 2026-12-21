# Forbidden Bite order service

The restaurant site sends dish summaries and recommendation votes to the public Worker. The owner dashboard is at https://forbidden-bite-orders.localmonkey1.chatgpt.site/owner. Visitors need no account. The dashboard requires ChatGPT sign-in with the configured owner email.

## Data and privacy

Order summaries contain dish names, quantities, estimated prices and a pickup or delivery preference. No contact details, payment credentials or fulfillment requests are collected. Votes are editable in the same browser. Optional suggestions are visible only to the authorized owner. The dashboard refreshes every 15 seconds.

Community polls cover hot pot broth, dipping sauce, seasonal specials and table experiences. Each browser can update one vote per poll. Custom hot pot selections, including sauce ingredients, are included in the shared order summary.

## Maintenance

This directory is a source snapshot of the deployed Sites Worker. Changes here do not automatically deploy to Sites. Publish changes through the Sites project identified in `.openai/hosting.json`. Configure `OWNER_EMAIL` and `RATE_SECRET` as secret environment variables in Sites. Never commit their values.

With Node 24 or later, run `node scripts/build.mjs`, `node scripts/validate-artifact.mjs` and `node scripts/test.mjs` from this directory. The SQL migration lives in `drizzle/`. Update `catalog.json` when changing poll choices. The service uses the Sites D1 binding named `DB`.
