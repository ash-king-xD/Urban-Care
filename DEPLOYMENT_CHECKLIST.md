# Netlify deployment checklist

- [ ] Push the complete project to GitHub.
- [ ] Import the repository into Netlify.
- [ ] Confirm build command `npm run build` and publish directory `dist`.
- [ ] Deploy with demo mode first.
- [ ] Open the deployed URL and test Client, Worker and Admin demo portals.
- [ ] For live persistence, create external PostgreSQL and set `DEMO_MODE=false`, `DATABASE_URL`, `JWT_SECRET`, `NODE_ENV=production`.
- [ ] Generate Prisma Client and commit migrations.
- [ ] Provision the first administrator securely; never allow public ADMIN registration.
- [ ] Connect frontend forms and dashboards to live endpoints before claiming production readiness.
- [ ] Configure real identity-document storage, payment provider, notifications, monitoring and backups before accepting real users.
