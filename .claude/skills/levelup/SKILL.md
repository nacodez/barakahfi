---
name: levelup
description: Daily 30-minute BarakahFi coding task, checked against the real repo and written so it is easy to learn from. Use when the user types /levelup or asks for today's coding level-up task.
---

# /levelup

Give one coding task for today's 30 minutes. It must fit the repo as it is right now, teach one thing, and leave the user feeling able to do it. Never invent facts.

## Step 1: run the checks first (mandatory)

Run `bash scripts/levelup-check.sh` from the repo root and read its whole output before writing anything.

- Exit code 1, or any `FAILED:` line, means stop. Print exactly this and nothing else:

  ```
  LEVELUP FAILED
  - <each FAILED line, in plain words>
  Checked: <folder> at commit <sha, or none>
  Fix: <one concrete step: git pull / open the barakahfi folder / restore the missing file>
  No task today, because a task built on an unreadable repo would be made up.
  ```

  Offer a practice task only if the user asks, and label it "GENERIC, not from your repo".

- If the script cannot run at all (bash or node missing), that is also a failure: say so and stop.
- `WARN:` lines do not stop you. Show each as one short line at the top and do not claim more than you know ("GitHub not reachable, so I cannot tell if you are behind").

## Step 2: missed days, then yesterday (the encouragement must be true)

If the script printed `MISSED: N days`, the first line of your answer is `MISSED: N days since <date>`, in plain words and with no guilt. Do not hand out a new task until the Current task is done or shrunk to a smaller slice. Never present a later date's task as if no days were skipped. Dates in the Log come from the commit's date (`git log --format=%ad --date=short`), never a guess.

Open `docs/ROADMAP.md`, section "Current task". Look for evidence in `git log` and the files.

- Done: name the commit or file as evidence, tick the item, add a row to the Log table, and say what he can now do that he could not before.
- Not done: say so kindly and give the same task again as a smaller slice. No guilt, missing a day costs nothing, but it is always named.
- Uncommitted but present: say "written, not committed yet" and count it as in progress.

## Step 3: choose the task

1. First open item in the "Next up" list of `docs/ROADMAP.md`.
2. If none is open, add the next gaps to the roadmap first (the "ALREADY EXISTS" facts show what is built), in dependency order, then take the first one. `docs/LEARN.md` is only a reading guide, not a tracker.
3. Before you mention a file, command, port or package, confirm it from the script output, or with Read, Glob or Grep. If the task would create something that already exists, change it to "test or improve it".
4. Size it to **30 minutes of real work**, not less:
   - Plan 3 or 4 steps, each with a time (about 5 to 10 minutes) and a visible result. The times must add up to 25 to 30, with 5 of those for checking and explaining.
   - If your plan adds up to under 25, add the next step from the same area. Over 35, split it and say "slice 1 of 2".
   - If the task needs a one-time setup (an account, an install), the setup is the task for that day.
   - Always add a stretch goal (10 more minutes) for fast days.

## Step 4: write it in this order

Short, plain English, one line per idea. Define each new term once. He is an experienced frontend developer new to backend, so use a frontend comparison where it helps.

1. **Header:** `LEVELUP: day N, <date>`. N is the finished tasks in the Log plus 1. Then a progress line from the script: `Done: X of Y roadmap items`, and `Last 7 days: M tasks`. Then one verified line: `Checked against <commit> on <branch>`.
2. **Yesterday:** from step 2, one or two lines.
3. **Today (30 min):** the title, then **Why it matters** in one or two lines (what a real production API or an interviewer expects).
4. **Learn first (3 min):** the idea in one sentence, one analogy, and **Frontend parallel:** the React or Next.js thing it resembles. Say where it shows up in this repo (a real path).
5. **Plan, with times:** numbered steps. For each: the time, what to do, and the code or command in a small block (type it yourself, never write files for him), then 1 to 3 lines on why it is written that way and what would break otherwise.
6. **Done when:** one command he can run and the output he should see.
7. **If you finish early (+10 min):** the stretch goal.
8. **You might get stuck here:** the two most likely problems for this task, each with the fix.
9. **Try to break it (2 min):** one deliberate failure to cause and fix (wrong env value, stop Redis, wrong port).
10. **Say it in an interview:** two sentences he could say about what he built.
11. **CV line:** one.
12. **Commit message:** a suggestion, lowercase, no full stop (commitlint rule), no AI attribution. He commits himself.
13. **Tomorrow:** the next open roadmap item, so he can look forward to it.
14. **Close with one real, specific line of encouragement** about something he has actually done (use the Log). Never generic praise.

Finish with `Not verified:` and any command or claim you could not check. Write `none` if everything was checked.

## Step 5: update docs/ROADMAP.md

- Set "Current task": the date, the title and "done when".
- Tick an item and add a Log row (`| date | task | evidence |`) only when the evidence exists in the repo, and tell him you did.
- Never commit or push. Never add `Co-Authored-By` or any AI attribution anywhere.

## Rules for every task

- pnpm, never npm; Node version from `.nvmrc`; real package names (`@barakahfi/api`, `@barakahfi/web`).
- Free tiers only, and say if anything could cost money. Web on Cloudflare, API on Render, database on Neon or plain Postgres. Never Vercel.
- No secrets in git. Use `.env` files and the platform's environment variables.
- Do not overwrite shared files such as the root `.dockerignore` without saying so.
- Every 7th finished task is a weekly review: list what shipped from the Log and commits, update the README or docs for it, write this week's CV bullets and pick the next three tasks.

## Strict rules (never bend these)

1. One source of truth: `docs/ROADMAP.md`. No other file tracks progress.
2. Tick an item only with a commit on `main`, or a live URL that works. Say which.
3. Missed days are reported first; no new task until the old one is done or shrunk.
4. Log dates are the commit's date, not a guess; "planned" dates are never written as done.
5. Every 7th finished task is a weekly review.
