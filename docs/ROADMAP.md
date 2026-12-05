# Roadmap

One list of what is done and what comes next. `/levelup` reads this file and the facts from `scripts/levelup-check.sh` to pick each day's 30-minute task.

A box is ticked only when the repo shows the evidence (a commit or a file). Open it in the GitHub app to read it on your phone.

## Current task

- Date: none yet
- Task: run `/levelup` in Claude Code to get today's task
- Done when: set by `/levelup`

## Next up (in this order, each one builds on the one before)

- [ ] Commit the web Dockerfile and `next.config.ts` change (written, check that the image builds and runs first)
- [ ] Merge the Cloudflare setup pull request (branch `feat/cloudflare-web`)
- [ ] Deploy the API, slice 1: Neon database and migrations
- [ ] Deploy the API, slice 2: Render service built from `apps/api/Dockerfile`
- [ ] Deploy the API, slice 3: environment variables and the health check on Render
- [ ] Point the web build at the API (`API_URL`, `NEXT_PUBLIC_WS_URL`), redeploy, sign in on the live site
- [ ] Sentry for the API (works without a `SENTRY_DSN`, so it does nothing until one is set)
- [ ] Redis-backed throttler, so rate limits hold across several API instances
- [ ] Redis service in CI and an integration test for the Redis cache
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
- [x] API Dockerfile, built and run against local Postgres and Redis (pull request 1, see `docs/PRODUCTION_READINESS.md`)
- [x] Structured request logging with pino and request ids (pull request 2)
- [x] CI seeds the database and the end-to-end tests pass (pull request 2)
- [x] Web app live as a frontend preview on Cloudflare Workers (sign-in needs the API)

## Log (one row per finished task, added by `/levelup`)

| Date       | Task                                         | Evidence |
| ---------- | -------------------------------------------- | -------- |
| 2026-11-25 | Redis price cache and the API Dockerfile     | f36dd65  |
| 2026-11-30 | Structured request logging with pino         | 55bce91  |
| 2026-11-30 | CI seeds the database, end-to-end tests pass | 55bce91  |
| 2026-12-01 | Cloudflare Workers setup for the web app     | 590478d  |
