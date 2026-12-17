# Private documents

Every PDF placed directly in this folder is attached to the email that visitors
receive after verifying their address through "Request Private Documents".

- Add only final documents approved for this audience: **all** PDFs here are sent.
- The file name is what the recipient sees, e.g. `Royal Capital - Company Profile.pdf`.
- Other file types, hidden files and sub-folders are ignored.
- Keep the total size under 28 MB (email provider limit).
- The folder is outside `public/`, so the files have no web address.
- PDFs here are tracked in GitHub. Anyone with access to the repository can
  read them. Use this folder only for documents cleared for that audience.
- The VPS sends from a separate delivery folder. Follow the [VPS document
  deployment instructions](../../README.md#deploy-the-document-pdfs) after
  adding or replacing PDFs here.

Without any PDF, or without email settings (see `.env.example`), the website says
that online requests are unavailable and sends nothing.
