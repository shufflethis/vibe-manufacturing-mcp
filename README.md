<div align="center">

<a href="https://vibe-manufacturing.com/agents">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/hero-dark.jpg" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/hero-light.jpg" />
    <img src="./assets/hero-dark.jpg" alt="Vibe Manufacturing — Open MCP Server for 144,000+ Contract Factories at 0% Commission" width="100%" />
  </picture>
</a>

<br />

<h3>From hardware prompt or code-first CAD to direct factory quotes — at 0% commission.</h3>

<p>
  Hosted Streamable HTTP <a href="https://modelcontextprotocol.io">MCP server</a> (<b>33 live tools</b>, <b>6 native resources</b>, <b>4 prompts</b>, no API key), portable <code>SKILL.md</code>, and the open <code>manufacturer.json</code> v1 standard from <a href="https://vibe-manufacturing.com"><b>vibe-manufacturing.com</b></a>.
</p>

<p>
  <a href="https://github.com/shufflethis/vibe-manufacturing-mcp/actions/workflows/mcp-smoke-test.yml"><img src="https://github.com/shufflethis/vibe-manufacturing-mcp/actions/workflows/mcp-smoke-test.yml/badge.svg" alt="MCP Live Status" /></a>
  <a href="https://vibe-manufacturing.com/agents"><img src="https://img.shields.io/badge/MCP-v1.2.0_Streamable_HTTP-22c55e?style=flat-square" alt="MCP v1.2.0 Streamable HTTP" /></a>
  <a href="#all-33-live-mcp-tools"><img src="https://img.shields.io/badge/Live_Tools-33-0ea5e9?style=flat-square" alt="33 Live MCP Tools" /></a>
  <a href="#native-mcp-resources-6--prompts-4"><img src="https://img.shields.io/badge/Resources_%2F_Prompts-6_%2F_4-8b5cf6?style=flat-square" alt="6 MCP Resources and 4 Prompts" /></a>
  <a href="https://vibe-manufacturing.com/suppliers"><img src="https://img.shields.io/badge/Factories-144%2C000%2B_%C2%B7_54_Countries-1f2937?style=flat-square" alt="144,000+ Factories across 54 Countries" /></a>
  <a href="https://vibe-manufacturing.com/pricing"><img src="https://img.shields.io/badge/Order_Commission-0%25-16a34a?style=flat-square" alt="0% Order Commission" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-64748b?style=flat-square" alt="MIT License" /></a>
  <a href="https://discord.gg/WMYfCjunVb"><img src="https://img.shields.io/badge/Discord-EN_%2F_%E4%B8%AD%E6%96%87-5865F2?style=flat-square&logo=discord&logoColor=white" alt="Discord Community" /></a>
</p>

<p>
  <a href="#quick-start">Quick Start</a> &nbsp;·&nbsp;
  <a href="#live-agent-workflow">Live Demo</a> &nbsp;·&nbsp;
  <a href="#architecture">Architecture</a> &nbsp;·&nbsp;
  <a href="#all-33-live-mcp-tools">33 MCP Tools</a> &nbsp;·&nbsp;
  <a href="#native-mcp-resources-6--prompts-4">Resources &amp; Prompts</a> &nbsp;·&nbsp;
  <a href="#open-hardware-right-to-repair--code-first-cad">Open Hardware</a> &nbsp;·&nbsp;
  <a href="#open-standard-manufacturerjson-v1">manufacturer.json</a>
</p>

<br />

<a href="https://cursor.com/en/install-mcp?name=vibe-manufacturing&config=eyJ1cmwiOiJodHRwczovL3ZpYmUtbWFudWZhY3R1cmluZy5jb20vYXBpL21jcCJ9">
  <img src="https://img.shields.io/badge/Install_in_Cursor-One_Click-111827?style=for-the-badge&logo=cursor&logoColor=white" alt="Install in Cursor" />
</a>
&nbsp;
<a href="https://insiders.vscode.dev/redirect/mcp/install?name=vibe-manufacturing&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fvibe-manufacturing.com%2Fapi%2Fmcp%22%7D">
  <img src="https://img.shields.io/badge/Install_in_VS_Code-One_Click-007ACC?style=for-the-badge&logo=visualstudiocode&logoColor=white" alt="Install in VS Code" />
</a>
&nbsp;
<a href="https://vibe-manufacturing.com/prototype">
  <img src="https://img.shields.io/badge/Try_in_Browser-Prototype_Planner-16a34a?style=for-the-badge" alt="Try Prototype Planner in Browser" />
