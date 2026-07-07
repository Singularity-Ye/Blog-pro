import fs from 'fs';
import http from 'http';
import path from 'path';
import { spawn } from 'child_process';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const MANIFEST_PATH = path.join(__dirname, 'publish-manifest.json');
const BUILD_SCRIPT = path.join(__dirname, 'build-graph.mjs');
const PORT = Number(process.env.PUBLISH_ADMIN_PORT || 4177);
const AUTH_TOKEN = process.env.PUBLISH_ADMIN_TOKEN || null;
const HOST = process.env.PUBLISH_ADMIN_HOST || '127.0.0.1';

// Parse hamaxiang-system/.env to communicate with the Cloudflare Worker
const systemEnvPath = path.resolve(__dirname, '../../../hamaxiang-system/.env');
let workerUrl = '';
let workerToken = '';
if (fs.existsSync(systemEnvPath)) {
  const content = fs.readFileSync(systemEnvPath, 'utf-8');
  const lines = content.split('\n');
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('AUTOCLI_WORKER_URL=')) {
      workerUrl = trimmed.slice('AUTOCLI_WORKER_URL='.length).trim();
    }
    if (trimmed.startsWith('AUTOCLI_WORKER_TOKEN=')) {
      workerToken = trimmed.slice('AUTOCLI_WORKER_TOKEN='.length).trim();
    }
  }
}

/* ── Utilities ─────────────────────────────────────────────── */

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf-8'));
}

function writeJson(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n', 'utf-8');
}

function normalizeRelPath(value) {
  return value.split(path.sep).join('/');
}

function isPathWithin(base, target) {
  const resolvedBase = path.resolve(base);
  const resolvedTarget = path.resolve(target);
  return resolvedTarget === resolvedBase || resolvedTarget.startsWith(resolvedBase + path.sep);
}

function globToRegExp(pattern) {
  const normalized = normalizeRelPath(pattern);
  let source = normalized.replace(/[.+^${}()|[\]\\]/g, '\\$&');
  source = source
    .replace(/\*\*\//g, '<<GLOBSTAR_SLASH>>')
    .replace(/\*\*/g, '<<GLOBSTAR>>')
    .replace(/\*/g, '[^/]*');
  source = source
    .replace(/<<GLOBSTAR_SLASH>>/g, '(?:.*/)?')
    .replace(/<<GLOBSTAR>>/g, '.*');
  return new RegExp('^' + source + '$');
}

function matchesAny(relPath, patterns = []) {
  if (!patterns.length) return false;
  return patterns.some((pattern) => globToRegExp(pattern).test(relPath));
}

function walkMarkdown(dir, base = '', excludedDirs = new Set()) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || excludedDirs.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    const rel = base ? base + '/' + entry.name : entry.name;
    if (entry.isDirectory()) {
      results.push(...walkMarkdown(full, rel, excludedDirs));
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.md')) {
      results.push(normalizeRelPath(rel));
    }
  }
  return results;
}

function walkDirs(dir, base = '', excludedDirs = new Set()) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  try {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith('.') || excludedDirs.has(entry.name) || ['node_modules', 'templates'].includes(entry.name)) {
        continue;
      }
      if (entry.isDirectory()) {
        const rel = base ? base + '/' + entry.name : entry.name;
        results.push(rel);
        results.push(...walkDirs(path.join(dir, entry.name), rel, excludedDirs));
      }
    }
  } catch (err) {
    console.error('walkDirs error on', dir, err);
  }
  return results;
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 8 * 1024 * 1024) { reject(new Error('Request body too large')); req.destroy(); }
    });
    req.on('end', () => resolve(body));
    req.on('error', reject);
  });
}

function send(res, status, payload, type = 'application/json; charset=utf-8') {
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(type.startsWith('application/json') ? JSON.stringify(payload) : payload);
}

function checkAuth(req, res) {
  if (!AUTH_TOKEN) return true;
  const header = req.headers.authorization || '';
  const query = new URL(req.url, `http://${req.headers.host}`).searchParams.get('token') || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : query;
  if (token !== AUTH_TOKEN) {
    send(res, 401, { error: 'Unauthorized' });
    return false;
  }
  return true;
}

function runSync() {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, [BUILD_SCRIPT], { cwd: ROOT, shell: false, windowsHide: true });
    let output = '';
    child.stdout.on('data', (chunk) => { output += chunk.toString(); });
    child.stderr.on('data', (chunk) => { output += chunk.toString(); });
    child.on('close', (code) => { resolve({ ok: code === 0, code, output }); });
  });
}

