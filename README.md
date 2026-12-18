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

The operations panel at `/admin` redirects to `/admin/login` until an administrator signs in.

Live editing uses **Firebase Authentication** so Firestore security rules can verify the administrator:

1. In the Firebase Console, open **Authentication → Sign-in method** and enable **Email/Password**.
2. Under **Authentication → Users**, create an account for each administrator.
3. Copy the new user's UID and create a Firestore document at `admins/{uid}`:

   ```text
   admins/{firebase-auth-user-id}
     active: true
     createdAt: <server timestamp>
   ```

4. Sign in at `/admin/login` with that email and password.

Only accounts with an active `admins/{uid}` record can save changes. Without one, the panel opens in **preview mode**: sample records are shown and all save, edit and delete actions are disabled.

The legacy `ADMIN_EMAIL` / `ADMIN_PASSWORD` values in `.env.local` are still accepted as a client-side preview gate (they are hashed into `NEXT_PUBLIC_ADMIN_EMAIL` and `NEXT_PUBLIC_ADMIN_PASSWORD_HASH` by `npm run admin:sync`), but they do **not** grant live write access.

Because this project uses static export (`output: "export"`), the login screen is client-side. Firestore rules are the real security boundary.

## Firebase setup

Copy `.env.example` to `.env.local` and add the project Firebase web configuration.

Deploy the Firestore rules whenever they change:

```bash
firebase deploy --only firestore:rules --project <your-firebase-project-id>
```

If you have not linked a project yet, run `firebase use --add` once, or paste the contents of `firestore.rules` into **Firestore → Rules** in the Firebase Console and publish.

The rules allow the public website to read packages, destinations, vehicles and the editable marketing images. Writes require an active administrator. Enquiries can be created anonymously by the public forms.

## Editing website content

Everything on the public website can be managed from `/admin` after signing in with a Firebase administrator account:

- **Packages** — create packages, edit prices, itinerary, inclusions, gallery images and publication status. New packages open at `/packages/view?slug=...`; packages included in the original catalogue keep their pretty URLs.
- **Destinations** — edit text, highlights, photos and publication status.
- **Vehicles** — edit fleet details, photos, status and internal driver notes.
- **Site Images** — every homepage and information-page image that is not part of a package, destination or vehicle record, labelled by the section it appears in.
- **Bookings** — create a manual booking by entering the customer's enquiry number (`ENQ-XXXXXX`). Customer details and the requested trip load automatically; then set the package, vehicle, travel date and agreed price before saving. Existing bookings can be edited or deleted.
- **Enquiries, tours, customers and settings** — existing record editors, also backed by Firestore.

Images are entered as URLs or paths only - for example `https://example.com/photo.jpg` or `/images/hero/hero-kashmir.jpg`. No file upload or Firebase Storage bucket is required.

### Adding a new image

Images stay in the repository, so adding one needs a deploy (Firebase Storage uploads require a paid Blaze plan with a payment method):

1. Save the file under `public/images/<section>/`, for example `public/images/hero/hero-new.jpg`.
2. Run `npm run images:list`. It prints every image that exists and writes `public/images-manifest.json`.
3. `npm run build` and deploy. The manifest is generated automatically during `npm run dev` and `npm run build`.
4. In `/admin` → **Site Images**, pick the file from the "Use an image already on the website" dropdown, or paste the path. The **Copy path** button copies it for reuse in a package, destination or vehicle record.

Public pages read the live Firestore records on load and fall back to the bundled catalogue in `src/data/travel.ts` when Firebase is unavailable.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
