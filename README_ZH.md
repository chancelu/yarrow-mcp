# Yarrow Eastern Metaphysics — MCP 客户端配置包与 Agent Skill

[![CI](https://github.com/chancelu/yarrow-mcp/actions/workflows/ci.yml/badge.svg)](https://github.com/chancelu/yarrow-mcp/actions/workflows/ci.yml)

[English](README.md) · **简体中文**

本仓库提供 **Yarrow Eastern Metaphysics（雅若）** 托管 Streamable HTTP MCP 服务（`https://www.yarrow.life/api/mcp`，协议 `2025-03-26`，Official MCP Registry `io.github.chancelu/yarrow-metaphysics@2.3.0`）的客户端配置、可安装 Agent Skill（`SKILL.md`）与零依赖实测验证脚本。

> **维护者披露与架构说明：** 本仓库由 Yarrow 团队维护。仓库内配置、Skill、离线测试与验证脚本以 MIT 协议开源；远端 `yarrow.life/api/mcp` 后端属于**闭源托管服务**，其服务端计算方法按规范标注为**服务商披露（provider-reported）**的规则排盘逻辑。

---

## 免费额度、鉴权、限流与付费边界

- **免费免 Key / 免登录（13 个工具）：**
  - 12 个**服务商披露**的确定性传统术数计算引擎：`get_daily_hexagram_and_almanac`、`cast_liuyao_hexagram`、`calculate_bazi_chart`、`get_day_pillar_archetype`、`calculate_bazi_compatibility`、`get_personal_daily_transit_forecast`、`get_relationship_weather`、`get_2027_personal_annual_forecast`、`find_auspicious_dates`、`calculate_qimen_chart`、`cast_meihua_hexagram`、`calculate_kua_and_2027_taisui`。
  - 1 个定价查询工具：`get_pricing_and_checkout_links`。
  - 另含 **6 个原生 `prompts/list` 工作流**与 **4 个可读资源 `resources/list`**（`yarrow://guides/methodology`、`yarrow://2027/fire-goat-almanac`、`yarrow://guides/day-pillars-60`、`yarrow://pricing/plans`）。
- **频率限制：** `/api/mcp` 为 **120 次请求/分钟/IP**。
- **可选 OAuth 2.1 + PKCE S256（2 个工具，共 15 个工具）：**
  - `get_my_account_and_credits` — 查看账户余额与会员状态。
  - `run_grounded_reading` — 默认 `confirmCharge=false`（免费报价，不扣积分），仅在显式传入 `confirmCharge=true` 时扣费生成深度解读。
- **配套付费服务说明：** 网页端与 `run_grounded_reading` 深度 AI 解读需使用可选付费积分包（$1–$49.99）、月付 Pro（$9.99/月）或年付 Pro（$99.99/年）。上述 13 个公开 MCP 工具可独立免费使用，无需注册或付费。

---

## 快速接入

直接克隆本仓库（本配置包未发布到 npm）：

```bash
git clone https://github.com/chancelu/yarrow-mcp.git
cd yarrow-mcp
```

- **Claude Code**：复制 [`.mcp.json`](.mcp.json) 到项目根目录，或执行：
  ```bash
  claude mcp add --transport http yarrow-metaphysics https://www.yarrow.life/api/mcp
  ```
- **Cursor**：将 [`configs/cursor.mcp.json`](configs/cursor.mcp.json) 合并至 `.cursor/mcp.json`。
- **VS Code**：将 [`configs/vscode.mcp.json`](configs/vscode.mcp.json) 合并至 `.vscode/mcp.json`。
- **Claude Desktop**：将 [`configs/claude-desktop.json`](configs/claude-desktop.json) 合并至客户端配置文件（通过 `mcp-remote` 连接）。
- **Agent Skill**：将 [`skills/yarrow-metaphysics/`](skills/yarrow-metaphysics/) 复制到你的 Skills 目录（如 `~/.claude/skills/yarrow-metaphysics` 或 `~/.agents/skills/yarrow-metaphysics`）。

---

## 可运行示例与预期输出

环境要求：**Node.js 20+**（零依赖）：

```bash
# 离线配置与示例向量自检
npm test

# 实测直连 https://www.yarrow.life/api/mcp 并比对预期输出
npm run verify
```

示例请求见 [`examples/sample-request.json`](examples/sample-request.json)（`cast_liuyao_hexagram`，`lines: [6, 8, 8, 8, 8, 8]`，`date: "2026-12-26"`），完整预期输出见 [`examples/expected-liuyao-output.json`](examples/expected-liuyao-output.json)：

- 本卦：**坤为地**（Kun / The Receptive）→ 变卦：**地雷复**（Fu / Return）
- 动爻：`[1]`，世爻：`6`，应爻：`3`，月建：`子`，日柱：`甲戌`，旬空：`["申", "酉"]`

---

## 免责声明与隐私

- 排盘与解读仅作文化与自省参考，不构成医疗、法律、财务或心理健康建议。
- 请勿在工具调用中提交不必要的敏感个人身份信息。

## 许可证

本仓库内的客户端配置、Skill 说明、测试与脚本采用 **MIT 协议**（[`LICENSE`](LICENSE)），不包含远端闭源后端代码。
