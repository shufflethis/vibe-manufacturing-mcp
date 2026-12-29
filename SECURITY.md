# Security Policy

## Human-in-the-Loop Guarantee

- All 14 discovery, prototype-planning, and DFM tools on `https://vibe-manufacturing.com/api/mcp` are strictly **read-only** and require no authentication.
- Write tools (`create_project`, `create_rfq`, `submit_quote_request`) require explicit `user_consent: true`, and **no contract manufacturer is emailed until the human buyer clicks the confirmation link sent to their own mailbox**.
- Uploaded CAD/drawing files stay private, are shared only with factories matched to that specific request via 7-day expiring links, and are deleted automatically after 60 days of inactivity (or earlier via `DELETE /api/v1/files/{file_id}`).

## Token Hygiene

Never commit or paste private access tokens into issues, pull requests, or shared chats:
- Project tokens (`pt_...`)
- RFQ tokens (`rt_...`)
- Supplier tokens (`st_...`)
- OAuth 2.1 tokens (`at_...`)

If a supplier token is exposed, rotate it immediately on your manage page at https://vibe-manufacturing.com/suppliers/manage.

## Reporting a Vulnerability

Please report security issues privately to **go@vibe-manufacturing.com** with reproduction steps. We review reports promptly and do not require public disclosure before remediation.
