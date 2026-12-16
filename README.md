# Royal Capital Investment Holding AG

Corporate website of Royal Capital Investment Holding AG, Zug, Switzerland: 29 public pages, a contact form, private document requests confirmed by email code, and a small administration area.

Production address: https://royal-capital-investment-holding.com

## Technology

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 4, GSAP, Motion, Lenis
- Zod for validation, Resend for email delivery
- SQLite (built into Node.js) for document requests and admin sessions

## Local development

Requires Node.js 22.13 or newer.

```bash
npm ci
cp .env.example .env.local
npm run dev -- -p 4321
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | ESLint |
| `npm run build` | Production build |
| `npm start` | Run the production build |

Company details are kept in `src/config/company.ts`, page content in `src/data/`, and design tokens in `src/styles/tokens.css` (see `docs/DESIGN-SYSTEM.md`).

## Environment variables

Set locally in `.env.local`, and on the server in `shared/production.env`. Never commit real values.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | No | Site address. Default: the domain in `company.ts` |
| `NEXT_PUBLIC_ALLOW_INDEXING` | No | `true` allows search engines. Default: not allowed |
| `ENQUIRY_DELIVERY_PROVIDER` | For email | `resend` |
| `RESEND_API_KEY` | For email | Resend key with sending access only |
| `ENQUIRY_FROM_EMAIL` | For email | Sender on the verified domain |
| `ENQUIRY_TO_EMAIL` | For email | Inbox for enquiries |
| `DOCUMENTS_FROM_EMAIL` | No | Separate sender for document requests |
| `DOCUMENTS_DIR` | No | Folder with the private PDFs. Default: `private/documents` |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH` | For `/admin` | Admin sign-in. Create the hash with `node scripts/admin-password.mjs` |
| `ADMIN_DB_PATH` | No | SQLite file. Default: `.data/admin.db` |
| `TRUSTED_PROXY_HOPS` | No | Reverse proxies in front of the app. Default: 1 |

Without email settings, the contact form and document requests say that they are unavailable. Nothing is reported as sent unless the email provider accepted it.

## Production deployment

For an Ubuntu server with Nginx and certbot that also hosts other projects. The website runs as its own user and systemd service, with its own Node.js, on a free port bound to `127.0.0.1`.

```bash
git clone https://github.com/THINXIFY/royal-capital-investment-holding.git ~/royal-capital-deploy
cd ~/royal-capital-deploy/deploy

sudo bash 1-inspect.sh    # read-only overview of the server
sudo bash 2-setup.sh      # user, folders, service, virtual host
sudo nano /var/www/royal-capital-investment-holding/shared/production.env
sudo bash 3-deploy.sh     # build and start
sudo bash 4-https.sh      # DNS check, certificate, HTTPS
sudo bash 5-go-live.sh    # removes the preview password, after approval
```

**DNS records:** `A @ 2.25.169.72` and `A www 2.25.169.72`.

**Updates:** push to `main`, then run `git pull` and `sudo bash 3-deploy.sh` in the same folder. If the new version does not start, the previous one is restored.

| On the server | |
| --- | --- |
| `releases/`, `current` | Last three versions, and the running one |
| `shared/production.env` | Settings |
| `shared/documents/` | Private PDFs (every PDF here is sent to confirmed visitors) |
| `shared/data/` | SQLite database. Include it in the backups |
| `journalctl -u royal-capital` | Application log |
| `systemctl restart royal-capital` | Restart this website only |

### Search engines

Indexing is off by default. After approval, set `NEXT_PUBLIC_ALLOW_INDEXING=true` in `production.env` and deploy again.
