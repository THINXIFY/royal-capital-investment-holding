#!/usr/bin/env bash
# One command for the whole server: first installation and every update.
#
#   sudo royal-capital            install or update the website
#   sudo royal-capital settings   change the email key or admin login, then update
#   sudo royal-capital live       publish without building again
#   sudo royal-capital status     overview and latest log lines
#
# Runs next to other websites: own user, own Node.js, own port, own service.
# Only Nginx files that belong to this domain alone are ever replaced.
set -euo pipefail

DOMAIN=royal-capital-investment-holding.com
REPO=https://github.com/THINXIFY/royal-capital-investment-holding.git
BRANCH=${BRANCH:-main}
APP=/opt/royal-capital
OLD_APP=/var/www/royal-capital-investment-holding
APP_USER=royalcapital
SERVICE=royal-capital
NODE_VERSION=v24.21.0
ENV_FILE=$APP/shared/production.env
VHOST=/etc/nginx/sites-available/royal-capital-website.conf
COMMAND=/usr/local/bin/royal-capital

say() { printf '\n\033[1m%s\033[0m\n' "$*"; }
die() { printf '\nSTOPPED: %s\n' "$*" >&2; exit 1; }

# Runs a command as the website's user, with low priority and limited memory,
# so that a build cannot disturb the other websites.
as_app() {
  systemd-run --quiet --wait --pipe --collect -p User="$APP_USER" -p WorkingDirectory="$1" \
    -p MemoryMax=3G -p CPUWeight=20 -p Nice=10 -p OOMScoreAdjust=900 \
    -E HOME="$APP" -E PATH="$APP/node/bin:/usr/bin:/bin" -E NEXT_TELEMETRY_DISABLED=1 -E NPM_CONFIG_UPDATE_NOTIFIER=false \
    -E GIT_TERMINAL_PROMPT=0 "${@:2}" </dev/null
}

prepare() {
  local tool arch file tmp port
  for tool in nginx git curl tar ss openssl flock runuser systemd-run; do
    command -v "$tool" >/dev/null || die "$tool is not installed on this server."
  done
  [ "$(df -Pm /opt | awk 'NR==2 {print $4}')" -gt 3000 ] || die "Less than 3 GB of free disk space."
  [ "$(awk '/^(MemAvailable|SwapFree)/ {s+=$2} END {print int(s/1024)}' /proc/meminfo)" -gt 1500 ] ||
    echo "Note: less than 1.5 GB of free memory. If the build stops, add swap space."

  id "$APP_USER" >/dev/null 2>&1 ||
    useradd --system --user-group --home-dir "$APP" --no-create-home --shell /usr/sbin/nologin "$APP_USER"
  install -d -m 755 "$APP" "$APP/acme"
  install -d -m 700 "$APP/backup"
  install -d -m 755 -o "$APP_USER" -g "$APP_USER" "$APP/releases" "$APP/.npm"
  install -d -m 750 -o root -g "$APP_USER" "$APP/shared" "$APP/shared/documents"
  install -d -m 700 -o "$APP_USER" -g "$APP_USER" "$APP/shared/data"
  # Uploaded PDFs: readable for the website, invisible for other users.
  find "$APP/shared/documents" -type f -exec chown "root:$APP_USER" {} + -exec chmod 640 {} +

  if [ "$("$APP/node/bin/node" -v 2>/dev/null || true)" != "$NODE_VERSION" ]; then
    say "Installing Node.js $NODE_VERSION for this website only"
    case $(uname -m) in x86_64) arch=x64 ;; aarch64) arch=arm64 ;; *) die "Unsupported processor." ;; esac
    file=node-$NODE_VERSION-linux-$arch.tar.gz
    tmp=$(mktemp -d)
    curl -fsSL -o "$tmp/$file" "https://nodejs.org/dist/$NODE_VERSION/$file"
    curl -fsSL -o "$tmp/sums" "https://nodejs.org/dist/$NODE_VERSION/SHASUMS256.txt"
    (cd "$tmp" && grep " $file\$" sums | sha256sum -c --quiet -) || die "The Node.js download is damaged."
    rm -rf "$APP/node"; mkdir "$APP/node"
    tar -xzf "$tmp/$file" -C "$APP/node" --strip-components=1 --no-same-owner
    rm -rf "$tmp"
  fi

  # First port that nothing listens on and no configuration mentions.
  if [ ! -s "$APP/shared/port" ]; then
    for port in $(seq 3120 3199); do
      if ss -ltnH | awk '{print $4}' | grep ":$port\$" >/dev/null; then continue; fi
      if grep -RqsE "[:= ]$port\b" /etc/nginx /etc/systemd/system; then continue; fi
      echo "$port" > "$APP/shared/port"; break
    done
  fi
  [ -s "$APP/shared/port" ] || die "No free port found."
  PORT=$(cat "$APP/shared/port")

  if [ ! -e "$ENV_FILE" ] && [ -s "$OLD_APP/shared/production.env" ]; then
    install -m 640 -o root -g "$APP_USER" "$OLD_APP/shared/production.env" "$ENV_FILE"
  fi
}

