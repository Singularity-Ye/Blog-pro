import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const scanReportPath = path.join(__dirname, 'png_scan_report.json');
let beforeReport = null;
if (fs.existsSync(scanReportPath)) {
  beforeReport = JSON.parse(fs.readFileSync(scanReportPath, 'utf-8'));
}

const ignoreDirs = new Set(['node_modules', '.git', 'build']);

function scanWebpFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir, { withFileTypes: true });
  for (const file of files) {
    const fullPath = path.join(dir, file.name);
    if (file.isDirectory()) {
      if (!ignoreDirs.has(file.name)) {
        scanWebpFiles(fullPath, fileList);
      }
    } else if (file.isFile()) {
      if (file.name.toLowerCase().endsWith('.webp')) {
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

const webpFiles = scanWebpFiles(rootDir);
const afterSizeBytes = webpFiles.reduce((sum, f) => sum + f.sizeBytes, 0);
const afterSizeMB = (afterSizeBytes / 1024 / 1024).toFixed(2);

const beforeTotalMB = beforeReport ? parseFloat(beforeReport.totalSizeMB) : 251.43;
const beforeTotalBytes = beforeReport ? beforeReport.totalSizeBytes : 251.43 * 1024 * 1024;

const savedBytes = beforeTotalBytes - afterSizeBytes;
const savedMB = (savedBytes / 1024 / 1024).toFixed(2);
const compressionRatio = ((savedBytes / beforeTotalBytes) * 100).toFixed(1);

// Directory breakdown for WebP
const byDir = {};
webpFiles.forEach(f => {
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

// Compare top 10 largest files before and after
const topCompare = [];
if (beforeReport && beforeReport.top10) {
  beforeReport.top10.forEach(item => {
    const origPath = item.path;
    const webpRelPath = origPath.replace(/\.png$/i, '.webp');
    const fullWebpPath = path.join(rootDir, webpRelPath);
    let afterSizeStr = 'N/A';
    let itemSaved = 'N/A';
    if (fs.existsSync(fullWebpPath)) {
      const sz = fs.statSync(fullWebpPath).size;
      afterSizeStr = (sz / 1024 / 1024).toFixed(2) + ' MB';
      const origMB = parseFloat(item.size);
      const newMB = sz / 1024 / 1024;
      const ratio = (((origMB - newMB) / origMB) * 100).toFixed(1);
      itemSaved = `↓ ${ratio}%`;
    }
    topCompare.push({
      file: path.basename(origPath),
      beforeSize: item.size,
      afterSize: afterSizeStr,
      reduction: itemSaved
    });
  });
}

console.log('=== WebP Optimization Contrast ===');
console.log(`Before Optimization (PNG):  ${beforeTotalMB} MB (${beforeReport ? beforeReport.totalCount : 236} files)`);
console.log(`After Optimization (WebP):   ${afterSizeMB} MB (${webpFiles.length} files)`);
console.log(`Storage Saved:               ${savedMB} MB`);
console.log(`Compression Ratio:           ${compressionRatio}% reduction`);

console.log('\n--- Directory Summary (WebP) ---');
console.table(dirSummary);

console.log('\n--- Representative Large Assets Comparison ---');
console.table(topCompare);

const result = {
  beforeTotalMB: `${beforeTotalMB} MB`,
  afterTotalMB: `${afterSizeMB} MB`,
  savedMB: `${savedMB} MB`,
  compressionRatio: `${compressionRatio}%`,
  dirSummary,
  topCompare
};

fs.writeFileSync(path.join(__dirname, 'webp_contrast_report.json'), JSON.stringify(result, null, 2), 'utf-8');
