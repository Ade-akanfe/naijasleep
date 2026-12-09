This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
#then build using
pnpm run build
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx` or `app/page.jsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Paystack card setup

Apply `database/migrations/20261128220000_paystack_billing.sql` to create the
payment-specific tables and server-side functions. It does not modify the
shared `profiles` table. Configure `PAYSTACK_SECRET_KEY`,
`SUPABASE_SERVICE_ROLE_KEY`, and `PAYSTACK_TOKEN_ENCRYPTION_KEY` in local and
deployment environments. The encryption key must be a stable, base64-encoded
32-byte key. Generate one with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

Keep the key private and do not rotate it without re-encrypting saved
authorizations. Paystack authorization codes are stored encrypted; only masked
card metadata is returned to the account and admin interfaces. Configure the
Paystack webhook URL as `/api/paystack/webhook` and subscribe it to
`charge.success` and `charge.failed` events.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
