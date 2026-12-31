# Yarrow Eastern Metaphysics — MCP Client Kit & Agent Skill

[![CI](https://github.com/chancelu/yarrow-mcp/actions/workflows/ci.yml/badge.svg)](https://github.com/chancelu/yarrow-mcp/actions/workflows/ci.yml)

**English** · [简体中文](README_ZH.md)

Client configurations, a reusable Agent Skill (`SKILL.md`), and a runnable zero-dependency verification script for the **Yarrow Eastern Metaphysics** hosted Streamable HTTP MCP server (`https://www.yarrow.life/api/mcp`, Protocol `2025-03-26`, Official MCP Registry `io.github.chancelu/yarrow-metaphysics@2.3.0`).

> **Disclosure & Architecture:** This repository is maintained by the Yarrow team. It contains open MIT-licensed client integrations, an Agent Skill, offline fixtures, and a live verification script. The remote calculation backend at `yarrow.life/api/mcp` is a **hosted, closed-source service** whose server-side algorithms are **provider-reported** (rule-based calculations computed before any LLM interpretation; no unverifiable claim is made about private server code).

---

## Free Tier, Auth, Rate Limits & Paid Boundary

- **Free, no API key / no account (13 tools):**
  - 12 **provider-reported** deterministic Chinese metaphysics calculation engines: `get_daily_hexagram_and_almanac`, `cast_liuyao_hexagram`, `calculate_bazi_chart`, `get_day_pillar_archetype`, `calculate_bazi_compatibility`, `get_personal_daily_transit_forecast`, `get_relationship_weather`, `get_2027_personal_annual_forecast`, `find_auspicious_dates`, `calculate_qimen_chart`, `cast_meihua_hexagram`, and `calculate_kua_and_2027_taisui`.
  - 1 pricing lookup tool: `get_pricing_and_checkout_links`.
  - Also includes **6 native `prompts/list` workflows** and **4 readable `resources/list` references** (`yarrow://guides/methodology`, `yarrow://2027/fire-goat-almanac`, `yarrow://guides/day-pillars-60`, `yarrow://pricing/plans`).
- **Rate limit:** **120 requests/min/IP** on `/api/mcp`.
- **Optional OAuth 2.1 + PKCE S256 (2 tools, 15 tools total):**
  - `get_my_account_and_credits` — inspect signed-in account balance and membership status.
  - `run_grounded_reading` — defaults to `confirmCharge=false` (free credit quote, 0 credits charged). Only charges credits atomically when called with `confirmCharge=true`.
- **Companion paid web product:** Deep AI-written readings on the Yarrow web app / `run_grounded_reading` use optional paid credit packs ($1–$49.99), Monthly Pro ($9.99/mo), or Annual Pro ($99.99/yr). The 13 public MCP tools above remain usable on their own without signing up or paying.

---

## Quick Start (Client Setup)

Clone this repository directly (there is no npm registry package for this kit):

```bash
git clone https://github.com/chancelu/yarrow-mcp.git
cd yarrow-mcp
```

### Claude Code / `.mcp.json`

Copy [`.mcp.json`](.mcp.json) into your project root, or register via CLI:

```bash
claude mcp add --transport http yarrow-metaphysics https://www.yarrow.life/api/mcp
```

### Cursor

Merge [`configs/cursor.mcp.json`](configs/cursor.mcp.json) into `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "yarrow-metaphysics": {
      "url": "https://www.yarrow.life/api/mcp"
    }
  }
}
```

### VS Code

Merge [`configs/vscode.mcp.json`](configs/vscode.mcp.json) into `.vscode/mcp.json`:

```json
{
  "servers": {
    "yarrow-metaphysics": {
      "type": "http",
      "url": "https://www.yarrow.life/api/mcp"
    }
  }
}
```

### Claude Desktop (via `mcp-remote`)

Merge [`configs/claude-desktop.json`](configs/claude-desktop.json) into your Claude Desktop MCP config:

```json
{
  "mcpServers": {
    "yarrow-metaphysics": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://www.yarrow.life/api/mcp"]
    }
  }
}
```

### Agent Skill (`SKILL.md`)

Copy [`skills/yarrow-metaphysics/`](skills/yarrow-metaphysics/) into your Agent skills directory (for example `~/.claude/skills/yarrow-metaphysics` or `~/.agents/skills/yarrow-metaphysics`).

---

## Runnable Example Call & Expected Output

With **Node.js 20+**, run the zero-dependency offline fixture tests or live verification script:

```bash
# Offline config & fixture consistency tests
npm test

# Live check against https://www.yarrow.life/api/mcp
npm run verify
```

### Sample Request ([`examples/sample-request.json`](examples/sample-request.json))

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "cast_liuyao_hexagram",
    "arguments": {
      "lines": [6, 8, 8, 8, 8, 8],
      "date": "2026-12-26"
    }
  }
}
```

### Expected Output Summary (full JSON in [`examples/expected-liuyao-output.json`](examples/expected-liuyao-output.json))

```json
{
  "summary": "Deterministic Liu Yao chart for 2026-12-26: Kun / The Receptive (坤为地) → Fu / Return (地雷复), moving lines [1]. Shi line 6, Ying line 3, Xun Kong [申, 酉].",
  "date": "2026-12-26",
  "primaryHexagram": { "name": "坤为地", "nameEn": "Kun / The Receptive", "palace": "坤", "palaceElement": "土" },
  "changedHexagram": { "name": "地雷复", "nameEn": "Fu / Return", "palace": "坤", "palaceElement": "土" },
  "movingLines": [1],
  "shiPosition": 6,
  "yingPosition": 3,
  "pillars": { "monthBranch": "子", "dayStem": "甲", "dayBranch": "戌", "dayGanZhi": "甲戌", "xunkong": ["申", "酉"] }
}
```

Verified directly against `https://www.yarrow.life/api/mcp` via `node examples/verify-mcp.mjs`.

---

## Disclaimer & Privacy

- Metaphysical charts and readings are **cultural and reflective tools**, not scientifically validated predictions or medical, legal, financial, or mental-health advice.
- Do not send unnecessary sensitive personal identifiers through tool calls.

## License

MIT — see [`LICENSE`](LICENSE). This license applies to the client configurations, Skill instructions, tests, and scripts in this repository (not the hosted closed-source backend).