</a>

</div>

---

## Live Agent Workflow

> Real tool responses captured directly from `https://vibe-manufacturing.com/api/mcp` — no API key, no broker markup, no email sent until the human clicks **Confirm**.

https://github.com/user-attachments/assets/218e0a75-5be9-4e24-9ccf-0309183e92f9

<p align="center">
  <img src="./assets/demo-workflow.gif" alt="Live Claude Code workflow: connect Vibe Manufacturing MCP, run plan_prototype, check_design DFM validation, match_manufacturers across US ISO-9001 CNC shops, and dispatch direct RFQs at 0% commission" width="100%" />
</p>

---

## Why Direct MCP Instead of Brokers or Ad Directories?

| Capability | Instant-Quote Brokers | Legacy Ad Directories | **Vibe Manufacturing MCP** |
| --- | --- | --- | --- |
| **Order Commission / Markup** | 30%–60% hidden margin | Pay-to-rank ad slots | **0% order commission** |
| **Talk Directly to the Factory** | Blocked behind broker | Manual cold forms | **Direct email, quote URL & supplier MCP** |
| **AI Coding Agent Native** | Web upload only | Captchas & scraping | **33 live tools + 6 resources + 4 prompts** |
| **Live Pricing & Break-Even Calc** | Opaque web forms | None | **`get_pricing` + `compare_manufacturing_processes`** |
| **Inline Docs & Agent Feedback** | External docs only | None | **`get_docs` + `submit_feedback` (bugs/features)** |
| **Pre-RFQ DFM Guardrails** | After upload / checkout | None | **Instant `check_design` & `get_rfq_requirements`** |
| **Human-in-the-Loop Safety** | Account + card required | Spam risk | **Zero emails sent until human clicks Confirm** |
| **Open Data & Standards** | Closed | Closed | **ODbL 1.0 exports + open `manufacturer.json` v1** |

---

## Quick Start

Endpoint: **`https://vibe-manufacturing.com/api/mcp`** (Streamable HTTP · no sign-up or API key required for all 18 read-only planning, pricing, break-even, DFM, docs, audit, and search tools).

### Claude Code
```bash
claude mcp add --transport http vibe-manufacturing https://vibe-manufacturing.com/api/mcp
```

### OpenAI Codex CLI
```bash
codex mcp add vibe-manufacturing --url https://vibe-manufacturing.com/api/mcp
```

### Cursor, Windsurf, VS Code & `.mcp.json`
Copy [`examples/mcp-configs/claude-code-and-cursor.mcp.json`](examples/mcp-configs/claude-code-and-cursor.mcp.json):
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
Add a custom remote MCP connector pointing to:
```text
https://vibe-manufacturing.com/api/mcp
```

### stdio-only clients (bridge via `mcp-remote`)
```bash
npx mcp-remote https://vibe-manufacturing.com/api/mcp
```

### Verify live connectivity in 3 seconds (Node 18+, zero dependencies)
```bash
node examples/smoke-test.mjs
```

---

## Architecture

```mermaid
flowchart LR
    A["Human or Coding Agent<br/>(Claude Code · Cursor · Codex · ChatGPT)"] -->|"Streamable HTTP MCP<br/>No API key"| B["vibe-manufacturing.com/api/mcp<br/>33 Tools · 6 Resources · 4 Prompts (v1.2.0)"]

    subgraph ReadOnly["1. Read-Only Planning, Pricing & Docs"]
        B --> C["plan_prototype &<br/>compare_manufacturing_processes"]
        B --> D["check_design · get_docs ·<br/>get_pricing · AI-Readiness Audit"]
        B --> E["match_manufacturers<br/>144,000+ Factories · 54 Countries"]
    end

    C & D & E --> F{"Human Email<br/>Confirmation Gate"}
    F -->|"user_consent: true<br/>+ mailbox Confirm click"| G["Direct Factory Dispatch<br/>0% Order Commission"]
    G --> H["Factory Replies via Email,<br/>Inbox or Supplier MCP (A2A)"]
    H -->|"get_rfq_thread /<br/>signed callback_url"| A
```

<details>
<summary><b>Inspect real JSON responses from the live MCP server</b> (<code>plan_prototype</code>, <code>check_design</code>, <code>match_manufacturers</code>)</summary>

