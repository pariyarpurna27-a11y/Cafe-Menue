# Cafe Menu — Customer Menu and Owner PWA

## Routes
- Customer menu: `/` (redirects to `customer.html`) or `/customer.html`
- Owner dashboard: `/owner.html`

## Deploy on Vercel
Upload/commit the contents of this folder to the root of the existing GitHub repository connected to Vercel. Keep the existing project settings and deploy from the same branch.

## Install the owner dashboard on Android
1. Open `https://YOUR-DOMAIN/owner.html` in Chrome.
2. Use Chrome menu → Install app (or Add to Home screen).

## Important limitation
The current customer and owner pages store data in browser `localStorage`. That storage is local to each browser/device; it is not a shared online database. Customer orders or owner changes will not automatically synchronize between different phones until a shared backend/database is added.
