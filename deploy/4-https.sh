#!/usr/bin/env bash
# Checks DNS, obtains the Let's Encrypt certificate and switches to HTTPS.
cd "$(dirname "$0")" && . ./config.sh
need_root
command -v certbot >/dev/null || die "certbot is missing."
for host in "$DOMAIN" "www.$DOMAIN"; do
  found=$(curl -fsS "https://dns.google/resolve?name=$host&type=A" | grep -oE '"data": ?"[0-9.]+"' | grep -oE '[0-9]+(\.[0-9]+){3}' | sort -u | paste -sd' ') || true
  [ "$found" = "$SERVER_IP" ] || die "$host points to '${found:-nothing}', expected $SERVER_IP. Correct the DNS records first."
done
# certonly: certbot does not edit any Nginx file. Renewal uses the same folder.
certbot certonly --webroot -w "$APP/acme" -d "$DOMAIN" -d "www.$DOMAIN" \
  --cert-name "$DOMAIN" --keep-until-expiring --deploy-hook "nginx -t && systemctl reload nginx"
install_vhost nginx-https.template
certbot renew --cert-name "$DOMAIN" --dry-run
systemctl list-timers --no-pager | grep -i certbot || echo "WARNING: no certbot timer found. Automatic renewal needs one."
curl -sS -o /dev/null -w "https://$DOMAIN answers with %{http_code} (401 = password protection is active)\n" "https://$DOMAIN/"