function getVaultFiles(collectionIndex = 0) {
  const manifest = readJson(MANIFEST_PATH);
  const collection = manifest.collections?.[collectionIndex];
  if (!collection) return { collection: null, files: [] };
  const vaultRoot = manifest.vaultPath;
  const excludedDirs = new Set(manifest.excludeDirs || []);
  const root = path.join(vaultRoot, collection.root);
  const allFiles = walkMarkdown(root, '', excludedDirs);
  const include = collection.include?.length ? collection.include : ['**/*.md'];
  const exclude = collection.exclude || [];
  return {
    collection,
    files: allFiles.map((rel) => {
      const included = matchesAny(rel, include) && !matchesAny(rel, exclude);
      return { rel, included };
    }),
  };
}

/* ── New API helpers ───────────────────────────────────────── */

function toggleFileInCollection(collectionIndex, rel, action) {
  const manifest = readJson(MANIFEST_PATH);
  const item = manifest.collections?.[collectionIndex];
  if (!item) return { error: 'Collection not found' };
  let include = [...(item.include || ['**/*.md'])];
  let exclude = [...(item.exclude || [])];

  if (action === 'exclude') {
    if (!exclude.includes(rel)) exclude.push(rel);
    include = include.filter((p) => p !== rel);
  } else {
    exclude = exclude.filter((p) => p !== rel);
    const normalizedRel = normalizeRelPath(rel);
    const coveredByInclude = include.some((p) => {
      try { return globToRegExp(p).test(normalizedRel); }
      catch { return p === rel; }
    });
    if (!coveredByInclude) include.push(rel);
  }

  item.include = include;
  item.exclude = exclude;
  writeJson(MANIFEST_PATH, manifest);
  return getVaultFiles(collectionIndex);
}

function toggleBatch(collectionIndex, files) {
  const manifest = readJson(MANIFEST_PATH);
  const item = manifest.collections?.[collectionIndex];
  if (!item) return { error: 'Collection not found' };
  let include = [...(item.include || ['**/*.md'])];
  let exclude = [...(item.exclude || [])];

  for (const { rel, action } of files) {
    if (action === 'exclude') {
      if (!exclude.includes(rel)) exclude.push(rel);
      include = include.filter((p) => p !== rel);
    } else {
      exclude = exclude.filter((p) => p !== rel);
      const normalizedRel = normalizeRelPath(rel);
      const coveredByInclude = include.some((p) => {
        try { return globToRegExp(p).test(normalizedRel); }
        catch { return p === rel; }
      });
      if (!coveredByInclude) include.push(rel);
    }
  }

  item.include = include;
  item.exclude = exclude;
  writeJson(MANIFEST_PATH, manifest);
  return getVaultFiles(collectionIndex);
}

function readNotePreview(collectionIndex, rel) {
  const manifest = readJson(MANIFEST_PATH);
  const collection = manifest.collections?.[collectionIndex];
  if (!collection) return null;
  const vaultRoot = path.resolve(manifest.vaultPath);
  const full = path.resolve(vaultRoot, collection.root, ...rel.split('/'));
  if (!isPathWithin(vaultRoot, full) || !fs.existsSync(full)) return null;
  const content = fs.readFileSync(full, 'utf-8');
  return content.length > 6000 ? content.slice(0, 6000) + '\n\n... (内容已截断)' : content;
}

function addCollection(data) {
  const manifest = readJson(MANIFEST_PATH);
  manifest.collections.push({
    enabled: true,
    label: data.label || '新分类',
    root: data.root || '',
    kind: data.kind || 'general',
    include: ['**/*.md'],
    exclude: [],
  });
  writeJson(MANIFEST_PATH, manifest);
  return manifest;
}

function removeCollection(index) {
  const manifest = readJson(MANIFEST_PATH);
  if (index < 0 || index >= manifest.collections.length) return manifest;
  manifest.collections.splice(index, 1);
  writeJson(MANIFEST_PATH, manifest);
  return manifest;
}

