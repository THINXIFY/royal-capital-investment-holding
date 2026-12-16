#!/usr/bin/env bash
# Server command of the Royal Capital website. See "Production deployment" in README.md.
#
#   sudo royal-capital                    build and start the latest version of main
#   sudo royal-capital publish            show the website on the public domain
#   sudo royal-capital unpublish          return to the Nginx settings from before
#   sudo royal-capital rollback           return to the previous version
#   sudo royal-capital admin              set a new admin login
#   sudo royal-capital email on|off       contact form and document emails
#   sudo royal-capital documents on|off   approve or withdraw the private PDFs
#   sudo royal-capital indexing on|off    search engines
#   sudo royal-capital status
#
# The website has its own user, Node.js, service and port. Only Nginx files
# that serve this domain alone are replaced, always after a verified backup.
# Code from GitHub is built as the website's user and never runs as root.
set -euo pipefail
umask 022

DOMAIN=royal-capital-investment-holding.com
HOSTS=("$DOMAIN" "www.$DOMAIN")
SERVER_IP=2.25.169.72
PORT=3320
REPO=https://github.com/THINXIFY/royal-capital-investment-holding.git
BRANCH=${BRANCH:-main}
APP=/opt/royal-capital
OLD_APP=/var/www/royal-capital-investment-holding # and the same with an ending, e.g. .com
APP_USER=royalcapital
SERVICE=royal-capital
UNIT=/etc/systemd/system/$SERVICE.service
VHOST=/etc/nginx/sites-available/royal-capital-website.conf
ACME=$APP/acme
STATE=$APP/state # root only: approvals and credentials
ENV_FILE=$APP/shared/production.env
DOCUMENTS=$APP/shared/documents # approved PDFs only
INBOX=$APP/documents-inbox      # new PDFs waiting for approval
MAIL_TO=info@$DOMAIN
MAIL_FROM="Royal Capital <info@$DOMAIN>"
LEGAL_NAME="Royal Capital Investment Holding AG"
NODE_VERSION=v24.21.0
NODE_SHA256_x64=6e1db87ef58b8819e5d5402eff1536491b18edd8eb7bee5ef7897876e88dc5ff
NODE_SHA256_arm64=724282c3b43aec998aa9527380465b45d229e021b58035f5f4f63095eabfe5d5

say() { printf '\n\033[1m%s\033[0m\n' "$*"; }
die() { printf '\nSTOPPED: %s\n' "$*" >&2; exit 1; }
confirm() { # word, question
  local reply=""
  read -rp "$2 Type $1 to confirm, or press Enter to cancel: " reply || true
  [ "$reply" = "$1" ]
}

# Low priority and limited memory: a build cannot disturb the other websites.
as_app() {
  systemd-run --quiet --wait --pipe --collect -p User="$APP_USER" -p WorkingDirectory="$1" \
    -p MemoryMax=3G -p CPUWeight=20 -p Nice=10 -p OOMScoreAdjust=900 -p NoNewPrivileges=true \
    -E HOME="$APP/home" -E PATH="$APP/node/bin:/usr/bin:/bin" -E NEXT_TELEMETRY_DISABLED=1 \
    -E NPM_CONFIG_UPDATE_NOTIFIER=false -E GIT_TERMINAL_PROMPT=0 "${@:2}" </dev/null
}

# ── Preparation ─────────────────────────────────────────────────────────

# Stops unless the port is free or used by this service.
check_port() {
  local listeners pids pid
  listeners=$(ss -ltnpH "sport = :$PORT")
  [ -n "$listeners" ] || return 0
  pids=$(grep -oE 'pid=[0-9]+' <<<"$listeners" | cut -d= -f2 | sort -u || true)
  for pid in ${pids:-unknown}; do
    grep -qE "/$SERVICE\.service$" "/proc/$pid/cgroup" 2>/dev/null ||
      die "Port $PORT is used by another application: $(ps -o pid=,user=,args= -p "$pid" 2>/dev/null || echo "$listeners"). Nothing was changed."
  done
}