**`check_design` — catches a laser-cutting DFM violation before quoting:**
```json
{
  "process": "laser-cutting",
  "verdict": "fail",
  "failures": 1,
  "warnings": 0,
  "results": [
    {
      "check": "hole diameter",
      "status": "fail",
      "value": 1,
      "limit": ">= 2 mm (1x thickness)",
      "message": "Small holes burn out or distort"
    },
    {
      "check": "slot width",
      "status": "pass",
      "value": 3,
      "limit": ">= 2 mm (1x thickness)",
      "message": "OK"
    }
  ]
}
```

**`match_manufacturers` — strict filtering + transparent trust evidence:**
```json
{
  "process": "cnc-machining",
  "manufacturing_country": "US",
  "exact_match_only": true,
  "total_candidates": 76,
  "partial_matches_excluded": 4688,
  "matches": [
    {
      "score": 14.2,
      "profile_url": "https://vibe-manufacturing.com/c/aerospacemetalsllc.com",
      "trust": {
        "score": 85,
        "level": "high"
      }
    }
  ]
}
```

**Run your own `curl` call:**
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

</details>

---

## All 33 Live MCP Tools

<details open>
<summary><b>1. Prototype Planning, Directory & DFM — 14 Read-Only Tools (No Auth)</b></summary>

| Tool | What it does |
| --- | --- |
| `plan_prototype` | Splits a whole product description into custom make-parts (process, material, factory requirements, ranked matches) and off-the-shelf buy-modules. |
| `match_manufacturers` | Ranks verified contract manufacturers for a structured part spec (process, materials, certifications, quantity, CAD formats, `manufacturing_country`, `ship_to_country`, tolerance). |
| `find_suppliers` | Lists manufacturers in the directory by country, process and city. |
| `find_registered_businesses` | Finds directly contactable legal-entity establishments from official business registries (e.g. US SAM.gov, Mexico INEGI DENUE), including shops without websites. |
| `get_design_rules` | Returns typical DFM guidelines, tolerances, file formats, pre-RFQ checklists and common mistakes per process. |
| `check_design` | Runs numeric DFM checks (`pass` / `warn` / `fail`) against typical manufacturing limits (wall thickness, hole diameter, bend radius, draft angle, etc.). |
| `get_rfq_requirements` | Lists required and recommended fields for quoting a specific process before creating an RFQ. |
| `estimate_product_cost` | Estimates landed unit cost and target selling price for a margin assumption (USD). |
| `get_playbook_step` | Reads one of the 13 hardware manufacturing playbook steps with checklists. |
| `list_manufacturing_tools` | Lists 46+ AI CAD, EDA/PCB, CAM, PLM and rapid quoting tools with pros and cons. |
| `search` | Searches guides, tools and manufacturers; returns IDs for `fetch`. |
| `fetch` | Fetches full text of a guide or manufacturer profile returned by `search`. |
| `search_site` | Free-text search across playbook, guides, tool reviews and comparisons. |
| `eu_market_entry_check` | Read-only EU & Germany TikTok Shop readiness check (post-July 2026 tariffs, GPSR Responsible Person, LUCID, CE/WEEE/REACH/LFGB). |

</details>

<details>
<summary><b>2. Multi-Part Projects, CAD Uploads & Direct RFQs — 8 Tools (Human Email Confirmation)</b></summary>

> Write tools require `user_consent: true`, and **no factory is emailed until the human buyer clicks Confirm in their own mailbox**.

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

</details>

<details>
<summary><b>3. Manufacturer / Supplier Agent Inbox — 6 Tools (Bearer Token or OAuth 2.1)</b></summary>

> Registered manufacturers connect their own assistant via `Authorization: Bearer st_...` ([`examples/mcp-configs/supplier-agent.mcp.json`](examples/mcp-configs/supplier-agent.mcp.json)) or OAuth 2.1 at `https://vibe-manufacturing.com/mcp/supplier`.

| Tool | Access | What it does |
| --- | --- | --- |
| `list_my_requests` | Read | Lists open RFQs matched to your factory with readiness, quote status and unread buyer messages. |
| `get_request` | Read | Reads full spec, match reasons, expiring file download links and thread for one RFQ. |
| `submit_quote` | Write | Submits or updates a structured unit-price quote and lead time on a matched RFQ. |
| `send_message` | Write | Replies to a buyer on a matched RFQ after manufacturer confirmation. |
| `get_my_profile` | Read | Reads your factory's stored directory capabilities and allowed enum values. |
| `update_my_profile` | Write | Updates processes, materials, certifications, machines, lead time or MOQ (`authorised: true`). |

