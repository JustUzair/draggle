This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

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
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

# Stripe docs

[Stripe connect](https://dashboard.stripe.com/test/connect/accounts/overview)

- configuring test data for stripe connect
  [branding and misc settings](https://dashboard.stripe.com/test/settings/connect)

- how subs work in stripe
  [working of subs in stripe](https://docs.stripe.com/billing/subscriptions/overview)

- product catalog
  [catalog](https://dashboard.stripe.com/test/products?active=true)

- React stripe elements
  [stripe elements](https://docs.stripe.com/js/element/payment_element)

- Confirm Payment
  [confirm payment hook](https://docs.stripe.com/js/payment_intents/confirm_payment)

- Login to stripe cli to use localhost webhook

  ```bash
  stripe login -i
  ```

- Running a webhook locally

  ```bash
  stripe listen --forward-to localhost:3000/api/stripe/webhook
  ```

- Triggering payment success hook on local webhook node
  ```bash
  stripe trigger payment_intent.succeeded
  ```

# Prisma Dev CMD

- Generate schems frmo schema.prisma file
  ```bash
  bunx prisma generate
  ```
- Push changes to db
  ```bash
  bunx prisma db push
  ```
- See data in local prisma node
  ```bash
   bunx prisma studio
  ```