prepare() {
  local tool arch sum file tmp
  for tool in nginx git curl tar ss ip openssl flock systemd-run sha256sum; do
    command -v "$tool" >/dev/null || die "$tool is not installed on this server."
  done
  check_port
  [ "$(df -Pm /opt | awk 'NR==2 {print $4}')" -gt 3000 ] || die "Less than 3 GB of free disk space."
  [ "$(awk '/^(MemAvailable|SwapFree)/ {s+=$2} END {print int(s/1024)}' /proc/meminfo)" -gt 1500 ] ||
    echo "Note: less than 1.5 GB of free memory. If the build stops, add swap space."

  if id "$APP_USER" >/dev/null 2>&1; then
    [ "$(id -u "$APP_USER")" != 0 ] || die "The user $APP_USER must not be an administrator."
  else
    useradd --system --user-group --home-dir "$APP" --no-create-home --shell /usr/sbin/nologin "$APP_USER"
  fi
  APP_GROUP=$(id -gn "$APP_USER")
  install -d -m 755 -o root -g root "$APP" "$ACME" "$APP/releases"
  install -d -m 700 -o root -g root "$APP/backup" "$STATE" "$INBOX"
  install -d -m 750 -o root -g "$APP_GROUP" "$APP/shared" "$DOCUMENTS"
  install -d -m 700 -o "$APP_USER" -g "$APP_GROUP" "$APP/home" "$APP/shared/data"

  if [ "$("$APP/node/bin/node" -v 2>/dev/null || true)" != "$NODE_VERSION" ]; then
    say "Installing Node.js $NODE_VERSION for this website only"
    case $(uname -m) in
      x86_64) arch=x64 sum=$NODE_SHA256_x64 ;;
      aarch64) arch=arm64 sum=$NODE_SHA256_arm64 ;;
      *) die "Unsupported processor." ;;
    esac
    file=node-$NODE_VERSION-linux-$arch.tar.gz
    tmp=$(mktemp -d)
    curl -fsSL -o "$tmp/$file" "https://nodejs.org/dist/$NODE_VERSION/$file"
    echo "$sum  $tmp/$file" | sha256sum -c --quiet - || die "The Node.js download is not the expected file."
    rm -rf "$APP/node"; install -d -m 755 -o root -g root "$APP/node"
    tar -xzf "$tmp/$file" -C "$APP/node" --strip-components=1 --no-same-owner
    rm -rf "$tmp"
  fi
  guard_documents
}

# ── Settings and approvals ──────────────────────────────────────────────

# Every value a setting has had on this server; none may be chosen again.
old_values() {
  { cat "$STATE/retired" "$STATE/admin" "$STATE/resend-key" "$ENV_FILE" \
      "$OLD_APP"*/shared/*.env "$OLD_APP"*/.env* "$OLD_APP"*/current/.env* 2>/dev/null || true; } |
    sed -nE "s/^$1=[\"']?([^\"']*)[\"']?[[:space:]]*\$/\1/p" | grep . | sort -u || true
}
# Keeps the old values (root only), so that they stay refused.
retire() {
  (umask 077
    for key in RESEND_API_KEY ADMIN_PASSWORD_HASH; do old_values "$key" | sed "s/^/$key=/"; done > "$STATE/.retired"
    mv "$STATE/.retired" "$STATE/retired")
}

# The complete environment of the website, written from the approvals.
write_env() {
  local key="" indexing=false tmp
  [ ! -e "$STATE/indexing-approved" ] || indexing=true
  if [ -e "$STATE/email-verified" ]; then key=$(sed -n 's/^RESEND_API_KEY=//p' "$STATE/resend-key"); fi
  tmp=$(mktemp "$STATE/.env.XXXXXX")
  {
    echo "# Written by the royal-capital command. Manual changes are overwritten."
    echo "NEXT_PUBLIC_SITE_URL=https://$DOMAIN"
    echo "NEXT_PUBLIC_ALLOW_INDEXING=$indexing"
    echo "ENQUIRY_DELIVERY_PROVIDER=${key:+resend}"
    echo "RESEND_API_KEY=$key"
    echo "ENQUIRY_FROM_EMAIL=\"$MAIL_FROM\""
    echo "ENQUIRY_TO_EMAIL=$MAIL_TO"
    cat "$STATE/admin"
  } > "$tmp"
  chown "root:$APP_GROUP" "$tmp"; chmod 640 "$tmp"; mv "$tmp" "$ENV_FILE"
}

# Standard input: the password, then old hashes it must not match. Prints the
# stored form (parameters as in src/lib/admin/auth.ts).
hash_password() {
  "$APP/node/bin/node" -e '
    const { randomBytes, scryptSync } = require("node:crypto");
    const [password, ...old] = require("node:fs").readFileSync(0, "utf8").split("\n");
    const derive = (salt) => scryptSync(password, salt, 64, { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 }).toString("hex");
    const refuse = (text) => { console.error(text); process.exit(1); };
    if (password.length < 12) refuse("Please use at least 12 characters.");
    for (const hash of old) {
      const [, salt, key] = hash.split(":");
      if (key && derive(Buffer.from(salt, "hex")) === key) refuse("This password was used before. Please choose a new one.");
    }
    const salt = randomBytes(16);
    console.log(`scrypt:${salt.toString("hex")}:${derive(salt)}`);'
}

