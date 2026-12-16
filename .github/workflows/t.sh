source .github/workflows/setup.sh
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
DBG+="writable: $(runuser -u royalcapital -- find -L /opt/royal-capital/current/ /opt/royal-capital/node /opt/royal-capital/releases -path '*/.next/cache' -prune -o -writable ! -type l -print 2>&1 | head -5)"$'\n'
DBG+="retired: $(cut -c1-40 /opt/royal-capital/state/retired 2>&1; ls -la $O/shared)"$'\n'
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