function selectFolder(defaultPath) {
  return new Promise((resolve, reject) => {
    const tempFile = path.join(__dirname, `.temp_select_${Date.now()}.ps1`);
    const psScript = `
Add-Type -AssemblyName System.Windows.Forms
$Assembly = [System.Reflection.Assembly]::LoadWithPartialName('System.Windows.Forms')
$OpenFileDialog = New-Object System.Windows.Forms.OpenFileDialog

$OpenFileDialog.AddExtension = $false
$OpenFileDialog.CheckFileExists = $false
$OpenFileDialog.DereferenceLinks = $true
$OpenFileDialog.Filter = "Folders|\`n"
$OpenFileDialog.Title = "请选择笔记目录 (必须在 Obsidian Vault 目录下)"
$OpenFileDialog.InitialDirectory = '${defaultPath.replace(/'/g, "''")}'

$OpenFileDialogType = $OpenFileDialog.GetType()
$FileDialogInterfaceType = $Assembly.GetType('System.Windows.Forms.FileDialogNative+IFileDialog')
$flags = [System.Reflection.BindingFlags]'NonPublic, Public, Static, Instance'

$IFileDialog = $OpenFileDialogType.GetMethod('CreateVistaDialog', $flags).Invoke($OpenFileDialog, $null)
$null = $OpenFileDialogType.GetMethod('OnBeforeVistaDialog', $flags).Invoke($OpenFileDialog, $IFileDialog)

$FOS = $Assembly.GetType('System.Windows.Forms.FileDialogNative+FOS')
$PickFoldersOption = $FOS.GetField('FOS_PICKFOLDERS', $flags).GetValue($null)

$FolderOptions = $OpenFileDialogType.GetMethod('get_Options', $flags).Invoke($OpenFileDialog, $null) -bor $PickFoldersOption
$null = $FileDialogInterfaceType.GetMethod('SetOptions', $flags).Invoke($IFileDialog, $FolderOptions)

$dummy = New-Object System.Windows.Forms.Form
$dummy.TopMost = $true
$dummy.TopLevel = $true

$Result = $FileDialogInterfaceType.GetMethod('Show', $flags).Invoke($IFileDialog, $dummy.Handle)

if ($Result -eq 0) {
    $ResultItem = $FileDialogInterfaceType.GetMethod('GetResult', $flags).Invoke($IFileDialog, $null)
    $Path = $ResultItem.GetType().GetMethod('GetDisplayName').Invoke($ResultItem, [System.Windows.Forms.FileDialogNative+SIGDN]::FILESYSPATH)
    Write-Output $Path
}
$dummy.Dispose()
$OpenFileDialog.Dispose()
`;
    try {
      fs.writeFileSync(tempFile, '\ufeff' + psScript, 'utf-8');
    } catch (err) {
      return reject(new Error('无法创建临时脚本: ' + err.message));
    }

    const child = spawn('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-Sta', '-File', tempFile], {
      windowsHide: true
    });

    let stdout = '';
    let stderr = '';

    child.stdout.on('data', (chunk) => { stdout += chunk.toString(); });
    child.stderr.on('data', (chunk) => { stderr += chunk.toString(); });

    child.on('close', (code) => {
      try {
        if (fs.existsSync(tempFile)) {
          fs.unlinkSync(tempFile);
        }
      } catch (e) {
        console.error('删除临时脚本失败:', e);
      }
      if (code !== 0) {
        reject(new Error(stderr || 'PowerShell 脚本运行出错，退出码: ' + code));
      } else {
        resolve(stdout.trim());
      }
    });

    child.on('error', (err) => {
      try {
        if (fs.existsSync(tempFile)) {
          fs.unlinkSync(tempFile);
        }
      } catch (e) {}
      reject(err);
    });
  });
}


/* ── HTML SPA ──────────────────────────────────────────────── */

const HTML_PATH = path.join(__dirname, 'publish-admin.html');
const html = fs.readFileSync(HTML_PATH, 'utf-8');

/* ── HTTP Server ── */