ask_admin() {
  local email="" password again hash
  say "New admin login (earlier passwords count as exposed and must not be reused)"
  read -rp "Email address for /admin: " email || true
  [[ $email =~ ^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+$ ]] || die "This is not an email address."
  while :; do
    read -rsp "New password, 12 characters or more (hidden): " password || die "No password entered."; echo
    read -rsp "Repeat the password: " again || die "No password entered."; echo
    [ "$password" = "$again" ] || { echo "The passwords are different. Please try again."; continue; }
    hash=$({ printf '%s\n' "$password"; old_values ADMIN_PASSWORD_HASH; } | hash_password) && break
  done
  retire
  (umask 077; printf 'ADMIN_EMAIL=%s\nADMIN_PASSWORD_HASH=%s\n' "$email" "$hash" > "$STATE/admin")
}

# Email stays off until a test message with a code has really arrived.
email_on() {
  local key="" code reply="" answer
  say "Email delivery"
  echo "Create a NEW key in Resend (sending access, this domain only) and delete the old key there."
  read -rsp "New Resend API key (hidden): " key || true; echo
  [[ $key =~ ^re_[A-Za-z0-9_]+$ ]] || die "A Resend key starts with re_. Email stays as it was."
  ! old_values RESEND_API_KEY | grep -xF -- "$key" >/dev/null ||
    die "This key was used before. Please create a new one in Resend. Email stays as it was."
  code=$(printf '%06d' $(($(od -An -N4 -tu4 /dev/urandom) % 1000000)))
  # The key goes through standard input, so that it never appears in the process list.
  answer=$(printf 'header = "Authorization: Bearer %s"\n' "$key" | curl -sS --max-time 30 -K - \
    -H "Content-Type: application/json" -o /dev/null -w '%{http_code}' https://api.resend.com/emails \
    -d "{\"from\":\"$MAIL_FROM\",\"to\":[\"$MAIL_TO\"],\"subject\":\"Email delivery test\",\"text\":\"Confirmation code for the server: $code\"}") ||
    die "Resend could not be reached. Email stays as it was."
  [ "$answer" = 200 ] || die "Resend refused the test message ($answer). Email stays as it was."
  echo "A test message was sent to $MAIL_TO."
  read -rp "Enter the code from that message: " reply || true
  [ "$reply" = "$code" ] || die "The code is not correct. Email stays as it was."
  retire
  (umask 077; echo "RESEND_API_KEY=$key" > "$STATE/resend-key"; date -u +%FT%TZ > "$STATE/email-verified")
}

manifest() { (cd "$1" && find . -type f -print0 | sort -z | xargs -0r sha256sum); }

# Anything in the delivery folder that was not approved goes to the inbox.
guard_documents() {
  if [ -z "$(ls -A "$DOCUMENTS")" ]; then rm -f "$STATE/documents-approved"; return 0; fi
  if ! manifest "$DOCUMENTS" | cmp -s - "$STATE/documents-approved"; then
    rm -f "$STATE/documents-approved"
    find "$DOCUMENTS" -mindepth 1 -maxdepth 1 -exec mv -n -t "$INBOX" -- {} +
    [ -z "$(ls -A "$DOCUMENTS")" ] || die "Unapproved files in $DOCUMENTS also exist in $INBOX. Please remove them from one of the folders."
    echo "Documents without approval were moved to $INBOX. Document delivery is off."
  fi
}

