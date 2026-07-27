import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const ignoreDirs = new Set(['node_modules', '.git', 'build']);

function scanDirectory(dir, fileList = []) {
  const files = fs.readdirSync(dir, { withFileTypes: true });
  for (const file of files) {
    const fullPath = path.join(dir, file.name);
    if (file.isDirectory()) {
      if (!ignoreDirs.has(file.name)) {
        scanDirectory(fullPath, fileList);
      }
    } else if (file.isFile()) {
      if (file.name.toLowerCase().endsWith('.png')) {
        const stats = fs.statSync(fullPath);
        fileList.push({
          fullPath,
          relativePath: path.relative(rootDir, fullPath),
          sizeBytes: stats.size,
          sizeFormatted: (stats.size / 1024 / 1024).toFixed(2) + ' MB'
        });
      }
    }
  }
  return fileList;
}

const pngFiles = scanDirectory(rootDir);
const totalSizeBytes = pngFiles.reduce((sum, f) => sum + f.sizeBytes, 0);
const totalSizeMB = (totalSizeBytes / 1024 / 1024).toFixed(2);

// Directory breakdown
const byDir = {};
pngFiles.forEach(f => {
  const dirName = path.dirname(f.relativePath).split(path.sep)[0] || 'root';
  if (!byDir[dirName]) {
    byDir[dirName] = { count: 0, totalBytes: 0 };
  }
  byDir[dirName].count += 1;
  byDir[dirName].totalBytes += f.sizeBytes;
});

const dirSummary = Object.entries(byDir).map(([dir, info]) => ({
  dir,
  count: info.count,
  totalMB: (info.totalBytes / 1024 / 1024).toFixed(2) + ' MB'
}));

// Top 10 largest PNG files
const top10 = [...pngFiles]
  .sort((a, b) => b.sizeBytes - a.sizeBytes)
  .slice(0, 10);

const result = {
  totalCount: pngFiles.length,
  totalSizeBytes,
  totalSizeMB: totalSizeMB + ' MB',
  dirSummary,
  top10: top10.map(f => ({ path: f.relativePath, size: f.sizeFormatted })),
  files: pngFiles.map(f => ({ path: f.relativePath, sizeBytes: f.sizeBytes, sizeMB: f.sizeFormatted }))
};

console.log('=== PNG Assets Scan Result ===');
console.log(`Total PNG Files: ${result.totalCount}`);
console.log(`Total PNG Size: ${result.totalSizeMB}`);
console.log('\n--- Directory Summary ---');
console.table(result.dirSummary);
console.log('\n--- Top 10 Largest PNG Files ---');
console.table(result.top10);

fs.writeFileSync(path.join(__dirname, 'png_scan_report.json'), JSON.stringify(result, null, 2), 'utf-8');
