import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const EXPECTED_URL = 'https://www.yarrow.life/api/mcp';

function readJson(relPath) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, relPath), 'utf8'));
}

test('all MCP client config files are valid JSON pointing to the live endpoint', () => {
  const mcpJson = readJson('.mcp.json');
  assert.equal(mcpJson.mcpServers['yarrow-metaphysics'].type, 'http');
  assert.equal(mcpJson.mcpServers['yarrow-metaphysics'].url, EXPECTED_URL);

  const cursor = readJson('configs/cursor.mcp.json');
  assert.equal(cursor.mcpServers['yarrow-metaphysics'].url, EXPECTED_URL);

  const vscode = readJson('configs/vscode.mcp.json');
  assert.equal(vscode.servers['yarrow-metaphysics'].type, 'http');
  assert.equal(vscode.servers['yarrow-metaphysics'].url, EXPECTED_URL);

  const desktop = readJson('configs/claude-desktop.json');
  assert.ok(desktop.mcpServers['yarrow-metaphysics'].args.includes(EXPECTED_URL));
});

test('sample request and expected Liu Yao fixture are self-consistent', () => {
  const req = readJson('examples/sample-request.json');
  const out = readJson('examples/expected-liuyao-output.json');

  assert.equal(req.method, 'tools/call');
  assert.equal(req.params.name, 'cast_liuyao_hexagram');
  assert.deepEqual(req.params.arguments.lines, [6, 8, 8, 8, 8, 8]);
  assert.equal(out.date, req.params.arguments.date);
  assert.equal(out.primaryHexagram.name, '坤为地');
  assert.equal(out.changedHexagram.name, '地雷复');
  assert.deepEqual(out.movingLines, [1]);
  assert.equal(out.shiPosition, 6);
  assert.equal(out.yingPosition, 3);
  assert.equal(out.lines.length, 6);
});

test('SKILL.md contains valid YAML frontmatter and billing/safety guidance', () => {
  const skill = fs.readFileSync(path.join(ROOT, 'skills/yarrow-metaphysics/SKILL.md'), 'utf8');
  assert.match(skill, /^---\r?\nname:\s*yarrow-metaphysics\r?\ndescription:/);
  assert.match(skill, /confirmCharge=true/);
  assert.match(skill, /provider-reported/i);
});