const SPA_HTML = (() => {
  if (AUTH_TOKEN) {
    const script = `<script>window.AUTH_TOKEN = ${JSON.stringify(AUTH_TOKEN)};</script>`;
    return html.replace('</body>', script + '</body>');
  }
  return html;
})();

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host}`);

    const isMainPage = req.method === 'GET' && url.pathname === '/';
    if (!isMainPage && !checkAuth(req, res)) {
      return;
    }

    if (isMainPage) {
      send(res, 200, SPA_HTML, 'text/html; charset=utf-8');
      return;
    }

    if (req.method === 'GET' && url.pathname === '/api/manifest') {
      send(res, 200, readJson(MANIFEST_PATH));
      return;
    }

    if (req.method === 'POST' && url.pathname === '/api/manifest') {
      const body = await readBody(req);
      writeJson(MANIFEST_PATH, JSON.parse(body));
      send(res, 200, { ok: true });
      return;
    }

    if (req.method === 'GET' && url.pathname === '/api/files') {
      const collection = Number(url.searchParams.get('collection') || 0);
      send(res, 200, getVaultFiles(collection));
      return;
    }

    if (req.method === 'POST' && url.pathname === '/api/sync') {
      send(res, 200, await runSync());
      return;
    }

    /* ── New API endpoints ── */

    if (req.method === 'GET' && url.pathname === '/api/dedup-lock') {
      if (!workerUrl || !workerToken) {
        send(res, 200, { ok: false, error: '未找到 hamaxiang-system/.env 配置文件' });
        return;
      }
      try {
        const toggleUrl = workerUrl.replace(/\/inbox$/, '/toggle-dedup');
        const cfRes = await fetch(toggleUrl, {
          headers: { 'Authorization': workerToken }
        });
        if (cfRes.ok) {
          const data = await cfRes.json();
          send(res, 200, { ok: true, disabled: data.disabled });
        } else {
          send(res, 200, { ok: false, error: `Worker HTTP ${cfRes.status}` });
        }
      } catch (err) {
        send(res, 200, { ok: false, error: err.message });
      }
      return;
    }

    if (req.method === 'POST' && url.pathname === '/api/dedup-lock') {
      const body = JSON.parse(await readBody(req));
      const disabled = body.disabled;
      if (!workerUrl || !workerToken) {
        send(res, 200, { ok: false, error: '未找到配置文件' });
        return;
      }
      try {
        const toggleUrl = workerUrl.replace(/\/inbox$/, '/toggle-dedup');
        const cfRes = await fetch(toggleUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': workerToken },
          body: JSON.stringify({ disabled })
        });
        if (cfRes.ok) {
          const data = await cfRes.json();
          send(res, 200, { ok: true, disabled: data.disabled });
        } else {
          send(res, 200, { ok: false, error: `Worker HTTP ${cfRes.status}` });
        }
      } catch (err) {
        send(res, 200, { ok: false, error: err.message });
      }
      return;
    }

    if (req.method === 'POST' && url.pathname === '/api/toggle') {
      const body = JSON.parse(await readBody(req));
      const result = toggleFileInCollection(body.collection, body.rel, body.action);
      send(res, 200, result);
      return;
    }

    if (req.method === 'POST' && url.pathname === '/api/toggle-batch') {
      const body = JSON.parse(await readBody(req));
      const result = toggleBatch(body.collection, body.files);
      send(res, 200, result);
      return;
    }

    if (req.method === 'GET' && url.pathname === '/api/vault-dirs') {
      const manifest = readJson(MANIFEST_PATH);
      const vpath = manifest.vaultPath;
      const excludeDirs = new Set(manifest.excludeDirs || []);
      const dirs = walkDirs(vpath, '', excludeDirs);
      send(res, 200, { dirs });
      return;
    }

    if (req.method === 'POST' && url.pathname === '/api/select-folder') {
      const manifest = readJson(MANIFEST_PATH);
      const vaultRoot = path.resolve(manifest.vaultPath);
      try {
        const selectedPath = await selectFolder(vaultRoot);
        if (!selectedPath) {
          send(res, 200, { ok: false, error: '用户取消了选择' });
          return;
        }

        const resolvedSelected = path.resolve(selectedPath);
        if (!isPathWithin(vaultRoot, resolvedSelected)) {
          send(res, 200, { ok: false, error: '选择的目录必须在 Obsidian Vault 目录内！' });
          return;
        }

        let relPath = path.relative(vaultRoot, resolvedSelected);
        relPath = normalizeRelPath(relPath);

        send(res, 200, { ok: true, relativePath: relPath });
      } catch (err) {
        console.error('selectFolder error:', err);
        send(res, 500, { error: '打开文件夹选择器失败: ' + err.message });
      }
      return;
    }


    if (req.method === 'GET' && url.pathname === '/api/preview') {
      const collIdx = Number(url.searchParams.get('collection') || 0);
      const rel = url.searchParams.get('rel') || '';
      const content = readNotePreview(collIdx, rel);
      send(res, 200, { content: content || '' });
      return;
    }

    if (req.method === 'POST' && url.pathname === '/api/collection/add') {
      const body = JSON.parse(await readBody(req));
      const manifest = addCollection(body);
      send(res, 200, manifest);
      return;
    }

    if (req.method === 'POST' && url.pathname === '/api/collection/remove') {
      const body = JSON.parse(await readBody(req));
      const manifest = removeCollection(body.index);
      send(res, 200, manifest);
      return;
    }

    send(res, 404, { error: 'Not found' });
  } catch (error) {
    console.error('[publish-admin]', error);
    send(res, 500, { error: 'Internal server error' });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Pinecone publish admin: http://${HOST}:${PORT}`);
  if (AUTH_TOKEN) console.log(`  (auth enabled — pass token via ?token= or Authorization: Bearer)`);
});