set_value() { # key, value
  local tmp; tmp=$(mktemp "$APP/shared/.env.XXXXXX")
  grep -v "^$1=" "$ENV_FILE" > "$tmp" || true
  printf '%s=%s\n' "$1" "$2" >> "$tmp"
  chown "root:$APP_USER" "$tmp"; chmod 640 "$tmp"; mv "$tmp" "$ENV_FILE"
}

# Asks for the private settings. Enter keeps the current value.
ask_settings() {
  local key email password again line
  [ -e "$ENV_FILE" ] || install -m 640 -o root -g "$APP_USER" "$1/deploy/production.env.example" "$ENV_FILE"
  say "Private settings (typing stays hidden, press Enter to skip)"
  while :; do
    read -rsp "Resend API key: " key || true; echo
    [ -z "$key" ] && break
    [[ $key =~ ^re_[A-Za-z0-9_]+$ ]] && { set_value RESEND_API_KEY "$key"; break; }
    echo "A Resend key starts with re_. Please try again."
  done
  read -rp "Email address for the /admin login: " email || true
  [ -n "$email" ] || return 0
  [[ $email =~ ^[^[:space:]\"\'\$]+@[^[:space:]\"\'\$]+$ ]] || die "This is not an email address."
  while :; do
    read -rsp "Admin password (12 characters or more): " password || die "No password entered."; echo
    read -rsp "Repeat the password: " again || die "No password entered."; echo
    [ "$password" = "$again" ] || { echo "The passwords are different. Please try again."; continue; }
    line=$(printf '%s\n' "$password" | runuser -u "$APP_USER" -- "$APP/node/bin/node" "$1/scripts/admin-password.mjs") && break
  done
  set_value ADMIN_EMAIL "$email"
  set_value ADMIN_PASSWORD_HASH "${line#ADMIN_PASSWORD_HASH=}"
}

write_service() {
  cat > "/etc/systemd/system/$SERVICE.service" <<UNIT
[Unit]
Description=Royal Capital website
After=network-online.target
Wants=network-online.target

[Service]
User=$APP_USER
Group=$APP_USER
WorkingDirectory=$APP/current
ExecStart=$APP/node/bin/node node_modules/next/dist/bin/next start -H 127.0.0.1 -p $PORT
Environment=NODE_ENV=production NEXT_TELEMETRY_DISABLED=1
Environment=DOCUMENTS_DIR=$APP/shared/documents ADMIN_DB_PATH=$APP/shared/data/admin.db
Restart=always
RestartSec=3
MemoryMax=1G
SyslogIdentifier=$SERVICE
NoNewPrivileges=true
PrivateTmp=true
PrivateDevices=true
ProtectHome=true
ProtectSystem=strict
ReadWritePaths=$APP/shared/data $APP/releases

[Install]
WantedBy=multi-user.target
UNIT
  systemctl daemon-reload
  systemctl enable --quiet "$SERVICE"
}

switch_to() {
  ln -sfn "$1" "$APP/current.new"
  mv -T "$APP/current.new" "$APP/current"
  systemctl restart "$SERVICE" || true
  for _ in $(seq 30); do
    if curl -fsS -o /dev/null "http://127.0.0.1:$PORT/" 2>/dev/null; then return 0; fi
    sleep 1
  done
  return 1
}

# Builds next to the running version; visitors notice nothing until it is ready.
build() {
  local previous
  RELEASE=$APP/releases/$(date -u +%Y%m%d-%H%M%S)
  previous=$(readlink -f "$APP/current" 2>/dev/null || true)
  trap '[ "$(readlink -f "$APP/current" 2>/dev/null)" = "$RELEASE" ] || rm -rf "$RELEASE"' EXIT

  say "Downloading the latest version from GitHub"
  as_app "$APP/releases" git clone --quiet --depth 1 --branch "$BRANCH" "$REPO" "$RELEASE"
  if [ "$1" = settings ] || [ ! -e "$ENV_FILE" ]; then ask_settings "$RELEASE"; fi
  ln -s "$ENV_FILE" "$RELEASE/.env.production.local"

  say "Building the website (a few minutes)"
  as_app "$RELEASE" npm ci --include=dev --no-audit --no-fund --loglevel=error || die "The packages could not be installed."
  as_app "$RELEASE" npm run build || die "The build failed. The running version was not changed."

  say "Starting the new version"
  write_service
  if ! switch_to "$RELEASE"; then
    journalctl -u "$SERVICE" -n 40 --no-pager >&2
    if [ -d "$previous" ]; then
      switch_to "$previous" || true
      die "The new version did not start. The previous version is running again."
    fi
    systemctl stop "$SERVICE"
    die "The website did not start. Nothing was published."
  fi
  # Keep the three newest versions.
  find "$APP/releases" -mindepth 1 -maxdepth 1 -type d | sort -r | tail -n +4 | xargs -r rm -rf --
  # The next run uses the script of this version.
  install -m 755 "$RELEASE/deploy/royal-capital.sh" "$COMMAND.new"
  mv "$COMMAND.new" "$COMMAND"
}

# Active Nginx files that mention this domain.
domain_files() {
  nginx -T 2>/dev/null | awk -v d="$DOMAIN" '
    /^# configuration file / { f = $4; sub(/:$/, "", f) }
    /^[ \t]*server_name[ \t]/ && index($0, d) { print f }' | sort -u
}
is_live() { domain_files | xargs -r readlink -f | grep -xF "$VHOST" >/dev/null; }

find_certificate() {
  local dir host ok
  for dir in "/etc/letsencrypt/live/$DOMAIN" /etc/letsencrypt/live/*; do
    [ -s "$dir/fullchain.pem" ] && [ -s "$dir/privkey.pem" ] || continue
    openssl x509 -in "$dir/fullchain.pem" -noout -checkend 3600 >/dev/null || continue
    ok=1
    for host in "$DOMAIN" "www.$DOMAIN"; do
      openssl x509 -in "$dir/fullchain.pem" -noout -checkhost "$host" | grep -q "does match" || ok=0
    done
    [ $ok = 1 ] && { echo "$dir"; return 0; }
  done
  return 1
}

request_certificate() { # extra certbot options
  command -v certbot >/dev/null || die "certbot is not installed on this server."
  certbot certonly --webroot -w "$APP/acme" -d "$DOMAIN" -d "www.$DOMAIN" --cert-name "$DOMAIN" \
    --deploy-hook "nginx -t && systemctl reload nginx" "$@"
}

vhost_http() { # what plain HTTP answers
  cat <<CONF
# Royal Capital website, written by $COMMAND. Changes here are overwritten.
server {
    listen 80;
    server_name $DOMAIN www.$DOMAIN;
    location ^~ /.well-known/acme-challenge/ {
        root $APP/acme;
        default_type text/plain;
    }
    location / {
        return $1;
    }
}
CONF
}

vhost_https() { # certificate folder
  vhost_http "301 https://$DOMAIN\$request_uri"
  cat <<CONF

server {
    listen 443 ssl;
    server_name www.$DOMAIN;
    ssl_certificate $1/fullchain.pem;
    ssl_certificate_key $1/privkey.pem;
    return 301 https://$DOMAIN\$request_uri;
}

server {
    listen 443 ssl;
    server_name $DOMAIN;
    ssl_certificate $1/fullchain.pem;
    ssl_certificate_key $1/privkey.pem;

    server_tokens off;
    client_max_body_size 1m;
    access_log /var/log/nginx/royal-capital.access.log;
    error_log /var/log/nginx/royal-capital.error.log;

    location / {
        proxy_pass http://127.0.0.1:$PORT;
        proxy_http_version 1.1;
        proxy_set_header Host \$host;
        proxy_set_header X-Forwarded-Host \$host;
        proxy_set_header X-Forwarded-Proto \$scheme;
        # Appends the real address; the app reads the last entry.
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        # Sending the private documents can take up to 45 seconds.
        proxy_read_timeout 75s;
    }
}
CONF
}

# Installs the configuration from standard input in place of the files that
# serve this domain now. Everything is restored if Nginx or the check objects.
install_vhost() { # check command
  local new files others link backup
  new=$(mktemp); cat > "$new"
  nginx -t 2>/dev/null || die "Nginx already has an invalid configuration. Nothing was changed."
  mapfile -t files < <(domain_files)
  if [ ${#files[@]} -gt 0 ]; then
    others=$(sed -nE 's/^\s*server_name\s+([^;]*);.*/\1/p' "${files[@]}" | tr -s ' \t' '\n\n' |
      grep -vxF -e "$DOMAIN" -e "www.$DOMAIN" -e "" | sort -u | paste -sd' ' || true)
    [ -z "$others" ] || die "${files[*]} also serves: $others. Move $DOMAIN to its own file first, so that the other website stays untouched."
  fi
  # Taking over the file name keeps the order of the websites in Nginx.
  link=${files[0]:-/etc/nginx/sites-enabled/$DOMAIN}
  backup=$APP/backup/nginx-$(date -u +%Y%m%d-%H%M%S).tar
  tar -cPf "$backup" --ignore-failed-read "${files[@]}" $([ -e "$VHOST" ] && echo "$VHOST") 2>/dev/null ||
    tar -cPf "$backup" -T /dev/null

  [ ${#files[@]} -eq 0 ] || rm -f -- "${files[@]}"
  install -d /etc/nginx/sites-available /etc/nginx/sites-enabled
  install -m 644 "$new" "$VHOST"; rm -f "$new"
  ln -sfn "$VHOST" "$link"
  if nginx -t 2>/dev/null && systemctl reload nginx && sleep 2 && "$@"; then
    [ ${#files[@]} -eq 0 ] || echo "The previous Nginx settings of this domain are saved in $backup"
    return 0
  fi
  nginx -t >&2 || true
  rm -f "$link" "$VHOST"
  tar -xPf "$backup"
  nginx -t 2>/dev/null && systemctl reload nginx
  die "The new Nginx settings did not work. The previous ones are active again."
}

answers() {
  curl -kfsS --max-time 20 --resolve "$DOMAIN:443:127.0.0.1" "https://$DOMAIN/" 2>/dev/null | grep "Royal Capital Investment Holding AG" >/dev/null
}

publish() {
  local cert first=1
  if is_live; then
    first=0
  else
    say "Publishing"
    echo "$DOMAIN now shows its current page (for example \"Coming Soon\")."
    read -rp "Type LIVE to show the new website to everyone, or press Enter to wait: " reply || true
    if [ "${reply:-}" != LIVE ]; then
      say "Not published yet. The new website is ready on this server."
      echo "When you want to publish it: sudo royal-capital live"
      return 0
    fi
  fi
  if ! cert=$(find_certificate); then
    say "Requesting the certificate"
    vhost_http 503 | install_vhost true
    request_certificate --keep-until-expiring
    cert=$(find_certificate) || die "No certificate was issued."
  fi
  if [ $first = 1 ] || ! vhost_https "$cert" | cmp -s - "$VHOST"; then
    vhost_https "$cert" | install_vhost answers
    if [ $first = 1 ] && command -v certbot >/dev/null; then
      say "Testing the automatic certificate renewal"
      certbot renew --cert-name "$(basename "$cert")" --dry-run >/dev/null 2>&1 ||
        request_certificate --force-renewal --non-interactive >/dev/null 2>&1 ||
        echo "WARNING: the renewal test failed. Please run: sudo certbot renew --dry-run"
    fi
  fi
  answers || die "https://$DOMAIN does not answer correctly. See: sudo royal-capital status"
  say "The website is live: https://$DOMAIN"
}

status() {
  systemctl --no-pager --lines=0 status "$SERVICE" || true
  echo; echo "Version: $(readlink -f "$APP/current" || true)"
  if is_live; then echo "Domain:  shows the website"; else echo "Domain:  not published yet"; fi
  echo; journalctl -u "$SERVICE" -n 20 --no-pager
}

main() {
  local action=${1:-deploy}
  case $action in deploy | settings | live | status) ;; *) die "Use: sudo royal-capital [settings|live|status]" ;; esac
  [ "$(id -u)" = 0 ] || die "Please put sudo in front of the command."
  if [ "$action" = status ]; then status; exit 0; fi
  exec 9>"/run/lock/$SERVICE.lock"; flock -n 9 || die "The command is already running."
  if [ "$action" = live ]; then
    [ -e "$APP/current" ] || die "Please run: sudo royal-capital"
    PORT=$(cat "$APP/shared/port")
  else
    prepare
    build "$action"
  fi
  publish
  exit 0
}

main "$@"