</details>

<details open>
<summary><b>4. Platform Pricing, Process Break-Even, Developer Docs, Factory AI-Readiness &amp; Agent Feedback — 5 Tools (v1.2.0)</b></summary>

| Tool | Access | What it does |
| --- | --- | --- |
| `get_pricing` | Read (no auth) | Returns authoritative live USD pricing, 270-day free queue info, Founding Featured plans, factory services, active sponsorship promos (e.g. `JAN30` with expiry), and direct checkout/reserve URLs (0% commission). |
| `compare_manufacturing_processes` | Read (no auth) | Compares manufacturing routes and heuristic tooling break-even costs by batch quantity, size, design stability and cosmetic finish (3D printing, vacuum casting, CNC, sheet metal, waterjet, stamping, die casting, bridge/steel molds). |
| `get_docs` | Read (no auth) | Reads concise MCP, REST API, auth, RFQ workflow, supplier inbox, `manufacturer.json` v1, open-hardware or live pricing docs inline without leaving the chat. |
| `check_factory_ai_readiness` | Read (no auth) | Runs a live SSRF-safe 0-100 AI-readiness audit on any contract manufacturer domain (`robots.txt` AI crawlers, `manufacturer.json`, `llms.txt`, `Schema.org`, gaps and upgrade links). |
| `submit_feedback` | Write (rate limited) | Reports a bug, schema gap, feature request or factory data correction directly from an AI agent to the engineering team. |

</details>

<details>
<summary><b>Supported Manufacturing Processes (27)</b></summary>

`laser-cutting` · `cnc-machining` · `sheet-metal` · `3d-printing` · `injection-molding` · `pcb-assembly` · `die-casting` · `welding` · `waterjet-cutting` · `metal-stamping` · `forging` · `heat-treatment` · `grinding-polishing` · `casting` · `wire-forming` · `steel-construction` · `surface-finishing` · `woodworking` · `technical-textiles` · `system-integration` · `cable-harness` · `custom-packaging` · `thermoforming-extrusion` · `apparel-manufacturing` · `accessories-leather-goods` · `homeware-kitchenware` · `consumer-gadgets-odm`

</details>

---

## Native MCP Resources (6) & Prompts (4)

### Resources (`resources/list` & `resources/read`)
- `vibe://docs/quickstart` (`text/markdown`) — Multi-client connection snippets (Claude Code, Codex, Cursor, VS Code, ChatGPT).
- `vibe://docs/auth` (`text/markdown`) — Public tools, human-confirmed writes, buyer tokens (`pt_`/`rt_`) and supplier OAuth/bearer auth.
- `vibe://docs/rfq-flow` (`text/markdown`) — Step-by-step human-in-the-loop RFQ workflow.
- `vibe://docs/open-hardware` (`text/markdown`) — Code-first CAD / OSHW / right-to-repair workflow and IP boundary.
- `vibe://pricing/current` (`application/json`) — Live single-source USD pricing and active promos.
- `vibe://schema/manufacturer-v1.json` (`application/json`) — Open Manufacturer Profile v1 JSON Schema.

### Prompts (`prompts/list` & `prompts/get`)
- `plan-hardware-bom` — Split a product description into make/buy parts, check break-even costs and match direct factories.
- `check-cad-dfm` — Validate part dimensions against typical DFM rules and RFQ requirements before quoting.
- `audit-factory-ai-readiness` — Audit a manufacturer website (0-100) for AI crawlers, `manufacturer.json`, `llms.txt` and `Schema.org`.
- `source-manufacturers` — Find and compare direct contract manufacturers with evidence signals at 0% commission.

---

## Open Hardware, Right-to-Repair & Code-First CAD

Software, firmware and schematics are moving into open repositories at breakneck speed. Drop [`examples/CLAUDE.md`](examples/CLAUDE.md) or [`skills/manufacturing/SKILL.md`](skills/manufacturing/SKILL.md) into your **CadQuery, build123d, OpenSCAD or KiCad** repo so your coding agent can go straight from exported `STEP` / `DXF` / `Gerber` files to direct factory quotes at 0% commission.

