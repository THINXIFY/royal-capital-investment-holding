#!/usr/bin/env bash
# Removes the preview password. Run only after the launch was approved.
cd "$(dirname "$0")" && . ./config.sh
need_root
read -rp "Company identity, team, permissions and legal pages approved? Type LAUNCH: " answer
[ "$answer" = LAUNCH ] || die "Nothing was changed."
old=$(mktemp); cp "$ACCESS" "$old"
echo "# Public since $(date -u +%F)" > "$ACCESS"
nginx -t || { cp "$old" "$ACCESS"; die "Invalid Nginx configuration. Nothing was changed."; }
systemctl reload nginx
echo "https://$DOMAIN is public. Search engines stay excluded until NEXT_PUBLIC_ALLOW_INDEXING=true"
echo "is set in $APP/shared/production.env and 3-deploy.sh has run again."
