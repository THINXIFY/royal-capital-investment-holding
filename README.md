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

Company details are kept in `src/config/company.ts`, search result texts in `src/data/seo.ts`, structured data in `src/lib/structured-data.ts`, page content in `src/data/`, and design tokens in `src/styles/tokens.css` (see `docs/DESIGN-SYSTEM.md`).

## Environment variables

Set locally in `.env.local`, and on the server by the deployment command. Never commit real values.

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

For the Ubuntu server with Nginx and certbot that also hosts other projects. One command, `deploy/royal-capital.sh`, runs the website as its own user and systemd service, with its own Node.js, in `/opt/royal-capital` on `127.0.0.1:3320`. It stops if another application uses that port, and never changes the Nginx files of other websites.

**Install the command, or replace it with a new version** (it never replaces itself):

```bash
sudo curl -fsSL https://raw.githubusercontent.com/THINXIFY/royal-capital-investment-holding/main/deploy/royal-capital.sh -o /usr/local/bin/royal-capital
sudo chmod 755 /usr/local/bin/royal-capital
```

| Command                           |                                                                                                                                |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `sudo royal-capital`              | Builds and starts the latest `main`. Private until published; a public website asks for approval before the switch             |
| `sudo royal-capital publish`      | Checks content, DNS and certificate, asks for approval, then switches the domain. On a public website: checks everything again |
| `sudo royal-capital rollback`     | Returns to the previous version                                                                                                |
| `sudo royal-capital unpublish`    | Restores the Nginx settings from before the publication                                                                        |
| `sudo royal-capital admin`        | New admin login                                                                                                                |
| `sudo royal-capital email on`     | Takes a new Resend key and turns email on once the code from a test message was entered                                        |
| `sudo royal-capital documents on` | Approves the PDFs in `/opt/royal-capital/documents-inbox` for delivery                                                         |
| `sudo royal-capital indexing on`  | Allows search engines                                                                                                          |
| `sudo royal-capital status`       | Overview and latest log lines                                                                                                  |

`email`, `documents` and `indexing` are off by default and can be turned `off` again. Keys and passwords used earlier on the server are refused. If a new version or a publication does not pass its checks, the state before is restored.

**View the website before publishing:** run `ssh -N -L 3320:127.0.0.1:3320 root@2.25.169.72` on your own computer and open `http://localhost:3320`.

**DNS records:** `A @ 2.25.169.72` and `A www 2.25.169.72`, no AAAA records.

**Back up** `/opt/royal-capital/shared`, `/opt/royal-capital/state` and `/opt/royal-capital/backup`.

### Deploy the document PDFs

On the VPS, deploy the latest `main`, copy its PDFs to the document inbox, and
activate them for OTP delivery.

```bash
sudo royal-capital &&
  sudo install -m 600 -t /opt/royal-capital/documents-inbox -- /opt/royal-capital/current/private/documents/*.pdf &&
  sudo royal-capital documents on
```

Review the filenames the command prints before typing `APPROVE`. It activates
every PDF in the inbox, including any from an earlier upload. If `sudo
royal-capital status` reports `Email: off`, run `sudo royal-capital email on` and
complete the Resend confirmation. Request the documents on the Contact page
using an inbox you can access, enter the emailed code, and check that the
follow-up email contains all the expected PDFs.