Read the full 2027 workflow guide: **[Open hardware manufacturing with AI agents (2027)](https://vibe-manufacturing.com/guides/open-hardware-manufacturing-with-ai-agents)**

> **Clear IP Boundary:** Vibe Manufacturing connects builders and AI agents to independent contract manufacturers strictly for your own original designs, licensed open-source hardware (CERN-OHL, MIT, Apache), public-domain / expired-patent mechanisms, and lawful right-to-repair or interoperability parts. We do not support counterfeit goods, knockoffs or IP infringement; every matched factory reviews uploaded files independently under its own terms.

---

## Open Standard: `manufacturer.json` v1

Any contract manufacturer can make its machines, tolerances, certifications and RFQ email machine-readable for AI sourcing agents for free by publishing `https://your-domain/.well-known/manufacturer.json`:

```json
{
  "$schema": "https://vibe-manufacturing.com/schema/manufacturer-v1.json",
  "version": 1,
  "name": "Example Precision Machining LLC",
  "type": "contract",
  "location": { "country": "US", "city": "Houston" },
  "processes": ["cnc-machining", "sheet-metal", "welding"],
  "materials": ["aluminium", "stainless-steel", "steel"],
  "certifications": ["iso-9001", "as9100"],
  "file_formats": ["step", "dxf", "dwg"],
  "capabilities": { "tolerance_min_mm": 0.01 },
  "order": { "prototype": true, "small_batch": true, "min_quantity": 1, "lead_time_days": 10 },
  "contact": { "email": "quotes@example.com", "quote_url": "https://example.com/quote" }
}
```

- **JSON Schema:** [`schema/manufacturer-v1.json`](schema/manufacturer-v1.json)
- **Full Example:** [`schema/manufacturer-example.json`](schema/manufacturer-example.json)
- **Free 5-Second Factory AI-Readiness Check:** https://vibe-manufacturing.com/suppliers/agent-ready

---

## Repository Contents

```text
.
├── assets/
│   ├── hero-dark.jpg                                # Dark-mode README hero banner
│   ├── hero-light.jpg                               # Light-mode README hero banner
│   ├── demo-workflow.gif                            # Live Claude Code -> MCP workflow demo
│   └── social-preview.png                           # 1280x640 GitHub OpenGraph preview card
├── examples/
│   ├── CLAUDE.md                                    # Drop-in instructions for CAD / open-hardware repos
│   ├── smoke-test.mjs                               # Zero-dependency live MCP smoke test
│   └── mcp-configs/
│       ├── claude-code-and-cursor.mcp.json          # Buyer / coding-agent MCP config
│       └── supplier-agent.mcp.json                  # Registered manufacturer MCP config
├── schema/
│   ├── manufacturer-v1.json                         # Open Manufacturer Profile v1 JSON Schema
│   └── manufacturer-example.json                    # Valid /.well-known/manufacturer.json example
├── skills/manufacturing/SKILL.md                    # Portable agent skill (Claude Code, Codex, Cursor)
├── .github/workflows/mcp-smoke-test.yml             # Daily + push live MCP status check
├── server.json                                      # Official MCP Registry manifest (v1.1.0)
├── CONTRIBUTING.md
├── SECURITY.md
└── LICENSE
```

---

## Ecosystem, Open Data & Community

- **Official MCP Registry:** `com.vibe-manufacturing/manufacturer-finder` ([registry.modelcontextprotocol.io](https://registry.modelcontextprotocol.io))
- **Agent Docs & REST API:** [vibe-manufacturing.com/agents](https://vibe-manufacturing.com/agents) · [OpenAPI 3.1](https://vibe-manufacturing.com/openapi.json) · [llms.txt](https://vibe-manufacturing.com/llms.txt) · [Server Card](https://vibe-manufacturing.com/.well-known/mcp.json)
- **Open Data Exports (ODbL 1.0):** [vibe-manufacturing.com/data](https://vibe-manufacturing.com/data) (one JSON file per country)
- **Community:** [Discord (EN / 中文)](https://discord.gg/WMYfCjunVb) · [X (@viManufacturing)](https://x.com/viManufacturing) · [LinkedIn](https://www.linkedin.com/company/145611169/)

<sub>Directory data is compiled from OpenStreetMap contributors (ODbL), Overture Maps Foundation, Wikidata, official business registries (SAM.gov, INEGI DENUE) and company websites — see <a href="https://vibe-manufacturing.com/methodology">Methodology</a> or <a href="https://vibe-manufacturing.com/suppliers/register">register, claim or remove a listing</a>. This repository is MIT licensed.</sub>
