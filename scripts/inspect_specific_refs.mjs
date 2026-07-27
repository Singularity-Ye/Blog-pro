import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const jsonPath = path.join(__dirname, 'png_references.json');
const data = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));

console.log('--- JSON files containing .png ---');
data.filter(d => d.file.endsWith('.json')).forEach(d => {
  console.log(`[${d.file}:${d.line}] ${d.content.slice(0, 100)}`);
});

console.log('\n--- MJS files containing .png ---');
data.filter(d => d.file.endsWith('.mjs')).forEach(d => {
  console.log(`[${d.file}:${d.line}] ${d.content.slice(0, 100)}`);
});

console.log('\n--- TS/TSX files containing .png ---');
data.filter(d => d.file.endsWith('.ts') || d.file.endsWith('.tsx')).forEach(d => {
  console.log(`[${d.file}:${d.line}] ${d.content.slice(0, 100)}`);
});
