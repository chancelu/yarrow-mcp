#!/usr/bin/env node
/**
 * Zero-dependency live verification script for the Yarrow Eastern Metaphysics
 * hosted Streamable HTTP MCP endpoint.
 *
 * Requires Node.js 20+. Usage:
 *   node examples/verify-mcp.mjs
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ENDPOINT = process.env.YARROW_MCP_URL || 'https://www.yarrow.life/api/mcp';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const sampleRequest = JSON.parse(fs.readFileSync(path.join(__dirname, 'sample-request.json'), 'utf8'));
const expectedOutput = JSON.parse(fs.readFileSync(path.join(__dirname, 'expected-liuyao-output.json'), 'utf8'));

async function rpc(payload) {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json, text/event-stream',
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} from ${ENDPOINT}: ${await res.text()}`);
  }
  const data = await res.json();
  if (data.error) {
    throw new Error(`MCP error ${data.error.code}: ${data.error.message}`);
  }
  return data.result;
}

async function main() {
  console.log(`Checking Yarrow MCP endpoint: ${ENDPOINT}`);

  const init = await rpc({
    jsonrpc: '2.0',
    id: 1,
    method: 'initialize',
    params: {
      protocolVersion: '2025-03-26',
      capabilities: {},
      clientInfo: { name: 'yarrow-mcp-verify', version: '1.0.0' },
    },
  });
  assert.equal(init.serverInfo?.name, 'yarrow-metaphysics');
  assert.equal(init.protocolVersion, '2025-03-26');
  console.log(`OK initialize: ${init.serverInfo.name}@${init.serverInfo.version} (protocol ${init.protocolVersion})`);

  const [toolsRes, promptsRes, resourcesRes] = await Promise.all([
    rpc({ jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} }),
    rpc({ jsonrpc: '2.0', id: 3, method: 'prompts/list', params: {} }),
    rpc({ jsonrpc: '2.0', id: 4, method: 'resources/list', params: {} }),
  ]);

  const toolNames = (toolsRes.tools ?? []).map((t) => t.name);
  assert.ok(toolNames.includes('cast_liuyao_hexagram'), 'Expected cast_liuyao_hexagram tool');
  assert.ok(toolNames.includes('calculate_bazi_chart'), 'Expected calculate_bazi_chart tool');
  console.log(
    `OK discovery: ${toolNames.length} tools, ${(promptsRes.prompts ?? []).length} prompts, ${(resourcesRes.resources ?? []).length} resources`,
  );

  const callRes = await rpc(sampleRequest);
  const text = callRes.content?.[0]?.text;
  assert.equal(typeof text, 'string', 'Expected JSON text payload from tools/call');
  const actual = JSON.parse(text);

  assert.deepEqual(actual, expectedOutput, 'Live cast_liuyao_hexagram output differed from expected fixture');
  console.log(`OK cast_liuyao_hexagram vector matched: ${actual.summary}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
