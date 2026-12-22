# Urban Care — Smart Service Platform

A responsive service-marketplace demonstration built with React, TypeScript, Vite, Netlify Functions and PostgreSQL/Prisma.

## Included

- Public landing page with Monthly Services and Quick Repairs.
- Client, Worker and Admin demonstration portals.
- Demo booking creation and browser-local booking tracking.
- Netlify Functions for services, authentication, bookings and administration.
- PostgreSQL Prisma schema, service seed script and environment template.
- Responsive layouts and custom 2D vector-style CSS illustration.

## Run locally

Requirements: Node.js 20+ and npm.

```bash
npm install
cp .env.example .env
npm run dev
```

Open the Vite URL shown in the terminal. The default `DEMO_MODE=true` lets you use the demo portals without a database. Use the **Get started / Log in** buttons, then choose Client demo, Worker demo or Admin demo.

To test Netlify Functions locally:

```bash
npm run netlify:dev
```

## GitHub + Netlify deployment

1. Create a GitHub repository and push this entire folder.
2. In Netlify choose **Add new site → Import an existing project** and connect the repository.
3. Build command: `npm run build` (already configured in `netlify.toml`).
4. Publish directory: `dist` (already configured).
5. Deploy. The public site and Netlify Functions are deployed together.

### Demo deployment

Keep `DEMO_MODE=true` in Netlify environment variables (or leave it unset). The public site runs with sample dashboard data. Demo bookings are stored in the visitor's browser local storage and are not shared across visitors or devices. Demo approval/acceptance controls are explicitly illustrative and do not alter a production database.

### Live database deployment

For persistent accounts and records:

1. Create a PostgreSQL database with a provider such as Neon, Supabase Database, Railway or Render.
2. Set Netlify environment variables:
   - `DEMO_MODE=false`
   - `DATABASE_URL` = provider's PostgreSQL connection string (include SSL settings if required)
   - `JWT_SECRET` = a cryptographically random secret of at least 32 characters
   - `NODE_ENV=production`
3. Generate Prisma Client and apply migrations from a trusted local/CI environment:

```bash
npm run db:generate
npx prisma migrate dev --name init
npm run db:seed
```

Commit the generated `prisma/migrations` directory. For subsequent deploys, run `npm run db:migrate` as a deployment step or one-time release command. Netlify Functions are serverless; do not run a persistent Express server or long-lived Socket.io server in this deployment model.

4. Create an initial ADMIN user through a secure one-time seed/admin provisioning script before enabling the live admin portal. Do not make public self-registration grant the ADMIN role.

## Important implementation notes

- The default deployment is a portfolio/demo experience, not a production marketplace.
- The live function endpoints include database-backed registration/login, service listing, booking creation, role checks, worker acceptance with a conditional atomic update, booking status updates and admin verification endpoints.
- The current frontend demo portals use browser-local sample data. Connect the UI to the live endpoints and add a production admin provisioning workflow before handling real users.
- NID/document uploads, real-time Socket.io delivery, map/geolocation matching, payment-provider checkout, email/SMS delivery and production audit/reporting UI are not implemented. Do not collect real identity documents or payments in this demo.
- Configure HTTPS (Netlify provides it), a restrictive allowed-origin policy, secure secrets, database backups, logging and rate limiting before production use.
- The sample worker names, statistics, prices and reviews are illustrative. Confirm real pricing, policies and worker verification procedures before public launch.

## Project structure

```text
urban-care/
├── netlify/functions/     # Serverless API handlers
├── prisma/                # PostgreSQL schema and seed script
├── src/
│   ├── lib/               # Shared frontend data/types
│   ├── App.tsx             # Public site and role dashboards
│   ├── main.tsx            # React entry point
│   └── styles.css          # Responsive visual system
├── .env.example
├── netlify.toml
└── package.json
```

## Demo accounts

No password is needed for demo portals. Open Log in or Get started and select one of the three demo roles. Demo records are not real customer or worker information.
