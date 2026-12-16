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

# 1 port occupied by another application
python3 -m http.server 3320 --bind 127.0.0.1 >/dev/null 2>&1 & X=$!; sleep 1
run < /dev/null; ok "occupied port: stops, nothing created" "[ $c != 0 ] && grep -q 'used by another application.*http.server' /tmp/o && [ ! -e /opt/royal-capital ] && kill -0 $X"
kill $X; sleep 1
# 2 first deployment, private
run < <(printf 'admin@example.com\nold-exposed-password\nold-exposed-password\nnew-test-password-1\nnew-test-password-1\n')
ok "first deployment" "[ $c = 0 ]"; ok "old password refused" "grep -q 'used before' /tmp/o"
ok "stays private: Coming Soon unchanged" "soon && cmp -s /tmp/vh0 /etc/nginx/sites-available/$D && cmp -s /tmp/rc0 $RC"
ok "listens only on 127.0.0.1:3320" "ss -ltnH | awk '{print \$4}' | grep ':3320' | sort -u | grep -qx '127.0.0.1:3320'"
ok "noindex by default" "curl -sI http://127.0.0.1:3320/ | grep -qi 'x-robots-tag: noindex'"
E=/opt/royal-capital/shared/production.env
ok "email off by default, old key not used" "grep -qx 'ENQUIRY_DELIVERY_PROVIDER=' $E && grep -qx 'RESEND_API_KEY=' $E"
ok "contact form says unavailable" "loc /contact | grep -qi 'unavailable'"
ok "code not writable for the website" "! runuser -u royalcapital -- find -L /opt/royal-capital/current/ /opt/royal-capital/node /opt/royal-capital/releases -path '*/.next/cache' -prune -o -writable ! -type l -print 2>/dev/null | grep -q ."
ok "credentials unreadable for others" "! runuser -u nobody -- cat $E 2>/dev/null && ! runuser -u royalcapital -- ls /opt/royal-capital/state 2>/dev/null"
# 3 publication cancelled, backup failure, then published
run publish < /dev/null; ok "no approval, not published" "soon && grep -q 'not public' /tmp/o"
mkdir /tmp/fake; printf '#!/bin/sh\nexit 2\n' > /tmp/fake/tar; chmod +x /tmp/fake/tar
PATH=/tmp/fake:$PATH run publish < <(echo LIVE); ok "failed backup stops publication" "[ $c != 0 ] && grep -q 'backup of the Nginx settings failed' /tmp/o && soon && cmp -s /tmp/vh0 /etc/nginx/sites-available/$D"
printf '#!/bin/sh\necho no; exit 1\n' > /tmp/fake/certbot; chmod +x /tmp/fake/certbot; rm /tmp/fake/tar
PATH=/tmp/fake:$PATH run publish < <(echo LIVE); sleep 2; ok "failed renewal test restores everything" "[ $c != 0 ] && soon && cmp -s /tmp/vh0 /etc/nginx/sites-available/$D && cmp -s /tmp/rc0 $RC"
run publish < <(echo LIVE); ok "published" "[ $c = 0 ] && live"; ok "other website untouched" other
ok "renewal uses the new folder" "grep -q 'webroot_path = /opt/royal-capital/acme' $RC && [ \$(grep -c '= /opt/royal-capital/acme' $RC) = 3 ] && ! grep -q '/var/www' $RC"
certbot renew --cert-name $D --force-renewal --no-random-sleep-on-renew > /tmp/o 2>&1; ok "real renewal works with the new folder" "[ $? = 0 ] && ls -l $L/fullchain.pem | grep -q fullchain2 && grep -q '/opt/royal-capital/acme' $RC"
ok "http and www forwarding" "[ \"\$(pub -o /dev/null -w '%{redirect_url}' http://www.$D/x)\" = https://$D/x ]"
# 4 update
run < /dev/null; ok "update without approval keeps the version" "[ $c != 0 ] && [ \$(ls /opt/royal-capital/releases | wc -l) = 1 ] && live"
A=$(readlink -f /opt/royal-capital/current); run < <(echo LIVE); B=$(readlink -f /opt/royal-capital/current); ok "update with approval" "[ $c = 0 ] && [ $A != $B ] && live"
ok "command never replaced" "[ \"\$(sha256sum < /usr/local/bin/royal-capital)\" = \"$S\" ]"
# 5 rollback, and automatic return from a broken version
run rollback < /dev/null; ok "rollback" "[ $c = 0 ] && [ \$(readlink -f /opt/royal-capital/current) = $A ] && live"
mv $B/.next/BUILD_ID /tmp/; ln -sfn $B /opt/royal-capital/current; mv $A/.next/BUILD_ID /tmp/B2; mv /tmp/BUILD_ID $B/.next/; systemctl restart royal-capital; sleep 4
run rollback < /dev/null; ok "broken version returns to the running one" "[ $c != 0 ] && [ \$(readlink -f /opt/royal-capital/current) = $B ] && live"; mv /tmp/B2 $A/.next/BUILD_ID
# 6 email and documents
run email on < <(echo re_oldexposedkey); ok "old email key refused" "[ $c != 0 ] && grep -q 'used before' /tmp/o"
run email on < <(echo re_invalidtestkey); ok "refused key keeps email off" "[ $c != 0 ] && grep -q 'refused the test' /tmp/o && grep -qx 'RESEND_API_KEY=' $E"
openssl req -x509 -newkey rsa:2048 -nodes -days 30 -subj "/CN=api.resend.com" -addext "subjectAltName=DNS:api.resend.com" -keyout /tmp/rk.pem -out /tmp/rc.pem 2>/dev/null; cp /tmp/rc.pem /usr/local/share/ca-certificates/rs.crt; update-ca-certificates >/dev/null 2>&1
cat > /tmp/mail.py <<'P'
import http.server,ssl
class H(http.server.BaseHTTPRequestHandler):
    def do_POST(s):
        open("/tmp/mail","wb").write(s.rfile.read(int(s.headers["content-length"]))); s.send_response(200); s.end_headers(); s.wfile.write(b"{}")
