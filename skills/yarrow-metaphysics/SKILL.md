---
name: yarrow-metaphysics
description: Use the hosted Yarrow Eastern Metaphysics Streamable HTTP MCP server for Chinese metaphysics calculations (Liu Yao Na Jia, True Solar Time BaZi, 2027 forecast, compatibility, Qi Men Dun Jia, Meihua Yishu, Feng Shui Kua, and daily almanac) without letting the LLM guess calendar math.
---

# Yarrow Eastern Metaphysics MCP Skill

Use the remote Streamable HTTP MCP server at `https://www.yarrow.life/api/mcp` (Protocol `2025-03-26`, Official MCP Registry `io.github.chancelu/yarrow-metaphysics`).

## Core Rules

1. **Always calculate before interpreting.** Call the hosted MCP tool first instead of computing solar terms, GanZhi stems/branches, True Solar Time, Na Jia line assemblies, or Qi Men plates by hand.
2. **Label hosted calculations accurately.** The backend implementation is closed-source; describe server-side algorithms as **provider-reported** rule-based calculations when accuracy or auditability matters.
3. **Free vs. paid boundary.**
   - 13 tools require **no account, no API key, and no credits** (12 calculation engines + `get_pricing_and_checkout_links`), rate-limited at **120 requests/min/IP**.
   - 2 optional tools require **OAuth 2.1 + PKCE S256**: `get_my_account_and_credits` and `run_grounded_reading`.
   - `run_grounded_reading` defaults to `confirmCharge=false` (free quote and balance check). **Never** set `confirmCharge=true` without showing the credit quote and receiving explicit confirmation from the user.
4. **Stay grounded and reflective.** Treat outputs as cultural and reflective aids — never present them as medical, legal, financial, or psychological advice, and never ask users to submit sensitive personal identifiers.

## Free Tools (No Auth)

- `get_daily_hexagram_and_almanac` — Today's I Ching hexagram and Tong Shu almanac.
- `cast_liuyao_hexagram` — Assemble King Wen primary/changed hexagrams and Jing Fang Na Jia 6-line chart from six bottom-to-top coin totals (`6`, `7`, `8`, `9`) and a date.
- `calculate_bazi_chart` — Four Pillars BaZi chart with True Solar Time (130+ global cities), Ten Gods, Da Yun, and Shen Sha.
- `get_day_pillar_archetype` — Archetype notes for the 60 JiaZi Day Pillars.
- `calculate_bazi_compatibility` — 4-layer BaZi compatibility (zodiac year branch, spouse palace, Day Master, and 2027 12-month resonance).
- `get_personal_daily_transit_forecast` — 14-day Ten Gods energy wave.
- `get_relationship_weather` — Short-term relationship transit interaction.
- `get_2027_personal_annual_forecast` — 2027 (Ding-Wei) 12-month personal forecast.
- `find_auspicious_dates` — Tong Shu auspicious dates scored against personal birth-chart clashes/harmonies.
- `calculate_qimen_chart` — Chai-Bu Qi Men Dun Jia 9-palace plate.
- `cast_meihua_hexagram` — Meihua Yishu primary, nuclear, and changed hexagrams.
- `calculate_kua_and_2027_taisui` — Eight Mansions Kua number and 2027 Flying Stars / Tai Sui directions.
- `get_pricing_and_checkout_links` — Live pricing lookup for the optional Yarrow web app and paid AI reports.

## Recommended Workflow

1. For Liu Yao verification: collect six bottom-to-top values (`6`, `7`, `8`, or `9`) and date, then call `cast_liuyao_hexagram`.
2. For BaZi / timing questions: confirm birth date, birth time (or mark unknown), and city/longitude before calling `calculate_bazi_chart`, `get_2027_personal_annual_forecast`, or `find_auspicious_dates`.
3. Optionally check `prompts/list` (6 built-in workflows) and `resources/list` (4 reference documents such as `yarrow://guides/methodology`).
4. Summarize the returned structured fields verbatim before offering symbolic commentary.
