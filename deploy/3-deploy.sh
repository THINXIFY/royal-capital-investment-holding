#!/usr/bin/env bash
# Builds the latest commit next to the running version, switches to it and
# returns to the previous one if it does not answer. Used for every update.
cd "$(dirname "$0")" && . ./config.sh
need_root
[ -s "$APP/shared/port" ] || die "Run 2-setup.sh first."
exec 9>"/run/lock/$SERVICE-deploy.lock"; flock -n 9 || die "Another deployment is running."
port=$(cat "$APP/shared/port")
release=$APP/releases/$(date -u +%Y%m%d-%H%M%S)
previous=$(readlink -f "$APP/current" 2>/dev/null || true)
trap '[ "$(readlink -f "$APP/current" 2>/dev/null)" = "$release" ] || rm -rf "$release"' EXIT

# Low priority and limited memory, so the build cannot disturb other projects.
as_app() {
  systemd-run --quiet --wait --pipe --collect -p User="$APP_USER" -p WorkingDirectory="$1" \
    -p MemoryMax=2500M -p CPUWeight=20 -p Nice=10 -p OOMScoreAdjust=900 \
    -E HOME="$APP" -E PATH="$APP/node/bin:/usr/bin:/bin" -E NEXT_TELEMETRY_DISABLED=1 \
    -E GIT_TERMINAL_PROMPT=0 "${@:2}"
}
as_app "$APP/releases" git clone --quiet --depth 1 --branch "$BRANCH" "$REPO" "$release"
ln -s "$APP/shared/production.env" "$release/.env.production.local"
as_app "$release" npm ci --include=dev --no-audit --no-fund
as_app "$release" npm run build

switch_to() { ln -sfn "$1" "$APP/current.new" && mv -T "$APP/current.new" "$APP/current" && systemctl restart "$SERVICE"; }
healthy() {
  for _ in $(seq 30); do
    curl -fsS -o /dev/null "http://127.0.0.1:$port/" 2>/dev/null && return 0
    sleep 1
  done
  return 1
}
switch_to "$release" || true
if ! healthy; then
  journalctl -u "$SERVICE" -n 40 --no-pager >&2
  [ -d "$previous" ] || { systemctl stop "$SERVICE"; die "The first release did not start."; }
  switch_to "$previous"
  die "The new version did not start. The previous version is running again."
fi
commit=$(as_app "$release" git rev-parse --short HEAD)
# Keep the three newest releases.
ls -1d "$APP"/releases/*/ | sort -r | tail -n +4 | xargs -r rm -rf --
echo "Commit $commit is running on 127.0.0.1:$port."
