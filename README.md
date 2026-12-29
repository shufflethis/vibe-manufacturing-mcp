# Vibe Manufacturing MCP

Hosted, remote [Model Context Protocol (MCP)](https://modelcontextprotocol.io) server, agent skill, and open `manufacturer.json` v1 specification from **[vibe-manufacturing.com](https://vibe-manufacturing.com)**.

Connect Claude Code, Cursor, Codex, Gemini CLI, Claude Desktop or ChatGPT directly to **144,000+ indexed contract manufacturers across 54 countries** with **28 live MCP tools** and **0% order commission**.

- **MCP Endpoint:** `https://vibe-manufacturing.com/api/mcp` (Streamable HTTP, `2025-06-18`, no sign-up or API key for planning & search)
- **Registry ID:** `com.vibe-manufacturing/manufacturer-finder` ([Official MCP Registry](https://registry.modelcontextprotocol.io))
- **Agent Docs:** https://vibe-manufacturing.com/agents
- **Open Hardware + AI Agents Guide (2027):** https://vibe-manufacturing.com/guides/open-hardware-manufacturing-with-ai-agents
- **Server Card:** https://vibe-manufacturing.com/.well-known/mcp.json
- **Open Data (ODbL 1.0):** https://vibe-manufacturing.com/data
- **Community (EN / 中文):** [Discord](https://discord.gg/WMYfCjunVb) · [X (@viManufacturing)](https://x.com/viManufacturing) · [LinkedIn](https://www.linkedin.com/company/145611169/)

---

## Quick Start

### Claude Code
```bash
claude mcp add --transport http vibe-manufacturing https://vibe-manufacturing.com/api/mcp
```

### OpenAI Codex CLI
```bash
codex mcp add vibe-manufacturing --url https://vibe-manufacturing.com/api/mcp
```

### Cursor, Windsurf, VS Code & `.mcp.json` clients
See [`examples/mcp-configs/claude-code-and-cursor.mcp.json`](examples/mcp-configs/claude-code-and-cursor.mcp.json):
```json
{
  "mcpServers": {
    "vibe-manufacturing": {
      "type": "http",
      "url": "https://vibe-manufacturing.com/api/mcp"
    }
  }
}
```

### Claude Desktop & ChatGPT
Add a custom remote MCP connector with the URL:
```text
https://vibe-manufacturing.com/api/mcp
```

### stdio-only clients
Bridge over stdio with `mcp-remote`:
```bash
npx mcp-remote https://vibe-manufacturing.com/api/mcp
```

### Verify live connectivity (zero dependencies)
```bash
node examples/smoke-test.mjs
```

---

## All 28 Live MCP Tools

### 1. Prototype Planning, Directory & DFM (14 read-only tools, no auth)

| Tool | What it does |
| --- | --- |
| `plan_prototype` | Splits a product description into custom make-parts (process, material, factory requirements, ranked matches) and off-the-shelf buy-modules. |
| `match_manufacturers` | Ranks contract manufacturers for a structured part spec (process, materials, certifications, quantity, CAD formats, `manufacturing_country`, `ship_to_country`, tolerance). |
| `find_suppliers` | Lists manufacturers in the directory by country, process and city. |
| `find_registered_businesses` | Finds directly contactable legal-entity establishments from official registries (e.g. Mexico INEGI DENUE, US SAM.gov), including shops without websites. |
| `get_design_rules` | Returns typical DFM guidelines, tolerances, file formats, pre-RFQ checklists and common mistakes per process. |
| `check_design` | Runs numeric DFM checks (`pass` / `warn` / `fail`) against typical limits (wall thickness, hole diameter, bend radius, draft angle, etc.). |
| `get_rfq_requirements` | Lists required and recommended fields for quoting a specific manufacturing process before sending an RFQ. |
| `estimate_product_cost` | Estimates landed unit cost and target selling price for a margin assumption (USD). |
| `get_playbook_step` | Reads one of the 13 hardware manufacturing playbook steps with checklists. |
| `list_manufacturing_tools` | Lists AI CAD, EDA/PCB, CAM, PLM and rapid quoting tools with pros and cons. |
| `search` | Searches guides, tools and manufacturers; returns IDs for `fetch`. |
| `fetch` | Fetches full text of a guide or manufacturer profile returned by `search`. |
| `search_site` | Free-text search across playbook, guides, tool reviews and comparisons. |
| `eu_market_entry_check` | Read-only EU & Germany TikTok Shop readiness check (post-July 2026 tariffs, GPSR Responsible Person, LUCID, CE/WEEE/REACH/LFGB). |

### 2. Multi-Part Projects, Files & Direct RFQs (8 tools, human confirmation required)

Write calls require explicit `user_consent: true`, and **no factory is emailed until the human buyer clicks Confirm in their own mailbox**.

| Tool | Access | What it does |
| --- | --- | --- |
| `create_project` | Write (email confirm) | Plans a multi-part prototype and dispatches one RFQ per make-part after email confirmation. |
| `get_project` | Read (`project_id` + token) | Reads a project's plan, dispatched part requests, reached factories and quotes. |
| `upload_rfq_file` | Write (consent) | Uploads CAD/drawing files (`STEP`, `IGES`, `STL`, `3MF`, `OBJ`, `DXF`, `DWG`, `PDF`, `ZIP`; up to 6 MB base64, or up to 100 MB raw bytes via `POST /api/v1/rfq/files?name=...`). |
| `create_rfq` | Write (`dry_run` or confirm) | Checks RFQ completeness (`dry_run: true`) or creates a structured RFQ and returns direct factory links, `rfq_id` and token. |
| `get_rfq` | Read (`rfq_id` + token) | Reads matched factories, uploaded files and received quotes. |
| `get_rfq_thread` | Read (`rfq_id` + token) | Reads factory Q&A, quotes and attachments (`since` polling supported). |
| `send_rfq_message` | Write (token) | Sends a follow-up question, answer or update to matched factories or back to the buyer. |
| `submit_quote_request` | Write (consent) | Submits a lightweight quote request for human follow-up by email. |

### 3. Manufacturer / Supplier Agent Inbox (6 tools, supplier bearer token or OAuth 2.1)

Registered manufacturers can connect their own AI assistant via `Authorization: Bearer st_...` (see [`examples/mcp-configs/supplier-agent.mcp.json`](examples/mcp-configs/supplier-agent.mcp.json)) or OAuth 2.1 at `https://vibe-manufacturing.com/mcp/supplier`.

| Tool | Access | What it does |
| --- | --- | --- |
| `list_my_requests` | Read | Lists open RFQs matched to your factory with readiness, quote status and unread buyer messages. |
| `get_request` | Read | Reads full spec, match reasons, expiring file download links and thread for one RFQ. |
| `submit_quote` | Write | Submits or updates a structured unit-price quote and lead time on a matched RFQ. |
| `send_message` | Write | Replies to a buyer on a matched RFQ after manufacturer confirmation. |
| `get_my_profile` | Read | Reads your factory's stored directory capabilities and allowed enum values. |
| `update_my_profile` | Write | Updates processes, materials, certifications, machines, lead time or MOQ (`authorised: true`). |

---

## Supported Processes (27)

`laser-cutting`, `cnc-machining`, `sheet-metal`, `3d-printing`, `injection-molding`, `pcb-assembly`, `die-casting`, `welding`, `waterjet-cutting`, `metal-stamping`, `forging`, `heat-treatment`, `grinding-polishing`, `casting`, `wire-forming`, `steel-construction`, `surface-finishing`, `woodworking`, `technical-textiles`, `system-integration`, `cable-harness`, `custom-packaging`, `thermoforming-extrusion`, `apparel-manufacturing`, `accessories-leather-goods`, `homeware-kitchenware`, `consumer-gadgets-odm`.

---

## Built for Open Hardware, Right-to-Repair & Code-First CAD

If you build with **CadQuery, build123d, OpenSCAD, KiCad** or coding agents, drop [`examples/CLAUDE.md`](examples/CLAUDE.md) or [`skills/manufacturing/SKILL.md`](skills/manufacturing/SKILL.md) into your repository so your agent knows how to go from exported STEP/DXF/Gerber files to direct factory quotes without broker markups.

**Clear IP boundary:** Vibe Manufacturing connects builders and AI agents to independent contract manufacturers strictly for your own original designs, licensed open-source hardware (CERN-OHL, MIT, Apache), public-domain / expired-patent mechanisms, and lawful right-to-repair or interoperability parts. We do not support counterfeit goods, knockoffs or IP infringement; every factory reviews files independently under its own terms.

---

## Open Standard: `manufacturer.json` v1

Any contract manufacturer can make its capabilities machine-readable for AI sourcing agents for free by publishing `/.well-known/manufacturer.json` on its own domain:

- JSON Schema: [`schema/manufacturer-v1.json`](schema/manufacturer-v1.json) (canonical: https://vibe-manufacturing.com/schema/manufacturer-v1.json)
- Complete Example: [`schema/manufacturer-example.json`](schema/manufacturer-example.json)
- Free 5-second live audit: https://vibe-manufacturing.com/suppliers/agent-ready

---

## Repository Structure

```text
.
├── README.md
├── server.json                                      # Official MCP Registry manifest (v1.1.0)
├── skills/manufacturing/SKILL.md                    # Portable agent skill (Claude Code, Codex, Cursor, etc.)
├── schema/
│   ├── manufacturer-v1.json                         # Open Manufacturer Profile v1 JSON Schema
│   └── manufacturer-example.json                    # Valid /.well-known/manufacturer.json example
├── examples/
│   ├── CLAUDE.md                                    # Drop-in instructions for CAD / open-hardware repos
│   ├── smoke-test.mjs                               # Zero-dependency live MCP smoke check
│   └── mcp-configs/
│       ├── claude-code-and-cursor.mcp.json          # Buyer / builder MCP config
│       └── supplier-agent.mcp.json                  # Registered factory MCP config
└── LICENSE
```

## Example `curl` Call

```bash
curl -s https://vibe-manufacturing.com/api/mcp \
  -H 'content-type: application/json' \
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "tools/call",
    "params": {
      "name": "plan_prototype",
      "arguments": {
        "description": "Anodized aluminium enclosure for an open-source ESP32 air quality monitor with 4-layer sensor PCB",
        "quantity": 25,
        "ship_to_country": "US"
      }
    }
  }'
```

## Data Provenance & License

The directory is compiled from OpenStreetMap contributors (ODbL), Overture Maps Foundation places data, Wikidata, official business registries (including SAM.gov and INEGI DENUE), and manufacturers' public websites. Capabilities detected automatically can be incomplete - always confirm tolerances, certifications and lead times directly with the factory. See [Methodology](https://vibe-manufacturing.com/methodology) or [register, claim or remove a listing](https://vibe-manufacturing.com/suppliers/register).

This repository (documentation, schemas, skill, examples and registry metadata) is **MIT licensed**. Open directory exports are licensed as documented at https://vibe-manufacturing.com/data.
