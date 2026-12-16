# Shared settings for the scripts in this folder (sourced, not executed).
set -euo pipefail
DOMAIN=royal-capital-investment-holding.com
SERVER_IP=2.25.169.72
REPO=https://github.com/THINXIFY/royal-capital-investment-holding.git
BRANCH=main
APP=/var/www/royal-capital-investment-holding
APP_USER=royalcapital
SERVICE=royal-capital
NODE_VERSION=v24.21.0
VHOST=/etc/nginx/sites-available/$DOMAIN
ACCESS=/etc/nginx/$SERVICE-access.conf
HTPASSWD=/etc/nginx/$SERVICE.htpasswd

die() { echo "ERROR: $*" >&2; exit 1; }
need_root() { [ "$(id -u)" = 0 ] || die "Please run with sudo."; }

# Installs the rendered template $1 as the virtual host. Nginx is reloaded only
# if the complete configuration is valid; otherwise the old file is restored.
install_vhost() {
  local backup="" port
  port=$(cat "$APP/shared/port")
  if [ -e "$VHOST" ]; then
    grep -q "Royal Capital deploy kit" "$VHOST" || die "$VHOST was not created by this kit."
    backup=$(mktemp); cp "$VHOST" "$backup"
  fi
  nginx -t 2>/dev/null || die "Nginx already has an invalid configuration. Nothing was changed."
  sed -e "s|@DOMAIN@|$DOMAIN|g" -e "s|@PORT@|$port|g" -e "s|@APP@|$APP|g" -e "s|@ACCESS@|$ACCESS|g" "$1" > "$VHOST"
  ln -sfn "$VHOST" "/etc/nginx/sites-enabled/$DOMAIN"
  if nginx -t; then
    systemctl reload nginx
  else
    if [ -n "$backup" ]; then cp "$backup" "$VHOST"; else rm -f "$VHOST" "/etc/nginx/sites-enabled/$DOMAIN"; fi
    die "The new Nginx configuration is invalid. The previous one was restored and not reloaded."
  fi
}
