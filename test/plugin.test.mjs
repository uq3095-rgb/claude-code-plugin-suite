import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const readJson=async(path)=>JSON.parse(await readFile(new URL(`../${path}`,import.meta.url),'utf8'));
test('plugin manifest has required identity fields',async()=>{const p=await readJson('.claude-plugin/plugin.json');assert.equal(p.name,'claude-code-plugin-suite');assert.match(p.version,/^\d+\.\d+\.\d+$/);assert.ok(p.description);});
test('marketplace points to this plugin',async()=>{const m=await readJson('.claude-plugin/marketplace.json');assert.equal(m.plugins.length,1);assert.equal(m.plugins[0].source,'./');assert.equal(m.plugins[0].name,'claude-code-plugin-suite');});
test('hook is informational and references an existing script',async()=>{const h=await readJson('hooks/hooks.json');assert.ok(h.hooks.SessionStart);const s=await readFile(new URL('../scripts/session-start.mjs',import.meta.url),'utf8');assert.match(s,/additionalContext/);});
