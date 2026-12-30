# Elshadai Community Tourism

React frontend for El-Shadai Community Tourism.

## Run locally

Install dependencies and start the Vite development server:

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
```

Production files are generated in `dist/`.

## Email enquiries with Resend

The enquiry form calls the Vercel serverless function in `api/enquiry.js`. The Resend API key is only read by that server function; never put it in a `VITE_*` variable or commit it to Git.

Set these environment variables in Vercel for the environments you use:

- `RESEND_API_KEY`: a current Resend API key. Keep it server-side and rotate any key that has been shared in chat.
- `RESEND_TEMPLATE_ID`: the published Resend template ID. The current template is `3232e15e-10b1-4970-84d9-46f470b59f2d` (`Visit Enquiry Notification`).
- `RESEND_FROM_EMAIL`: use a sender on a domain verified in Resend for normal delivery. For a one-account test, use `Resend <onboarding@resend.dev>`; Resend limits this sender to your own account email.
- `ENQUIRY_TO_EMAIL`: the inbox where the team should receive enquiries.

For local testing with the Vercel function, copy `.env.example` to the ignored `.env.local`, add the values, and run `npx vercel dev`. The plain Vite server does not run `api/enquiry.js`; use the WhatsApp option there or run Vercel's local development command.

The published Resend template is ready. Vercel currently uses Resend's restricted test sender for the account owner's inbox; verify a custom sender domain and update the sender and recipient before accepting public enquiries. After adding or changing Vercel environment variables, redeploy the site. The form also offers WhatsApp as an alternative contact method.
