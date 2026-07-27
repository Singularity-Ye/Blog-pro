import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const VAULT_PATH = String.raw`C:\Users\Yhx06\Documents\Obsidian Vault`;
const EXCLUDE_DIRS = new Set(['.obsidian', '.git', 'node_modules', 'build', 'dist']);

console.log(`Starting Obsidian Vault PNG -> WebP Upgrade at: ${VAULT_PATH}`);

function scanVaultFiles(dir, pngList = [], mdList = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (EXCLUDE_DIRS.has(entry.name)) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      scanVaultFiles(fullPath, pngList, mdList);
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (ext === '.png') {
        pngList.push(fullPath);
      } else if (ext === '.md') {
        mdList.push(fullPath);
      }
    }
  }
  return { pngList, mdList };
}

async function convertVaultImages(pngFiles) {
  let convertedCount = 0;
  let totalSavedBytes = 0;

  for (const pngPath of pngFiles) {
    const webpPath = pngPath.slice(0, -4) + '.webp';
    try {
      const originalStats = fs.statSync(pngPath);
      await sharp(pngPath)
        .webp({ quality: 82, effort: 6 })
        .toFile(webpPath);
      
      const newStats = fs.statSync(webpPath);
      if (newStats.size > 0) {
        fs.unlinkSync(pngPath);
        convertedCount++;
        totalSavedBytes += (originalStats.size - newStats.size);
      } else {
        console.error(`Failed: converted webp is 0 bytes for ${pngPath}`);
      }
    } catch (err) {
      console.error(`Error converting ${pngPath}:`, err.message);
    }
  }

  const savedMB = (totalSavedBytes / 1024 / 1024).toFixed(2);
  console.log(`Vault PNG Conversion Complete: ${convertedCount}/${pngFiles.length} files converted.`);
  console.log(`Vault Storage Saved: ${savedMB} MB`);
}

function updateMdReferences(mdFiles) {
  let updatedMdCount = 0;
  let totalReplacements = 0;

  // Regex to match .png inside wikilinks or standard markdown links
  // Match any file extension ending in .png (case insensitive)
  const pngRegex = /(\[[^\]]*\]\(|!\[\[)([^\]\)\|\n]+\.)png([\|\]\)\?#])/gi;

  for (const mdPath of mdFiles) {
    try {
      const content = fs.readFileSync(mdPath, 'utf-8');
      if (pngRegex.test(content)) {
        // Reset regex state
        pngRegex.lastIndex = 0;
        let matchCount = 0;
        const newContent = content.replace(pngRegex, (match, prefix, filename, suffix) => {
          matchCount++;
          return `${prefix}${filename}webp${suffix}`;
        });

        if (matchCount > 0) {
          fs.writeFileSync(mdPath, newContent, 'utf-8');
          updatedMdCount++;
          totalReplacements += matchCount;
        }
      }
    } catch (err) {
      console.error(`Error updating MD ${mdPath}:`, err.message);
    }
  }

  console.log(`Vault Markdown Update Complete: ${updatedMdCount} files updated with ${totalReplacements} image link replacements.`);
}

async function run() {
  const { pngList, mdList } = scanVaultFiles(VAULT_PATH);
  console.log(`Found ${pngList.length} PNG images and ${mdList.length} Markdown notes in Obsidian Vault.`);
  
  await convertVaultImages(pngList);
  updateMdReferences(mdList);
}

run().catch(console.error);
