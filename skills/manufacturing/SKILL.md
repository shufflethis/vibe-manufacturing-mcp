---
name: manufacturing
description: Find contract manufacturers, check typical design-for-manufacturing rules, estimate product costs, and prepare or follow up manufacturing quote requests through Vibe Manufacturing. Use for sourcing and getting physical parts made.
---

Use the connected Vibe Manufacturing MCP tools. If they are unavailable, explain
that the connection must be enabled; do not invent supplier results or claim a
request was sent.

## Find and compare manufacturers

Use `find_suppliers` for country, process and city filters, or
`match_manufacturers` for a structured part specification. Use the process and
material identifiers exposed by the current tool schemas. Ask for missing
requirements only when needed for the requested result.

Include returned company/profile links and explain matching evidence. Treat
certifications as company statements unless independently verified. A ranking
does not guarantee capacity, price, lead time or acceptance of an order.

Use `get_design_rules` and `check_design` for supported processes and numeric
parameters supplied by the user. State units. These are typical guidelines,
not CAD analysis or engineering certification; a factory's specific rules take
precedence. Use `estimate_product_cost` for an assumption-based estimate, not a
supplier quotation.

## Prepare and send quote requests

Read `get_rfq_requirements` for the selected process before creating an RFQ.
Collect the necessary specification and review missing or recommended items.
Use `create_rfq` with `dry_run: true` to check completeness when its required
inputs are available. A dry run does not send or save a request.

Before uploading files or sending a request, show what will be shared and
with whom. Proceed only after the user agrees; preserve authorization already
given for that exact action. Set `user_consent` truthfully. Use
`upload_rfq_file` only for authorized files and pass returned file IDs into the
RFQ. Do not interpret interest in manufacturers as permission to contact them.

Use `get_rfq` and `get_rfq_thread` with the request's access token to read its
status and conversation. Use `send_rfq_message` only for a user-authorized
message to the intended recipients. Supplier quote submission requires the
supplier's own token and their authorization.

Keep access tokens out of public links, listing materials and shared reports.
If a write times out, check the request status when possible before retrying;
do not send duplicate inquiries blindly. Report success only when the tool
confirms it, and distinguish prepared drafts from submitted requests.