h=http.server.HTTPServer(("127.0.0.9",443),H); c=ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER); c.load_cert_chain("/tmp/rc.pem","/tmp/rk.pem"); h.socket=c.wrap_socket(h.socket,server_side=True); h.serve_forever()
P
iptables -t nat -A OUTPUT -d 127.0.0.8 -p tcp --dport 443 -j DNAT --to 127.0.0.9:8443; sed -i 's/("127.0.0.9",443)/("127.0.0.9",8443)/' /tmp/mail.py; python3 /tmp/mail.py >/dev/null 2>&1 & sleep 1
echo "127.0.0.8 api.resend.com" >> /etc/hosts
run email on < <(echo re_newtestkey1; echo 12); ok "wrong code keeps email off" "[ $c != 0 ] && grep -q 'code is not correct' /tmp/o && grep -qx 'RESEND_API_KEY=' $E"; rm -f /tmp/mail
run email on < <(echo re_newtestkey1; until [ -s /tmp/mail ]; do sleep 1; done; sleep 1; grep -oE 'server: [0-9]{6}' /tmp/mail | cut -d' ' -f2; echo LIVE)
ok "email on after received code" "[ $c = 0 ] && grep -qx 'RESEND_API_KEY=re_newtestkey1' $E && ! loc /contact | grep -qi 'currently unavailable'"
I=/opt/royal-capital; printf '%%PDF-1.4 test' > $I/shared/documents/unapproved.pdf
run documents on < /dev/null; ok "unapproved document moved away" "[ ! -e $I/shared/documents/unapproved.pdf ] && [ -e $I/documents-inbox/unapproved.pdf ]"
run documents on < <(echo APPROVE); ok "documents approved" "[ $c = 0 ] && [ -e $I/shared/documents/unapproved.pdf ]"
run documents off; ok "documents off" "[ -z \"\$(ls -A $I/shared/documents)\" ]"
# 7 unpublish
run unpublish < <(echo OFFLINE); sleep 3; ok "unpublish restores the earlier state" "[ $c = 0 ] && soon && cmp -s /tmp/vh0 /etc/nginx/sites-available/$D && other"
sed -i "s/server_name other.test/server_name other.test $D/" /etc/nginx/sites-available/other; systemctl reload nginx 2>/dev/null
run publish < <(echo LIVE); ok "shared Nginx file refused" "[ $c != 0 ] && grep -q 'also serves: other.test' /tmp/o && other"
run status < /dev/null; ok "status" "[ $c = 0 ]"
journalctl -u royal-capital --no-pager | grep -iE 'EACCES|EROFS|read-only|permission denied' | head -5 > /tmp/o; ok "no write errors in the log" "[ ! -s /tmp/o ]"
finish