documents_on() {
  local file size bytes=0 next=$APP/shared/.documents.new files
  say "Private documents in $INBOX"
  mapfile -d '' -t files < <(find "$INBOX" -maxdepth 1 -type f -iname '*.pdf' ! -name '.*' -print0 | sort -z)
  [ ${#files[@]} -gt 0 ] || die "There are no PDFs. Upload them to $INBOX first."
  for file in "${files[@]}"; do
    [ "$(head -c 5 "$file")" = "%PDF-" ] || die "$file is not a PDF."
    size=$(stat -c %s "$file")
    bytes=$((bytes + size))
    printf '  %s (%s KB)\n' "$(basename "$file")" $((size / 1024))
  done
  [ "$bytes" -le $((28 * 1024 * 1024)) ] || die "The PDFs are larger than 28 MB together."
  echo "Exactly these files are sent to every visitor who confirms an email address. They replace the current set."
  confirm APPROVE "Are all of them final and approved for release?" || die "Nothing was changed."
  rm -rf "$next"; install -d -m 750 -o root -g "$APP_GROUP" "$next"
  install -m 640 -o root -g "$APP_GROUP" -t "$next" -- "${files[@]}"
  manifest "$next" > "$STATE/documents-approved"
  rm -rf "$DOCUMENTS"; mv "$next" "$DOCUMENTS"
  if [ -e "$STATE/email-verified" ]; then
    say "Document delivery is on."
  else
    say "Documents approved. Delivery starts when email is on: sudo royal-capital email on"
  fi
}

# ── Versions ────────────────────────────────────────────────────────────

write_service() {
  if [ -e "$UNIT" ] && ! grep -qx "WorkingDirectory=$APP/current" "$UNIT"; then
    cp -p "$UNIT" "$APP/backup/$SERVICE.service-$(date -u +%Y%m%d-%H%M%S)" || die "The existing service could not be saved."
  fi
  cat > "$UNIT" <<CONF
[Unit]
Description=Royal Capital website
After=network-online.target
Wants=network-online.target

[Service]
User=$APP_USER
Group=$APP_GROUP
WorkingDirectory=$APP/current
ExecStart=$APP/node/bin/node node_modules/next/dist/bin/next start -H 127.0.0.1 -p $PORT
Environment=NODE_ENV=production NEXT_TELEMETRY_DISABLED=1
Environment=DOCUMENTS_DIR=$DOCUMENTS ADMIN_DB_PATH=$APP/shared/data/admin.db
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
CONF
  systemctl daemon-reload
  systemctl enable --quiet "$SERVICE"
}

PAGES=(/ /about /services /investments /strategy /partners /team /corporate /contact /faq /impressum /privacy-policy /cookie-policy /disclaimer)

# Content of one page (standard input): company details in, internal terms out.
check_page() { # name
  local html bad text
  html=$(cat)
  for text in "$LEGAL_NAME" "Lauriedhofweg 1" "CHE-302.671.224" "$MAIL_TO"; do
    [[ $html == *"$text"* ]] || { echo "$1 does not contain \"$text\"."; return 1; }
  done
  bad=$(grep -oiE '\bmarb\b|maghreb|crypto|bitcoin|lorem ipsum|share capital|paid-up|localhost|127\.0\.0\.1|coming soon|to be confirmed' <<<"$html" | sort -u | paste -sd, || true)
  [ -z "$bad" ] || { echo "$1 contains: $bad."; return 1; }
}

# The running version, at its private address.
check_running() {
  local page head
  for page in "${PAGES[@]}"; do
    curl -fsS --max-time 20 "http://127.0.0.1:$PORT$page" | check_page "$page" || return 1
  done
  [ ! -e "$STATE/indexing-approved" ] || return 0
  head=$(curl -fsSI --max-time 20 "http://127.0.0.1:$PORT/") || return 1
  grep -i '^x-robots-tag:.*noindex' <<<"$head" >/dev/null || { echo "Search engines are not blocked."; return 1; }
  curl -fsS "http://127.0.0.1:$PORT/robots.txt" | grep -x 'Disallow: /' >/dev/null || { echo "robots.txt allows search engines."; return 1; }
}

switch_to() {
  check_port
  ln -sfn "$1" "$APP/current.new"
  mv -T "$APP/current.new" "$APP/current"
  systemctl restart "$SERVICE" || true
  for _ in $(seq 30); do
    if curl -fsS -o /dev/null "http://127.0.0.1:$PORT/" 2>/dev/null; then align_port; return; fi
    sleep 1
  done
  return 1
}
# The first version of this command used another port. Once the website
# answers on the new one, Nginx follows; the other settings stay as they are.
align_port() {
  local old
  is_live && ! grep -qF "proxy_pass http://127.0.0.1:$PORT;" "$VHOST" || return 0
  old=$APP/backup/vhost-$(date -u +%Y%m%d-%H%M%S).conf
  cp -p "$VHOST" "$old" && cmp -s "$VHOST" "$old" || die "The backup of the Nginx settings failed. They were not changed."
  sed -i -E "s|proxy_pass http://127\.0\.0\.1:[0-9]+;|proxy_pass http://127.0.0.1:$PORT;|" "$VHOST"
  if nginx -t 2>/dev/null; then systemctl reload nginx; sleep 2; return 0; fi
  cat "$old" > "$VHOST"
  echo "Nginx did not accept the new port."
  return 1
}
current() { readlink -e "$APP/current" 2>/dev/null || true; }
version() { cat "$STATE/version-$(basename "$1")" 2>/dev/null || basename "$1"; }

# Switches, checks, and returns to the version before if anything is wrong.
activate() { # new version, version to return to
  say "Starting and checking the version"
  write_service
  if switch_to "$1" && check_running && { ! is_live || check_public; }; then return 0; fi
  journalctl -u "$SERVICE" -n 30 --no-pager >&2
  if [ -d "$2" ]; then
    switch_to "$2" || die "Neither version starts. See: sudo royal-capital status"
    die "The version did not pass the checks. The previous version is running again."
  fi
  systemctl stop "$SERVICE"
  rm -f "$APP/current"
  die "The website did not pass the checks and was stopped. Nothing was published."
}

build() {
  local previous page file
  RELEASE=$APP/releases/$(date -u +%Y%m%d-%H%M%S)
  previous=$(current)
  trap '[ "$(current)" = "$RELEASE" ] || rm -rf "$RELEASE"' EXIT
  [ -e "$STATE/admin" ] || ask_admin
  write_env

  say "Downloading the latest version from GitHub"
  install -d -m 755 -o "$APP_USER" -g "$APP_GROUP" "$RELEASE"
  as_app "$RELEASE" git clone --quiet --depth 1 --branch "$BRANCH" "$REPO" . || die "The download failed."
  as_app "$RELEASE" ln -s "$ENV_FILE" .env.production.local

  say "Building the website (a few minutes)"
  as_app "$RELEASE" npm ci --include=dev --no-audit --no-fund --loglevel=error || die "The packages could not be installed."
  as_app "$RELEASE" npm run build || die "The build failed. The running version was not changed."
  as_app "$RELEASE" mkdir -p .next/cache
  as_app "$RELEASE" git log -1 --format='%h  %s' > "$STATE/version-$(basename "$RELEASE")"

  # From here on the website can read its own code but no longer change it.
  chown -hR "root:$APP_GROUP" "$RELEASE"
  chmod -R u=rwX,g=rX,o= "$RELEASE"
  chown -hR "$APP_USER:$APP_GROUP" "$RELEASE/.next/cache"
  for page in "${PAGES[@]}"; do
    file=$RELEASE/.next/server/app$page.html
    [ "$page" != / ] || file=$RELEASE/.next/server/app/index.html
    check_page "$page" < "$file" || die "The content check failed. The running version was not changed."
  done

  say "Version ready: $(version "$RELEASE")"
  if is_live; then
    confirm LIVE "The website is public. Is this version approved for all visitors?" ||
      die "The new version was not published. The running version was not changed."
  fi
  activate "$RELEASE" "$previous"

  # Keep the three newest versions and the running one.
  find "$APP/releases" -mindepth 1 -maxdepth 1 -type d | sort -r | tail -n +4 | grep -vxF "$RELEASE" | xargs -r rm -rf -- || true
  if ! cmp -s "$RELEASE/deploy/royal-capital.sh" "$0"; then
    echo "Note: GitHub has a different version of this command. It is never replaced automatically; see README.md."
  fi
}

rollback() {
  local now target
  now=$(current)
  target=$(find "$APP/releases" -mindepth 1 -maxdepth 1 -type d | sort | awk -v now="$now" '$0 < now' | tail -1)
  [ -n "$target" ] || die "There is no earlier version."
  say "Returning to: $(version "$target")"
  activate "$target" "$now"
  say "The earlier version is running."
}

# ── Publication ─────────────────────────────────────────────────────────

# Active Nginx files that mention this domain.
domain_files() {
  nginx -T 2>/dev/null | awk -v d="$DOMAIN" '
    /^# configuration file / { f = $4; sub(/:$/, "", f) }
    /^[ \t]*server_name[ \t]/ && index($0, d) { print f }' | sort -u
}
is_live() {
  [ -e "$VHOST" ] && domain_files | xargs -r readlink -f | grep -xF "$VHOST" >/dev/null
}
# Fingerprint of everything else in Nginx; it has to be the same afterwards.
other_sites() { # files to leave out
  nginx -T 2>/dev/null | SKIP=$(printf '%s\n' "$@") awk '
    BEGIN { n = split(ENVIRON["SKIP"], a, "\n"); for (i = 1; i <= n; i++) skip[a[i]] = 1 }
    /^# configuration file / { f = $4; sub(/:$/, "", f); hide = (f in skip) }
    !hide' | sha256sum
}

# Public DNS, asked at two independent resolvers.
check_dns() {
  local host resolver answer type
  ip -4 -o addr show | grep -F " $SERVER_IP/" >/dev/null || die "This server does not have the address $SERVER_IP."
  for host in "${HOSTS[@]}"; do
    for resolver in https://dns.google/resolve https://cloudflare-dns.com/dns-query; do
      for type in A AAAA; do
        answer=$(curl -fsS --max-time 15 -H "accept: application/dns-json" "$resolver?name=$host&type=$type") ||
          die "$resolver could not be reached."
        answer=$(grep -oE '"type": ?(1|28),"TTL": ?[0-9]+,"data": ?"[^"]+"' <<<"$answer" | sed -E 's/.*"([^"]+)"$/\1/' | sort -u | paste -sd' ' || true)
        if [ $type = A ] && [ "$answer" != "$SERVER_IP" ]; then die "$host points to '${answer:-nothing}' at $resolver, expected $SERVER_IP."; fi
        if [ $type = AAAA ] && [ -n "$answer" ]; then die "$host has an IPv6 address ($answer) that this website does not use. Please remove the AAAA record."; fi
      done
    done
  done
}

# The public address as visitors reach it: public DNS, verified certificate,
# same content as the checked version.
public() { curl -sS --max-time 20 --doh-url "$@"; }
check_public() {
  local doh try body
  for doh in https://dns.google/dns-query https://cloudflare-dns.com/dns-query; do
    for try in 1 2 3 4 5; do
      body=$(public "$doh" -f "https://$DOMAIN/" | sha256sum) &&
        [ "$body" = "$(curl -fsS "http://127.0.0.1:$PORT/" | sha256sum)" ] && break
      [ "$try" != 5 ] || { echo "https://$DOMAIN does not show the checked version."; return 1; }
      sleep 2
    done
    [ "$(public "$doh" -o /dev/null -w '%{http_code} %{redirect_url}' "http://$DOMAIN/about")" = "301 https://$DOMAIN/about" ] &&
      [ "$(public "$doh" -o /dev/null -w '%{http_code} %{redirect_url}' "https://www.$DOMAIN/about")" = "301 https://$DOMAIN/about" ] ||
      { echo "The forwarding to https://$DOMAIN is not correct."; return 1; }
  done
}

# Existing certificate for exactly the two names.
find_certificate() {
  local dir names
  for dir in "/etc/letsencrypt/live/$DOMAIN" /etc/letsencrypt/live/*; do
    [ -s "$dir/fullchain.pem" ] && [ -s "$dir/privkey.pem" ] || continue
    openssl x509 -in "$dir/fullchain.pem" -noout -checkend 86400 >/dev/null || continue
    names=$(openssl x509 -in "$dir/fullchain.pem" -noout -ext subjectAltName | grep -oE 'DNS:[^, ]+' | cut -d: -f2 | sort | paste -sd' ')
    [ "$names" != "$(printf '%s\n' "${HOSTS[@]}" | sort | paste -sd' ')" ] || { echo "$dir"; return 0; }
  done
  return 1
}

# Points the renewal to the new folder. The test renewal proves that it works.
fix_renewal() { # renewal file
  local tmp
  if grep -qE '^authenticator *= *webroot' "$1"; then
    tmp=$(mktemp)
    awk -v acme="$ACME" -v apex="$DOMAIN" -v www="www.$DOMAIN" '
      /^\[/ { map = 0 }
      /^\[\[webroot_map\]\]/ { map = 1; done = 1; print; print apex " = " acme; print www " = " acme; next }
      map && /=/ { next }
      /^webroot_path *=/ { print "webroot_path = " acme ","; next }
      { print }
      END { if (!done) { print "[[webroot_map]]"; print apex " = " acme; print www " = " acme } }' "$1" > "$tmp"
    cat "$tmp" > "$1"; rm -f "$tmp"
  fi
  # Nginx has to load a renewed certificate.
  if ! grep -qE '^(renew_hook|installer *= *nginx)' "$1" && ! grep -rqs nginx /etc/letsencrypt/renewal-hooks/deploy; then
    sed -i '/^\[renewalparams\]/a renew_hook = systemctl reload nginx' "$1"
  fi
  say "Testing the automatic certificate renewal"
  certbot renew --cert-name "$(basename "$1" .conf)" --dry-run --no-random-sleep-on-renew
}

vhost() { # certificate folder
  cat <<CONF
# Royal Capital website, written by the royal-capital command. Changes here are overwritten.
server {
    listen 80;
    server_name $DOMAIN www.$DOMAIN;
    location ^~ /.well-known/acme-challenge/ {
        root $ACME;
        default_type text/plain;
    }
    location / {
        return 301 https://$DOMAIN\$request_uri;
    }
}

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

# Puts back exactly what was saved before the publication.
restore() { # backup, link
  rm -f -- "$2" "$VHOST"
  tar -xPf "$1" || die "The backup could not be restored. Please do it by hand: tar -xPf $1"
  nginx -t 2>/dev/null || die "Nginx does not accept the restored settings. They were not loaded."
  systemctl reload nginx
}

publish() {
  local cert renewal files others link backup saved before file
  if is_live; then
    check_dns
    check_public || die "The public website does not answer correctly. See: sudo royal-capital status"
    adopt
    say "The website is live: https://$DOMAIN"
    return 0
  fi
  [ -n "$(current)" ] || die "Please run first: sudo royal-capital"
  systemctl is-active --quiet "$SERVICE" || die "The website is not running. See: sudo royal-capital status"
  command -v certbot >/dev/null || die "certbot is not installed on this server."

  say "Checking content, DNS, certificate and Nginx"
  check_running || die "The content check failed. Nothing was published."
  check_dns
  cert=$(find_certificate) || die "No valid certificate for exactly $DOMAIN and www.$DOMAIN was found."
  renewal=/etc/letsencrypt/renewal/$(basename "$cert").conf
  [ -s "$renewal" ] || die "The certificate has no renewal settings ($renewal)."
  nginx -t 2>/dev/null || die "Nginx already has an invalid configuration. Nothing was changed."
  mapfile -t files < <(domain_files)
  if [ ${#files[@]} -gt 0 ]; then
    others=$(sed -nE 's/^\s*server_name\s+([^;]*);.*/\1/p' "${files[@]}" | tr -s ' \t' '\n\n' |
      grep -vxF -e "$DOMAIN" -e "www.$DOMAIN" -e "" | sort -u | paste -sd' ' || true)
    [ -z "$others" ] || die "${files[*]} also serves: $others. Move $DOMAIN to its own file first, so that the other website stays untouched."
  fi
  # Taking over the file name keeps the order of the websites in Nginx.
  link=${files[0]:-/etc/nginx/sites-enabled/$DOMAIN}

  say "Approval"
  echo "Version:   $(version "$(current)")"
  echo "Email:     $([ -e "$STATE/email-verified" ] && echo on || echo off)"
  echo "Documents: $([ -e "$STATE/documents-approved" ] && echo approved || echo off)"
  echo "Everyone will see this version at https://$DOMAIN."
  if ! confirm LIVE "Are company identity, team, permissions and legal pages approved?"; then
    private_note
    return 0
  fi

  # Nothing is touched before the backup exists and contains every file.
  backup=$APP/backup/nginx-$(date -u +%Y%m%d-%H%M%S).tar
  saved=("$renewal")
  for file in "${files[@]}"; do
    saved+=("$file")
    [ ! -L "$file" ] || saved+=("$(readlink -f "$file")")
  done
  [ ! -e "$VHOST" ] || saved+=("$VHOST")
  mapfile -t saved < <(printf '%s\n' "${saved[@]}" | sort -u)
  if ! (umask 077; tar -cPf "$backup" -- "${saved[@]}") || ! tar -dPf "$backup" ||
    [ "$(tar -tPf "$backup" | sort -u)" != "$(printf '%s\n' "${saved[@]}")" ]; then
    rm -f "$backup"
    die "The backup of the Nginx settings failed. Nothing was changed."
  fi
  before=$(other_sites "$link" "${files[@]}")

  say "Publishing"
  if [ ${#files[@]} -gt 0 ]; then rm -f -- "${files[@]}"; fi
  install -d /etc/nginx/sites-available /etc/nginx/sites-enabled
  vhost "$cert" > "$VHOST"
  ln -sfn "$VHOST" "$link"
  if nginx -t 2>/dev/null && is_live && [ "$(other_sites "$link" "${files[@]}")" = "$before" ] &&
    systemctl reload nginx && sleep 2 && check_public && fix_renewal "$renewal"; then
    printf '%s\n%s\n' "$backup" "$link" > "$STATE/published"
    say "The website is live: https://$DOMAIN"
    return 0
  fi
  nginx -t || true
  restore "$backup" "$link"
  die "The publication did not pass the checks. The previous settings are active again."
}

# A website published by the first version of this command: corrects the
# renewal and remembers the Nginx settings from before its publication.
adopt() {
  local cert renewal old backup
  cert=$(find_certificate) || die "No valid certificate for exactly $DOMAIN and www.$DOMAIN was found."
  renewal=/etc/letsencrypt/renewal/$(basename "$cert").conf
  old=$APP/backup/renewal-$(date -u +%Y%m%d-%H%M%S).conf
  (umask 077; cp "$renewal" "$old") && cmp -s "$renewal" "$old" || die "The backup of the renewal settings failed. Nothing was changed."
  fix_renewal "$renewal" || { cat "$old" > "$renewal"; die "The test renewal failed. The renewal settings were not changed."; }
  if [ ! -e "$STATE/published" ]; then
    backup=$(find "$APP/backup" -name 'nginx-*.tar' | sort | head -1)
    [ -z "$backup" ] || printf '%s\n%s\n' "$backup" "$(domain_files | head -1)" > "$STATE/published"
  fi
}

unpublish() {
  local backup link
  [ -s "$STATE/published" ] || die "The website was not published with this command."
  { read -r backup; read -r link; } < "$STATE/published"
  [ -s "$backup" ] || die "The backup $backup is missing."
  confirm OFFLINE "The domain returns to its earlier page." || die "Nothing was changed."
  restore "$backup" "$link"
  rm -f "$STATE/published"
  certbot renew --cert-name "$DOMAIN" --dry-run --no-random-sleep-on-renew >/dev/null 2>&1 ||
    echo "WARNING: the certificate renewal does not work with the earlier settings. Please check: sudo certbot renew --dry-run"
  say "The earlier Nginx settings are active again. The website stays private on this server."
}

private_note() {
  say "The website is running, but not public"
  echo "To view it, run on your own computer: ssh -N -L $PORT:127.0.0.1:$PORT root@$SERVER_IP"
  echo "and open http://localhost:$PORT. To publish it: sudo royal-capital publish"
}

status() {
  local name
  systemctl --no-pager --lines=0 status "$SERVICE" || true
  echo
  echo "Version:   $([ -n "$(current)" ] && version "$(current)" || echo none)"
  echo "Public:    $(is_live && echo yes || echo no)"
  echo "Email:     $([ -e "$STATE/email-verified" ] && echo on || echo off)"
  echo "Documents: $([ -e "$STATE/documents-approved" ] && echo approved || echo off)"
  echo "Indexing:  $([ -e "$STATE/indexing-approved" ] && echo on || echo off)"
  echo; journalctl -u "$SERVICE" -n 20 --no-pager
}

# Also used after a changed setting, which is part of the prerendered pages.
deploy() {
  build
  if is_live; then say "The new version is live: https://$DOMAIN"; else private_note; fi
}
# Applies a changed setting to the running version at once.
restart() {
  write_env
  [ -z "$(current)" ] || switch_to "$(current)" || die "The website did not start. See: sudo royal-capital status"
}

main() {
  local call="$*"
  case $call in
    "" | publish | unpublish | rollback | admin | status) ;;
    "email on" | "email off" | "documents on" | "documents off" | "indexing on" | "indexing off") ;;
    *) die "Use: sudo royal-capital [publish | unpublish | rollback | admin | email on|off | documents on|off | indexing on|off | status]" ;;
  esac
  [ "$(id -u)" = 0 ] || die "Please put sudo in front of the command."
  if [ "$call" = status ]; then status; exit 0; fi
  exec 9>"/run/lock/$SERVICE.lock"; flock -n 9 || die "The command is already running."
  if [ "$call" = unpublish ]; then unpublish; exit 0; fi
  prepare
  case $call in
    "") deploy ;;
    publish) publish ;;
    rollback) rollback ;;
    admin) ask_admin; restart; say "The new admin login is active." ;;
    "email on") email_on; deploy ;;
    "email off") rm -f "$STATE/email-verified"; restart; say "Email is off. The pages are updated now."; deploy ;;
    "documents on") documents_on ;;
    "documents off") find "$DOCUMENTS" -mindepth 1 -delete; rm -f "$STATE/documents-approved"; say "Document delivery is off." ;;
    "indexing on")
      confirm INDEX "May search engines list this website?" || die "Nothing was changed."
      touch "$STATE/indexing-approved"; deploy ;;
    "indexing off") rm -f "$STATE/indexing-approved"; deploy ;;
  esac
  exit 0
}

main "$@"
