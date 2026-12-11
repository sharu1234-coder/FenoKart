# FenoKart Storefront

Premium India-first e-commerce storefront.

## Current technology

- Next.js App Router
- TypeScript
- Tailwind CSS
- Lucide React

## Planned commerce backend

WordPress + WooCommerce.

## Catalogue

The master catalogue is maintained in `src/lib/catalog.ts`.

Current catalogue: 9 categories and 74 planned product types.

These are product types, not live supplier SKUs. Do not publish products before supplier, sample, stock, price, safety and fulfilment checks.

## Current website milestone

- Premium homepage foundation
- Responsive navigation
- Category search
- Nine category pages
- FenoKart brand colour foundation
- Custom 404 page
- SEO metadata foundation

## Not integrated yet

- WooCommerce
- Payments
- Supplier integrations
- Inventory synchronisation
- Customer accounts
- Orders and tracking
- Customer reviews

## Security requirements

- Never expose WooCommerce REST API secrets in browser code.
- Never put private API keys in NEXT_PUBLIC_ variables.
- Verify payment results server-side.
- Authenticate and deduplicate supplier/payment webhooks.
- Never publish fake reviews or unverified product claims.

## Development checks

```powershell
npm run lint
npx tsc --noEmit
npm run build
```
