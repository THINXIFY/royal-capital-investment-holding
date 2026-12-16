#!/usr/bin/env bash
# One-time setup: user, folders, private Node.js, service and HTTP virtual host.
# Safe to run again: existing settings, documents and data are kept.
cd "$(dirname "$0")" && . ./config.sh
need_root
for tool in nginx git curl tar ss openssl; do command -v $tool >/dev/null || die "$tool is missing."; done
[ -d /etc/nginx/sites-enabled ] || die "This server does not use sites-enabled. Please send the output of 1-inspect.sh."
if grep -RlE "server_name[^;]*$DOMAIN" /etc/nginx/sites-enabled/ 2>/dev/null | grep -vx "/etc/nginx/sites-enabled/$DOMAIN"; then
  die "Another virtual host already uses $DOMAIN."
fi

id "$APP_USER" >/dev/null 2>&1 || useradd --system --user-group --home-dir "$APP" --no-create-home --shell /usr/sbin/nologin "$APP_USER"
install -d -m 755 "$APP" "$APP/acme"
install -d -m 755 -o "$APP_USER" -g "$APP_USER" "$APP/releases" "$APP/.npm"
install -d -m 750 -o root -g "$APP_USER" "$APP/shared" "$APP/shared/documents"
install -d -m 700 -o "$APP_USER" -g "$APP_USER" "$APP/shared/data"

# Node.js for this project only: other projects keep the version they use.
if [ "$("$APP/node/bin/node" -v 2>/dev/null || true)" != "$NODE_VERSION" ]; then
  case $(uname -m) in x86_64) arch=x64 ;; aarch64) arch=arm64 ;; *) die "Unsupported processor." ;; esac
  file=node-$NODE_VERSION-linux-$arch.tar.gz
  tmp=$(mktemp -d)
  (cd "$tmp" && curl -fsSLO "https://nodejs.org/dist/$NODE_VERSION/$file" \
    && curl -fsSL "https://nodejs.org/dist/$NODE_VERSION/SHASUMS256.txt" | grep " $file\$" | sha256sum -c -)
  rm -rf "$APP/node"; mkdir "$APP/node"
  tar -xzf "$tmp/$file" -C "$APP/node" --strip-components=1 --no-same-owner
  rm -rf "$tmp"
fi

# First port that nothing listens on and no configuration mentions.
if [ ! -s "$APP/shared/port" ]; then
  for port in $(seq 3120 3199); do
    ss -ltnH | awk '{print $4}' | grep -q ":$port\$" && continue
    grep -RqsE "[:= ]$port\b" /etc/nginx /etc/systemd/system && continue
    echo "$port" > "$APP/shared/port"; break
  done
fi
port=$(cat "$APP/shared/port") || die "No free port found."

if [ ! -e "$APP/shared/production.env" ]; then
  install -m 640 -o root -g "$APP_USER" production.env.example "$APP/shared/production.env"
fi

sed -e "s|@APP@|$APP|g" -e "s|@USER@|$APP_USER|g" -e "s|@PORT@|$port|g" service.template > "/etc/systemd/system/$SERVICE.service"
systemctl daemon-reload
systemctl enable "$SERVICE" >/dev/null

# Password protection until the launch is approved (see 5-go-live.sh).
if [ ! -e "$ACCESS" ]; then
  echo "Choose the password visitors need before the launch (user name: preview)."
  hash=$(openssl passwd -apr1)
  group=$(ps -o group= -C nginx | grep -v root | head -1 | tr -d ' ' || true)
  (umask 077; echo "preview:$hash" > "$HTPASSWD")
  chown "root:${group:-www-data}" "$HTPASSWD"; chmod 640 "$HTPASSWD"
  printf 'auth_basic "Private preview";\nauth_basic_user_file %s;\n' "$HTPASSWD" > "$ACCESS"
fi
[ -e "/etc/letsencrypt/live/$DOMAIN/fullchain.pem" ] || install_vhost nginx-http.template

echo
echo "Ready. Internal port: $port"
echo "Next: sudo nano $APP/shared/production.env, then sudo bash 3-deploy.sh"
