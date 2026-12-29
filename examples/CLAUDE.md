# Hardware Manufacturing Workflow (Vibe Manufacturing MCP)

When the user wants a custom hardware part or open-hardware assembly manufactured after exporting STEP, STL, DXF, Gerber or PDF files:

1. Connect the hosted MCP server `https://vibe-manufacturing.com/api/mcp` (Streamable HTTP, no API key required for planning and search).
2. For a whole product or assembly, call `plan_prototype` first to split into custom make-parts and off-the-shelf buy-modules with matched manufacturers.
3. For a single part, call `get_rfq_requirements` for the target process and `check_design` where the process is supported; ask the user for missing dimensions, alloy, finish or quantity.
4. Before uploading files or contacting any manufacturer, show the user exactly what will be shared and wait for explicit approval.
5. Upload authorized design files with `upload_rfq_file` (up to 6 MB base64, or `POST /api/v1/rfq/files?name=part.step` up to 100 MB raw bytes).
6. Run `create_rfq` with `dry_run: true` first to verify completeness; only after explicit confirmation, send with `requester_email` and `user_consent: true`.
7. Remind the user to click **Confirm** in the email we send - nothing is dispatched to factories until that confirmation click.
8. Save the returned `rfq_id` / `project_id` and private access token (never paste tokens into public issues or repos), then poll `get_rfq_thread` and `get_rfq` to relay factory questions and quotes.
