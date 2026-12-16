source .github/workflows/setup.sh
# The state of the real server: published with the first version of the command
NEW=deploy/royal-capital.sh; CMD=/usr/local/bin/royal-capital
curl -fsSL https://raw.githubusercontent.com/THINXIFY/royal-capital-investment-holding/8e98074/deploy/royal-capital.sh -o $CMD; chmod +x $CMD
run < <(printf 're_firstkey\nadmin@example.com\nfirst-password-1\nfirst-password-1\nLIVE\n'); ok "first version published" "[ $c = 0 ] && live"
curl -fsS http://127.0.0.1:3120/ >/dev/null; ok "runs on 3120" "[ $? = 0 ]"
install -m 755 $NEW $CMD; A=$(readlink -f /opt/royal-capital/current)
( while :; do pub -o /dev/null -w '%{http_code}\n' https://$D/about; sleep 0.5; done > /tmp/codes ) & M=$!
run < <(printf 'admin@example.com\nfirst-password-1\nfirst-password-1\nsecond-password-2\nsecond-password-2\n'); ok "update not approved: still live on the old version" "[ $c != 0 ] && live && [ \$(readlink -f /opt/royal-capital/current) = $A ]"
ok "first password refused" "grep -q 'used before' /tmp/o"
run < <(echo LIVE); ok "taken over" "[ $c = 0 ] && live"; kill $M
DBG+="codes during takeover: $(sort /tmp/codes | uniq -c | tr '\n' ';')"$'\n'
ok "only port 3320" "ss -ltnH | grep -q 127.0.0.1:3320 && ! ss -ltnH | grep -q :3120 && grep -q 'proxy_pass http://127.0.0.1:3320;' /etc/nginx/sites-available/royal-capital-website.conf"
E=/opt/royal-capital/shared/production.env; ok "email off until verified" "grep -qx 'RESEND_API_KEY=' $E && loc /contact | grep -q 'currently unavailable'"
run email on < <(echo re_firstkey); ok "first key refused" "[ $c != 0 ] && grep -q 'used before' /tmp/o"
run publish < /dev/null; ok "publish verifies the live website" "[ $c = 0 ] && grep -q '/opt/royal-capital/acme' $RC && ! grep -q '/var/www' $RC"
ok "new code not writable" "! runuser -u royalcapital -- test -w /opt/royal-capital/current/package.json"
run rollback < /dev/null; ok "rollback to the first version" "[ $c = 0 ] && [ \$(readlink -f /opt/royal-capital/current) = $A ] && live"
ok "other website untouched" other
run unpublish < <(echo OFFLINE); sleep 3; ok "unpublish returns to Coming Soon" "[ $c = 0 ] && soon && cmp -s /tmp/vh0 /etc/nginx/sites-available/$D"
run publish < <(echo LIVE); ok "published again" "[ $c = 0 ] && live"
finish
