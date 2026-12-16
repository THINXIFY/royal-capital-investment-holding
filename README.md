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

| Command             | Purpose                  |
| ------------------- | ------------------------ |
| `npm run dev`       | Development server       |
| `npm run typecheck` | TypeScript check         |
| `npm run lint`      | ESLint                   |
| `npm run build`     | Production build         |
| `npm start`         | Run the production build |

Company details are kept in `src/config/company.ts`, page content in `src/data/`, and design tokens in `src/styles/tokens.css` (see `docs/DESIGN-SYSTEM.md`).

## Environment variables

Set locally in `.env.local`, and on the server in `shared/production.env`. Never commit real values.

| Variable                             | Required     | Purpose                                                               |
| ------------------------------------ | ------------ | --------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`               | No           | Site address. Default: the domain in `company.ts`                     |
| `NEXT_PUBLIC_ALLOW_INDEXING`         | No           | `true` allows search engines. Default: not allowed                    |
| `ENQUIRY_DELIVERY_PROVIDER`          | For email    | `resend`                                                              |
| `RESEND_API_KEY`                     | For email    | Resend key with sending access only                                   |
| `ENQUIRY_FROM_EMAIL`                 | For email    | Sender on the verified domain                                         |
| `ENQUIRY_TO_EMAIL`                   | For email    | Inbox for enquiries                                                   |
| `DOCUMENTS_FROM_EMAIL`               | No           | Separate sender for document requests                                 |
| `DOCUMENTS_DIR`                      | No           | Folder with the private PDFs. Default: `private/documents`            |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH` | For `/admin` | Admin sign-in. Create the hash with `node scripts/admin-password.mjs` |
| `ADMIN_DB_PATH`                      | No           | SQLite file. Default: `.data/admin.db`                                |
| `TRUSTED_PROXY_HOPS`                 | No           | Reverse proxies in front of the app. Default: 1                       |

Without email settings, the contact form and document requests say that they are unavailable. Nothing is reported as sent unless the email provider accepted it.

## Production deployment

For an Ubuntu server with Nginx and certbot that also hosts other projects. The website runs as its own user and systemd service, with its own Node.js, on a free port bound to `127.0.0.1`. Nginx files of other websites are never changed.

**First installation**

```bash
sudo curl -fsSL https://raw.githubusercontent.com/THINXIFY/royal-capital-investment-holding/main/deploy/royal-capital.sh -o /usr/local/bin/royal-capital
sudo chmod +x /usr/local/bin/royal-capital
sudo royal-capital
```

It asks for the Resend key and the admin login, builds and starts the website, and publishes it on the domain after you type `LIVE`.

**Every update:** push to `main`, then run `sudo royal-capital`. The running version stays online during the build, and returns if the new one does not start.

| Command                       |                                                       |
| ----------------------------- | ----------------------------------------------------- |
| `sudo royal-capital`          | Install or update                                     |
| `sudo royal-capital settings` | Change the Resend key or the admin login, then update |
| `sudo royal-capital live`     | Publish without building again                        |
| `sudo royal-capital status`   | Overview and latest log lines                         |

**DNS records:** `A @ 2.25.169.72` and `A www 2.25.169.72`.

| In `/opt/royal-capital` |                                                                                                 |
| ----------------------- | ----------------------------------------------------------------------------------------------- |
| `releases/`, `current`  | Last three versions, and the running one                                                        |
| `shared/production.env` | Settings                                                                                        |
| `shared/documents/`     | Private PDFs (every PDF here is sent to confirmed visitors). Run the command after adding files |
| `shared/data/`          | SQLite database. Include it in the backups                                                      |
| `backup/`               | Previous Nginx settings of this domain                                                          |

### Search engines

Indexing is off by default. After approval, set `NEXT_PUBLIC_ALLOW_INDEXING=true` in `production.env` and deploy again.
