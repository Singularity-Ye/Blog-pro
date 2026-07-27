import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const jsonPath = path.join(__dirname, 'png_references.json');

const data = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));

const byExtension = {};
const dynamicConcats = [];

data.forEach(item => {
  const ext = path.extname(item.file).toLowerCase() || 'no-ext';
  if (!byExtension[ext]) byExtension[ext] = { count: 0, files: new Set() };
  byExtension[ext].count += 1;
  byExtension[ext].files.add(item.file);

  // Check potential dynamic concatenation or template strings like `${...}.png` or `+ '.png'`
  if (item.content.includes('${') || (item.content.includes('+') && item.content.includes('.png'))) {
    dynamicConcats.push(item);
  }
});

console.log('=== Extension Breakdown ===');
Object.entries(byExtension).forEach(([ext, info]) => {
  console.log(`${ext}: ${info.count} refs across ${info.files.size} files`);
});

console.log('\n=== Dynamic Path Concatenations (${...}.png or + ".png") ===');
console.log(`Found ${dynamicConcats.length} lines:`);
dynamicConcats.forEach(d => {
  console.log(`- [${d.file}:${d.line}] ${d.content}`);
});
