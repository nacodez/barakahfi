#!/usr/bin/env bash
# Read-only fact check for /levelup. It changes nothing.
# Exit 0 = facts collected. Exit 1 = a FAILED line was printed: do not invent a task.
set -u

root=$(git rev-parse --show-toplevel 2>/dev/null) || {
  echo "FAILED: not inside a git repository. Open the barakahfi folder and run /levelup there."
  echo "RESULT: FAILED"
  exit 1
}
cd "$root" || exit 1

failed=0
fail() { echo "FAILED: $1"; failed=1; }
warn() { echo "WARN: $1"; }
# Print a field from a package.json without needing jq.
field() { node -p "try{const v=require('./$1').$2;v===undefined?'':(typeof v==='object'?JSON.stringify(v):v)}catch(e){''}" 2>/dev/null; }

echo "== REPO"
echo "folder: $root"
remote=$(git remote get-url origin 2>/dev/null || true)
case "$remote" in
  *barakahfi*) echo "remote: $remote" ;;
  *) fail "git remote 'origin' is '${remote:-none}', which is not the barakahfi repo" ;;
esac
echo "branch: $(git branch --show-current)"
echo "commit: $(git rev-parse --short HEAD 2>/dev/null) $(git log -1 --format=%s 2>/dev/null)"

if git fetch --quiet origin 2>/dev/null; then
  behind=$(git rev-list --count HEAD..origin/main 2>/dev/null || echo "?")
  ahead=$(git rev-list --count origin/main..HEAD 2>/dev/null || echo "?")
  echo "vs origin/main: $behind commits behind, $ahead ahead"
  [ "$behind" != "0" ] && [ "$behind" != "?" ] && warn "this branch is $behind commits behind origin/main (git pull or merge main first)"
else
  warn "could not reach GitHub, so remote state is unknown"
fi

changed=$(git status --porcelain | wc -l | tr -d ' ')
echo "uncommitted files: $changed"
git status --porcelain | head -15 | sed 's/^/  /'
[ "$changed" != "0" ] && warn "$changed uncommitted files; they are real work in progress, not yet in git history"

echo
echo "== REQUIRED FILES"
for f in package.json pnpm-workspace.yaml .nvmrc apps/api/package.json apps/web/package.json \
         docs/ROADMAP.md; do
  if [ -s "$f" ]; then echo "ok: $f"; else fail "missing or empty: $f"; fi
done

echo
echo "== TOOLING"
echo "packageManager: $(field package.json packageManager)"
echo "node (.nvmrc): $(tr -d '[:space:]' < .nvmrc 2>/dev/null)"
for p in apps/*/package.json packages/*/package.json; do
  [ -f "$p" ] && echo "workspace: $(field "$p" name)  ($(dirname "$p"))"
done

echo
echo "== ALREADY EXISTS (never ask to create these; test or improve them)"
find . -maxdepth 4 \( -name node_modules -o -name .git -o -name .next -o -name .open-next \) -prune -o \
  -type f \( -name 'Dockerfile*' -o -name 'docker-compose*.yml' -o -name 'render.yaml' -o -name 'wrangler.jsonc' \
  -o -name '.dockerignore' \) -print 2>/dev/null | sort | while read -r f; do
  if git ls-files --error-unmatch "$f" >/dev/null 2>&1; then s="tracked"; else s="NOT tracked yet"; fi
  echo "file: ${f#./} ($s)"
done
ls .github/workflows 2>/dev/null | sed 's/^/workflow: /'
for p in apps/api/package.json apps/web/package.json; do
  deps=$(node -p "const j=require('./$p');Object.keys({...j.dependencies,...j.devDependencies}).filter(n=>/sentry|pino|ioredis|throttler|redis|prisma|socket\.io|argon2|opennext|wrangler/.test(n)).join(', ')" 2>/dev/null)
  echo "deps in $p: $deps"
done

echo
echo "== ROADMAP (docs/ROADMAP.md)"
if [ -s docs/ROADMAP.md ]; then
  done_n=$(grep -c '^- \[x\]' docs/ROADMAP.md); todo_n=$(grep -c '^- \[ \]' docs/ROADMAP.md)
  echo "ticked: $done_n  open: $todo_n"
  grep -n '^- \[ \]' docs/ROADMAP.md | head -3 | sed 's/^/next: line /'
  [ "$todo_n" = "0" ] && warn "no open items in ROADMAP.md; add the next gaps to it before planning"
  # Completed days are rows like "| 2026-12-02 | task | evidence |" in the Log table.
  since=$(date -v-6d +%Y-%m-%d 2>/dev/null || date -d '6 days ago' +%Y-%m-%d)
  log_total=$(grep -cE '^\| 20[0-9]{2}-[0-9]{2}-[0-9]{2} \|' docs/ROADMAP.md)
  log_week=$(grep -E '^\| 20[0-9]{2}-[0-9]{2}-[0-9]{2} \|' docs/ROADMAP.md | awk -F'|' -v s="$since" '{gsub(/ /,"",$2); if ($2>=s) n++} END{print n+0}')
  log_last=$(grep -E '^\| 20[0-9]{2}-[0-9]{2}-[0-9]{2} \|' docs/ROADMAP.md | awk -F'|' '{gsub(/ /,"",$2); print $2}' | sort | tail -1)
  echo "log: $log_total finished tasks in total, $log_week in the last 7 days, last on ${log_last:-never}"
  today=$(date +%Y-%m-%d)
  echo "today: $today"
  # Missed days: today minus the last FINISHED task in the Log. Docs-only commits do not count.
  last_commit=$(git log -1 --format=%cd --date=short origin/main 2>/dev/null || git log -1 --format=%cd --date=short)
  latest="${log_last:-$last_commit}"
  to_s() { date -j -f %Y-%m-%d "$1" +%s 2>/dev/null || date -d "$1" +%s; }
  gap=$(( ( $(to_s "$today") - $(to_s "$latest") ) / 86400 ))
  echo "last finished task: $latest (last commit on main: $last_commit)"
  if [ "$gap" -ge 2 ]; then
    echo "MISSED: $gap days since the last finished task ($latest)"
  else
    echo "missed days: none"
  fi
fi

echo
echo "== LAST COMMITS"
git log -10 --format='%h %ad %s' --date=short 2>/dev/null

echo
if [ "$failed" = "1" ]; then
  echo "RESULT: FAILED (do not invent a task)"
  exit 1
fi
echo "RESULT: OK"
