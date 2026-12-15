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
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Administrator login

The operations panel at `/admin` redirects to `/admin/login` until an administrator signs in. Local credentials are stored in `.env.local`:

```text
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=choose-a-strong-password
```

After editing `ADMIN_EMAIL` or `ADMIN_PASSWORD`, run:

```bash
npm run admin:sync
```

This updates `NEXT_PUBLIC_ADMIN_EMAIL` and the hashed `NEXT_PUBLIC_ADMIN_PASSWORD_HASH` used by the browser login form. Sessions are kept in `sessionStorage` for 8 hours and end when the tab is closed or the user signs out.

Because this project uses static export (`output: "export"`), this is a client-side gate for the admin interface, not a server-side security boundary. Protect real data with Firebase Authentication and Firestore rules as described below.

## Firebase and administrator access

Copy `.env.example` to `.env.local` and add the project Firebase web configuration.

Administrator access is controlled by the `admins/{uid}` Firestore document. Create it only in the Firebase Console or through a trusted server-side process:

```text
admins/{firebase-auth-user-id}
  active: true
  createdAt: <server timestamp>
```

Do not add role fields to a public customer profile. The client only checks this separate administrator record, and `firestore.rules` enforces the same restriction for reads and writes.

Deploy the rules with:

```bash
firebase deploy --only firestore:rules
```

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
