# Roadmap

One list of what is done and what comes next. `/levelup` reads this file and the facts from `scripts/levelup-check.sh` to pick each day's 30-minute task.

A box is ticked only when the repo shows the evidence (a commit or a file). Open it in the GitHub app to read it on your phone.

## Current task

- Date: 2026-12-13
- Task: Sentry for the API, slice 2 of 2 (create a free Sentry project, set `SENTRY_DSN` on Render only, add a temporary route that throws, confirm the error appears in Sentry, then remove the route)
- Done when: a test error from the live API shows up in the Sentry dashboard and the temporary route is deleted

## Next up (in this order, each one builds on the one before)

- [ ] Sentry for the API (works without a `SENTRY_DSN`, so it does nothing until one is set)
- [ ] Redis-backed throttler, so rate limits hold across several API instances
- [ ] Stampede protection around the price provider call
- [ ] Paginate every list endpoint, not only transactions
- [ ] Email verification and password reset
- [ ] k6 load test on the key endpoints
- [ ] Neon backup and a tested restore
- [ ] Replace the placeholder screening data with a licensed provider behind `FinancialDataProvider`
- [ ] Real secrets from a secret manager, rotated
- [ ] Portfolio: swap the BarakahFi card to a dashboard screenshot and drop "sign-in coming soon"

## Done

- [x] Auth, accounts, transactions, budgets, reports
- [x] Portfolio, halal screener, zakat calculator, live prices and WebSocket updates
- [x] Redis price cache and `/health` reporting Redis (pull request 1)
- [x] API Dockerfile, built and run against local Postgres and Redis (pull request 1, design notes in `docs/LEARN.md` section 10)
- [x] Structured request logging with pino and request ids (pull request 2)
- [x] CI seeds the database and the end-to-end tests pass (pull request 2)
- [x] Web app live as a frontend preview on Cloudflare Workers (sign-in needs the API)
- [x] Web Dockerfile and `next.config.ts` committed (590478d); image build and run not re-checked by `/levelup`
- [x] Cloudflare setup pull request merged (a192bb8, pull request 3)
- [x] Redis service in CI and an integration test for the Redis cache (2723717, merged in 2a88dbe, pull request 4; CI ran the 3 cache tests against Redis)
- [x] Deploy the API, slice 1: Neon project `my-first-project` (production branch), 3 migrations applied, `migrate status` reports up to date (checked from terminal output, no repo file)
- [x] Deploy the API, slices 2 and 3: Render service `barakahfi-api` built from `apps/api/Dockerfile`, env vars and health check set; `GET https://barakahfi-api.onrender.com/api/v1/health` returned `status: ok`, `db: up`, `redis: disabled` (checked with curl, no commit)
- [x] Point the web build at the API: web built with `API_URL` and `NEXT_PUBLIC_WS_URL` set at build time and redeployed from the terminal; `/api/v1/health` through `barakahfi.nazikdigital.workers.dev` returns `status: ok`, and sign-in works on the live site (checked by hand, no commit)
- [x] Cloudflare Builds: the web app deploys from GitHub on every push to `main` (8f76ac9, Cloudflare deployment 0dfcb10f built from `main` in 2m 1s; root `apps/web`, build variables `API_URL`, `NEXT_PUBLIC_WS_URL`, `NODE_VERSION`)

## Log (one row per finished task, added by `/levelup`)

| Date       | Task                                                      | Evidence                                         |
| ---------- | --------------------------------------------------------- | ------------------------------------------------ |
| 2026-11-25 | Redis price cache and the API Dockerfile                  | f36dd65                                          |
| 2026-11-30 | Structured request logging with pino                      | 55bce91                                          |
| 2026-11-30 | CI seeds the database, end-to-end tests pass              | 55bce91                                          |
| 2026-12-01 | Cloudflare Workers setup for the web app                  | 590478d                                          |
| 2026-12-05 | Web Dockerfile committed, Cloudflare pull request merged  | 590478d, a192bb8                                 |
| 2026-12-05 | Deploy the API, slice 1: Neon database and migrations     | terminal output of `migrate status` (no commit)  |
| 2026-12-06 | Redis service in CI and Redis cache integration test      | 2723717, 2a88dbe                                 |
| 2026-12-06 | Deploy the API, slices 2 and 3: Render service and health | live `/api/v1/health` returned ok (no commit)    |
| 2026-12-06 | Point the web build at the API, sign in on the live site  | live site health and sign-in checked (no commit) |
| 2026-12-07 | Cloudflare Builds: web deploys on push to `main`          | 8f76ac9, Cloudflare deployment 0dfcb10f          |
| 2026-12-13 | Sentry for the API, slice 1: optional `@sentry/nestjs`    | ca20211                                          |
