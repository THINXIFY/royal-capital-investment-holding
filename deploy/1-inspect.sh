#!/usr/bin/env bash
# Read-only overview of the server. Changes nothing and prints no secrets.
set -u
h() { printf '\n== %s\n' "$1"; }
h System; . /etc/os-release; echo "$PRETTY_NAME, $(uname -m), $(nproc) CPU"; free -h; df -h /var/www
h Tools; nginx -v 2>&1; certbot --version 2>&1; git --version; openssl version; curl --version | head -1
h "Nginx test"; nginx -t 2>&1 | tail -2
h "Websites"; grep -RhoE '^\s*(server_name|listen)\s[^;]+' /etc/nginx/sites-enabled/ /etc/nginx/conf.d/ 2>/dev/null | sed 's/^\s*//' | sort | uniq -c
h "Listening ports"; ss -ltnp | awk '{print $4, $6}'
h "Process managers"; systemctl list-units --type=service --state=running --no-pager --plain | grep -iE 'pm2|node|docker|php|postgres|mysql|redis'; command -v pm2 docker
h "Certificate renewal"; systemctl list-timers --no-pager 2>/dev/null | grep -i certbot
h Firewall; ufw status 2>/dev/null | head -20
h "Conflicts with this project (should be empty)"; grep -Rl royal-capital /etc/nginx /etc/systemd/system 2>/dev/null; ls -d /var/www/royal-capital-investment-holding 2>/dev/null; getent passwd royalcapital
exit 0
