#!/usr/bin/env bash
# Nightly DATA job only: regenerate the Malang snapshot after lelang ingest,
# and if it changed, commit that one file and push it fast-forward to main.
#
# This script must NEVER deploy. Rewritten 2026-12-18 after the old version
# turned out to be able to overwrite production with a stale, dirty checkout:
# it never pulled, it built whatever tree happened to be on the hub, and it
# deployed with --commit-dirty=true even when its push had failed.
#
# Production deploys have exactly one path: Joko builds clean origin/main and
# deploys to Cloudflare Pages (berkahkarya-site) with the scoped token in the
# Secure Vault, then verifies the served pages. No Cloudflare credentials
# live on this hub, and none should be added for this job.
#
# When a snapshot change lands on main, this script leaves a marker file and
# a DEPLOY-NEEDED log line. Joko checks that marker daily, deploys, and
# clears it. A missing marker means nothing is waiting.
set -euo pipefail

# Dedicated automation clone. Never point this at a human checkout:
# /home/openclaw/projects/1ai-berkahkarya-website holds uncommitted work and
# this script hard-aligns its repo to origin/main on every run.
REPO="${BK_AUTOMATION_REPO:-/home/openclaw/automation/1ai-berkahkarya-website}"
MARKER="${BK_DEPLOY_MARKER:-/home/openclaw/automation/bk-deploy-needed.json}"
LOG="${BK_REFRESH_LOG:-/tmp/bk-property-refresh.log}"
SNAPSHOT="public/data/malang-assets.json"
HUMAN_CHECKOUT="/home/openclaw/projects/1ai-berkahkarya-website"
STAMP=$(date -u +%Y-%m-%dT%H:%M:%SZ)

log() { echo "[$STAMP] $*" >> "$LOG"; }
die() { log "ERROR: $*"; echo "ERROR: $*" >&2; exit 1; }

# Guards before anything destructive happens.
[ "$REPO" != "$HUMAN_CHECKOUT" ] || die "refusing to run against the human checkout $HUMAN_CHECKOUT"
[ -d "$REPO/.git" ] || die "automation clone missing at $REPO"
cd "$REPO"
[ "$(git rev-parse --show-toplevel)" = "$REPO" ] || die "$REPO is not the top of its own git repo"

exec 9>/tmp/bk-property-refresh.lock
flock -n 9 || { log "another refresh running; skip"; exit 0; }

log "refresh start (data only, no deploy)"

# Start every run from exactly what GitHub has. The automation clone carries
# no work of its own, so discarding its local state is the point.
git fetch --prune origin >> "$LOG" 2>&1 || die "git fetch failed; not touching anything"
git checkout -q main >> "$LOG" 2>&1 || die "cannot check out main in automation clone"
git reset -q --hard origin/main
git clean -qfd
BASE=$(git rev-parse HEAD)
[ "$BASE" = "$(git rev-parse origin/main)" ] || die "automation clone is not aligned with origin/main"
log "aligned to origin/main ${BASE:0:7}"

hash_content() {
  python3 -c '
import json,sys
d=json.load(sys.stdin); d.pop("generatedAt",None)
print(json.dumps(d,sort_keys=True))
'
}
OLD_HASH=$(git show "HEAD:$SNAPSHOT" 2>/dev/null | hash_content || echo "")
OLD_HASH=${OLD_HASH//[[:space:]]/}

python3 scripts/generate-malang-assets.py >> "$LOG" 2>&1 || die "generator failed; aborting"
NEW_HASH=$(hash_content < "$SNAPSHOT")
NEW_HASH=${NEW_HASH//[[:space:]]/}

if [ "$OLD_HASH" = "$NEW_HASH" ]; then
  # Drop a timestamp-only rewrite so the clone stays clean.
  git checkout -q -- "$SNAPSHOT" 2>/dev/null || true
  log "snapshot content unchanged; skip"
  exit 0
fi

# Only the snapshot may change. Anything else means the generator or the
# clone did something unexpected, and that must not reach main.
CHANGED=$(git status --porcelain)
if [ "$CHANGED" != " M $SNAPSHOT" ]; then
  log "unexpected changes in automation clone:"
  echo "$CHANGED" >> "$LOG"
  die "more than the snapshot changed; refusing to commit"
fi

git add "$SNAPSHOT"
git -c user.name="berkahkarya automation" \
    -c user.email="automation@berkahkarya.org" \
    commit -q -m "chore(property): nightly Malang snapshot $STAMP" \
  || die "commit failed; aborting"
NEW=$(git rev-parse HEAD)

# Fast-forward only, and a rejection stops everything. The old script logged
# "push failed (deploy continues)" — that sentence is why this rewrite exists.
if ! git push origin HEAD:main >> "$LOG" 2>&1; then
  die "push rejected (main moved?); snapshot NOT on main, no deploy signal written"
fi

mkdir -p "$(dirname "$MARKER")"
cat > "$MARKER" <<EOF
{"commit": "$NEW", "previous": "$BASE", "pushed_at": "$STAMP", "reason": "nightly Malang snapshot changed", "deploy": "Joko deploys clean origin/main to Cloudflare Pages berkahkarya-site, verifies the served site, then deletes this marker"}
EOF
log "DEPLOY-NEEDED snapshot pushed ${BASE:0:7} -> ${NEW:0:7}; marker at $MARKER"
log "refresh done (pushed, deploy left to Joko)"
