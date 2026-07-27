import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const ignoreDirs = new Set(['node_modules', '.git', 'build', 'dist']);
const keepPngList = new Set([
  path.join(rootDir, 'public', 'logo192.png'),
  path.join(rootDir, 'public', 'logo512.png')
]);

console.log('Starting Blog Project PNG -> WebP Conversion & Reference Update...');

// 1. Scan blog PNG assets
function scanBlogPngFiles(dir, pngList = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (ignoreDirs.has(entry.name)) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      scanBlogPngFiles(fullPath, pngList);
    } else if (entry.isFile()) {
      if (entry.name.toLowerCase().endsWith('.png')) {
        if (!keepPngList.has(fullPath)) {
          pngList.push(fullPath);
        }
      }
    }
  }
  return pngList;
}

// 2. Convert PNG to WebP
async function convertBlogImages(pngFiles) {
  let convertedCount = 0;
  let totalSavedBytes = 0;

  for (let i = 0; i < pngFiles.length; i++) {
    const pngPath = pngFiles[i];
    const webpPath = pngPath.replace(/\.png$/i, '.webp');
    try {
      const originalStats = fs.statSync(pngPath);
      await sharp(pngPath)
        .webp({ quality: 82, effort: 4 })
        .toFile(webpPath);

      const newStats = fs.statSync(webpPath);
      if (newStats.size > 0) {
        fs.unlinkSync(pngPath);
        convertedCount++;
        totalSavedBytes += (originalStats.size - newStats.size);
      }
    } catch (err) {
      console.error(`Error converting ${pngPath}:`, err.message);
    }

    if ((i + 1) % 20 === 0 || i === pngFiles.length - 1) {
      console.log(`Progress: ${i + 1}/${pngFiles.length} images processed...`);
    }
  }

  const savedMB = (totalSavedBytes / 1024 / 1024).toFixed(2);
  console.log(`Blog Assets Conversion Complete: ${convertedCount}/${pngFiles.length} files converted.`);
  console.log(`Blog Storage Saved: ${savedMB} MB`);
}

// 3. Update Code & Config References
function updateCodeReferences(dir) {
  const validExts = new Set(['.js', '.jsx', '.ts', '.tsx', '.css', '.json', '.html']);
  let modifiedFilesCount = 0;
  let totalReplacements = 0;

  function walk(currentDir) {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true });
    for (const entry of entries) {
      if (ignoreDirs.has(entry.name)) continue;
      const fullPath = path.join(currentDir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (entry.isFile()) {
        const ext = path.extname(entry.name).toLowerCase();
        if (validExts.has(ext)) {
          try {
            const content = fs.readFileSync(fullPath, 'utf-8');
            // Match any occurrences of file paths ending with .png
            // Avoid changing typescript module declarations if handled separately
            if (content.toLowerCase().includes('.png')) {
              // Regex: replace .png with .webp in paths or imports
              const replaced = content.replace(/([a-zA-Z0-9_\-\u4e00-\u9fa5\.\/\\%]+)\.png/gi, (match, p1) => {
                // If it's declare module '*.png', keep or handle separately
                if (match.includes("module '*.png'")) return match;
                return `${p1}.webp`;
              });

              if (replaced !== content) {
                fs.writeFileSync(fullPath, replaced, 'utf-8');
                modifiedFilesCount++;
                totalReplacements++;
              }
            }
          } catch (err) {
            console.error(`Error replacing in ${fullPath}:`, err.message);
          }
        }
      }
    }
  }

  walk(dir);
  console.log(`Code References Updated: ${modifiedFilesCount} files modified.`);
}

// 4. Ensure TS global.d.ts has *.webp module declaration
function updateTsDeclaration() {
  const dtsPath = path.join(rootDir, 'src', 'global.d.ts');
  if (fs.existsSync(dtsPath)) {
    let content = fs.readFileSync(dtsPath, 'utf-8');
    if (!content.includes('*.webp')) {
      content += "\ndeclare module '*.webp';\n";
      fs.writeFileSync(dtsPath, content, 'utf-8');
      console.log('Updated src/global.d.ts with *.webp declaration.');
    }
  }
}

async function run() {
  const pngList = scanBlogPngFiles(rootDir);
  console.log(`Found ${pngList.length} PNG assets to convert in blog project.`);

  await convertBlogImages(pngList);
  updateCodeReferences(path.join(rootDir, 'src'));
  updateCodeReferences(path.join(rootDir, 'scripts'));
  updateTsDeclaration();
}

run().catch(console.error);
