import { readFile } from 'node:fs/promises';
const files = ['.claude-plugin/plugin.json','.claude-plugin/marketplace.json','hooks/hooks.json'];
for (const file of files) { const parsed=JSON.parse(await readFile(new URL(`../${file}`,import.meta.url),'utf8')); if(!parsed||typeof parsed!=='object') throw new Error(`${file} must contain a JSON object`); console.log(`OK JSON ${file}`); }
const plugin=JSON.parse(await readFile(new URL('../.claude-plugin/plugin.json',import.meta.url),'utf8'));
const marketplace=JSON.parse(await readFile(new URL('../.claude-plugin/marketplace.json',import.meta.url),'utf8'));
if(marketplace.plugins?.[0]?.name!==plugin.name) throw new Error('Marketplace plugin name does not match plugin manifest');
if(marketplace.plugins?.[0]?.version!==plugin.version) throw new Error('Marketplace plugin version does not match plugin manifest');
console.log('OK manifest consistency');
