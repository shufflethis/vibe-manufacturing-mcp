# Contributing to Vibe Manufacturing MCP

Thanks for helping open up hardware sourcing for developers, open-hardware builders, and AI agents.

## High-Value Contributions

- **MCP Client Configs** (`examples/mcp-configs/`): tested configs for additional IDE, CLI, or desktop MCP clients (Zed, Cline, Roo Code, Continue, Goose, OpenClaw, etc.).
- **Code-First CAD / EDA Recipes** (`examples/`): minimal workflows connecting CadQuery, build123d, OpenSCAD, or KiCad exports directly to `check_design`, `match_manufacturers`, and `create_rfq`.
- **`manufacturer.json` v1 Generators & Validators**: scripts or integrations that help contract manufacturers publish `/.well-known/manufacturer.json` cleanly on their own websites.
- **Tool Docs & Schema Feedback**: bug reports or improvements to tool descriptions, DFM rules, or open-data fields.

## Pull Request Checklist

1. Validate all JSON files and run the live read-only smoke test:
   ```bash
   node examples/smoke-test.mjs
   ```
2. Never include real buyer emails, private `rfq_id` / `project_id` tokens (`rt_`, `pt_`), or supplier bearer tokens (`st_`, `at_`) in examples, PRs, or screenshots.
3. Keep examples strictly within our IP boundary: original designs, licensed open-source hardware (CERN-OHL, MIT, Apache), public-domain mechanisms, or lawful repair parts.
4. Keep documentation concise and ASCII-clean.

## Community

- Questions & workflow ideas: [Discord (`#ai-agents-and-mcp`)](https://discord.gg/WMYfCjunVb)
- Bug reports & feature requests: [GitHub Issues](https://github.com/shufflethis/vibe-manufacturing-mcp/issues)
