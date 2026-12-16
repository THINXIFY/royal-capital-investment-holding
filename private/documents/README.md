# Private documents

Every PDF placed directly in this folder is attached to the email that visitors
receive after verifying their address through "Request Private Documents".

- Add only final documents approved for this audience: **all** PDFs here are sent.
- The file name is what the recipient sees, e.g. `Royal Capital - Company Profile.pdf`.
- Other file types, hidden files and sub-folders are ignored.
- Keep the total size under 28 MB (email provider limit).
- The folder is outside `public/`, so the files have no web address.
- PDFs here are excluded from git. Copy them to the server separately, or set
  `DOCUMENTS_DIR` to another folder on the server.

Without any PDF, or without email settings (see `.env.example`), the website says
that online requests are unavailable and sends nothing.
