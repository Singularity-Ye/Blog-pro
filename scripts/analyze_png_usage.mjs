import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const pngUsages = [];

function scanFileContent(filePath) {
  const relPath = path.relative(rootDir, filePath);
  const ext = path.extname(filePath).toLowerCase();
  
  // Skip binary/build/git/node_modules files
  if (['.png', '.jpg', '.jpeg', '.webp', '.gif', '.ico', '.pdf', '.zip'].includes(ext)) return;

  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    if (content.toLowerCase().includes('.png')) {
      const lines = content.split('\n');
      lines.forEach((line, idx) => {
        if (line.toLowerCase().includes('.png')) {
          pngUsages.push({
            file: relPath,
            line: idx + 1,
            content: line.trim()
          });
        }
      });
    }
  } catch (err) {
    // Ignore unreadable files
  }
}

function scanDir(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!['node_modules', '.git', 'build'].includes(entry.name)) {
        scanDir(fullPath);
      }
    } else if (entry.isFile()) {
      scanFileContent(fullPath);
    }
  }
}

scanDir(rootDir);

console.log(`Found ${pngUsages.length} references to '.png' across files:`);
const filesSet = new Set(pngUsages.map(u => u.file));
console.log(`Unique files containing '.png': ${filesSet.size}`);

fs.writeFileSync(path.join(__dirname, 'png_references.json'), JSON.stringify(pngUsages, null, 2), 'utf-8');
