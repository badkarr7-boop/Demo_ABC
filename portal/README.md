This is a **B2B Company Portal** built with [Next.js](https://nextjs.org) and Tailwind CSS, integrating company data from the OpenCorporates API via server-side API routes.

## Getting Started

First, copy the environment file and optionally add your OpenCorporates API token:

```bash
cp .env.example .env
# edit .env and set OPEN_CORPORATES_API_TOKEN=...
```

Then run the development server:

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

Open the home page to search for companies. Click a result to view the company detail, including legal status, jurisdiction, type, and key dates.

Key routes:

- UI: `src/app/page.tsx` (search) and `src/app/company/[jurisdiction_code]/[company_number]/page.tsx`
- API proxy routes:
  - `GET /api/opencorporates/search?q=...&jurisdiction_code=...&current_status=...`
  - `GET /api/opencorporates/company/{jurisdiction_code}/{company_number}`

Implementation notes:

- All calls to OpenCorporates are performed server-side in API routes. The optional `OPEN_CORPORATES_API_TOKEN` is forwarded automatically when present.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
