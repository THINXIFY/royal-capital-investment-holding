#!/usr/bin/env bash
# Simulated server: real public DNS (address added to lo), trusted test CA
# (Pebble) with a real certbot certificate, a second website, old deployment.
D=royal-capital-investment-holding.com; IP=2.25.169.72; R=""; DBG=""
ok() { if eval "$2"; then R+="ok   $1"$'\n'; else R+="FAIL $1"$'\n'; DBG+="--- $1: $(tail -n 14 /tmp/o | cut -c1-260)"$'\n'; fi; }
finish() { for t in RESULT DEBUG; do v=$R; [ $t = DEBUG ] && v=$DBG; echo "::notice title=$t::$(printf '%s' "$v" | tail -c 3800 | sed 's/%/%25/g;s/\x1b\[[0-9;]*m//g' | sed ':a;N;$!ba;s/\n/%0A/g')"; done; ! grep -q FAIL <<<"$R"; exit; }
run() { royal-capital "$@" > /tmp/o 2>&1; c=$?; cat /tmp/o; echo "=> $c"; }
pub() { curl -s --max-time 20 --doh-url https://dns.google/dns-query "$@"; }
soon() { pub "https://$D/" | grep -q 'Coming Soon'; }
live() { pub "https://$D/" | grep 'Royal Capital Investment Holding AG' >/dev/null; }
other() { [ "$(curl -s -H 'Host: other.test' http://127.0.0.1/)" = OTHER ]; }
loc() { curl -s "http://127.0.0.1:3320$1"; }
export BRANCH=deploy-test

ip addr add $IP/32 dev lo
apt-get update -qq; apt-get install -y -qq nginx curl certbot >/dev/null; systemctl start nginx
# Test certificate authority
mkdir -p /tmp/pb; cd /tmp/pb
curl -fsSL -o pb.tgz https://github.com/letsencrypt/pebble/releases/latest/download/pebble-linux-amd64.tar.gz && tar xzf pb.tgz; P=$(find . -name pebble -type f | head -1); chmod +x "$P"
openssl req -x509 -newkey rsa:2048 -nodes -days 30 -subj "/CN=localhost" -addext "subjectAltName=DNS:localhost" -keyout k.pem -out c.pem 2>/dev/null
echo '{"pebble":{"listenAddress":"127.0.0.1:14000","managementListenAddress":"127.0.0.1:15000","certificate":"c.pem","privateKey":"k.pem","httpPort":80,"tlsPort":443,"ocspResponderURL":"","externalAccountBindingRequired":false}}' > cfg.json
PEBBLE_VA_NOSLEEP=1 PEBBLE_WFE_NONCEREJECT=0 nohup "$P" -config cfg.json > pb.log 2>&1 & sleep 3
cp c.pem /usr/local/share/ca-certificates/pb.crt; curl -sk https://localhost:15000/roots/0 > /usr/local/share/ca-certificates/pbroot.crt; update-ca-certificates >/dev/null 2>&1
export REQUESTS_CA_BUNDLE=/etc/ssl/certs/ca-certificates.crt
cd - >/dev/null
mkdir -p /etc/letsencrypt; printf 'server = https://localhost:14000/dir\nagree-tos = true\nregister-unsafely-without-email = true\n' > /etc/letsencrypt/cli.ini
# Earlier state of the server: old folder with exposed credentials, old webroot, Coming Soon
O=/var/www/$D; mkdir -p $O/shared $O/acme /var/www/soon /var/www/other
useradd --system --user-group --home-dir $O --no-create-home --shell /usr/sbin/nologin royalcapital
echo "Coming Soon" > /var/www/soon/index.html; echo OTHER > /var/www/other/index.html
printf 'server { listen 80; server_name %s www.%s; root %s/acme; }\n' $D $D $O > /etc/nginx/sites-available/$D
ln -s /etc/nginx/sites-available/$D /etc/nginx/sites-enabled/
printf 'server {\n listen 80;\n server_name other.test;\n root /var/www/other;\n}\n' > /etc/nginx/sites-available/other; ln -s /etc/nginx/sites-available/other /etc/nginx/sites-enabled/
systemctl reload nginx; sleep 1
certbot certonly --non-interactive --webroot -w $O/acme -d $D -d www.$D --cert-name $D > /tmp/o 2>&1; ok "test certificate issued" "[ -s /etc/letsencrypt/live/$D/fullchain.pem ]"
L=/etc/letsencrypt/live/$D; RC=/etc/letsencrypt/renewal/$D.conf; cp $RC /tmp/rc0
cat > /etc/nginx/sites-available/$D <<C
server { listen 80; server_name $D www.$D;
  location /.well-known/acme-challenge/ { root $O/acme; }
  location / { return 301 https://$D\$request_uri; } }
server { listen 443 ssl;
  server_name $D www.$D; root /var/www/soon;
  ssl_certificate $L/fullchain.pem; ssl_certificate_key $L/privkey.pem; }
C
systemctl reload nginx; sleep 2; cp /etc/nginx/sites-available/$D /tmp/vh0
/usr/bin/node -v >/dev/null 2>&1; N=$(command -v node || ls /opt/hostedtoolcache/node/*/x64/bin/node | head -1)
H=$(echo old-exposed-password | "$N" scripts/admin-password.mjs)
printf 'RESEND_API_KEY=re_oldexposedkey\nADMIN_EMAIL=a@b.ch\n%s\n' "$H" > $O/shared/production.env
ok "baseline: Coming Soon with trusted TLS" soon
install -m 755 deploy/royal-capital.sh /usr/local/bin/royal-capital; S=$(sha256sum < /usr/local/bin/royal-capital)

DBG+="N=$N H=${H:0:30} file: $(ls -la $O/shared; cut -c1-30 $O/shared/production.env)"$'\n'
