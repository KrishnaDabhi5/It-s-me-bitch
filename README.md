# Krishna Dabhi: Personal Brand & Client Acquisition Website

Next.js (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion

## Run locally
```bash
npm install
cp .env.example .env.local   # then add your Web3Forms key
npm run dev
```

## Make the contact form deliver to your inbox
1. Go to https://web3forms.com, enter the email where you want enquiries delivered, and copy the access key they email you.
2. Locally: put it in `.env.local` as `NEXT_PUBLIC_WEB3FORMS_KEY=...`
3. On Vercel: Project → Settings → Environment Variables → add `NEXT_PUBLIC_WEB3FORMS_KEY` plus `NEXT_PUBLIC_CONTACT_EMAIL` (the public contact email shown on the site) and `NEXT_PUBLIC_SITE_URL` (your final URL), then redeploy.

Until a key is set, the form opens a pre-filled email draft instead, so no enquiry is lost.

## Deploy
Import the GitHub repo at https://vercel.com/new. No other settings are needed.

## Where to edit things
All copy, prices, contact details and FAQs live in `src/data/site.ts`.
