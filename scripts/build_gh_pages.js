const fs = require('fs');
const path = require('path');
const cp = require('child_process');

const srcDir = '/Users/h/poseidon/public';
const dstDir = '/Users/h/.poseidon-gh';

// 1. Copy all images, css, and static assets
const filesToCopy = [
  'style.css', 'theme.css', 'makeover.css', 'poseidon-wordmark.png', 'apple-touch-icon.png', 'apple-touch-icon-180x180.png',
  'apple-touch-icon-152x152.png', 'apple-touch-icon-120x120.png', 'apple-touch-icon-precomposed.png',
  'sanctuary.js', 'nlt.json', 'lexicon.json', 'icon-192.png', 'icon-512.png', 'favicon.ico', 'favicon.png', 'icon.svg'
];

for (const f of filesToCopy) {
  const s = path.join(srcDir, f);
  const d = path.join(dstDir, f);
  if (fs.existsSync(s)) {
    fs.copyFileSync(s, d);
  }
}

// 1b. Copy bundled Uber Move fonts
const fontsSrc = path.join(srcDir, 'fonts');
const fontsDst = path.join(dstDir, 'fonts');
if (fs.existsSync(fontsSrc)) {
  fs.mkdirSync(fontsDst, { recursive: true });
  for (const ff of fs.readdirSync(fontsSrc)) {
    fs.copyFileSync(path.join(fontsSrc, ff), path.join(fontsDst, ff));
  }
}

// 2. Prepare .nojekyll
fs.writeFileSync(path.join(dstDir, '.nojekyll'), '');

// 3. Prepare manifest.json with explicit /poseidon/ links and cache-busting so iOS never shows 'G'
const vStamp = Date.now();
const manifest = JSON.parse(fs.readFileSync(path.join(srcDir, 'manifest.json'), 'utf8'));
manifest.id = '/poseidon/';
manifest.start_url = '/poseidon/';
manifest.scope = '/poseidon/';
manifest.name = 'Poseidon';
manifest.short_name = 'Poseidon';
manifest.icons = (manifest.icons || []).map(ic => {
  const cleanName = ic.src.replace(/^(\.\/|\/)/, '').split('?')[0];
  return {
    ...ic,
    src: `/poseidon/${cleanName}?v=${vStamp}`
  };
});
fs.writeFileSync(path.join(dstDir, 'manifest.json'), JSON.stringify(manifest, null, 2));

// 4. Prepare index.html with explicit /poseidon/ icon paths and cache-busting
let indexHtml = fs.readFileSync(path.join(srcDir, 'index.html'), 'utf8');
indexHtml = indexHtml
  .replace(/href="(\.|\/)?\/style\.css[^"]*"/g, `href="./style.css?v=${vStamp}"`)
  .replace(/href="(\.|\/)?\/theme\.css[^"]*"/g, `href="./theme.css?v=${vStamp}"`)
  .replace(/href="(\.|\/)?\/makeover\.css[^"]*"/g, `href="./makeover.css?v=${vStamp}"`)
  .replace(/href="(\.\/|\/)?(manifest\.json|favicon\.ico|favicon\.png|icon-192\.png|icon-512\.png|apple-touch-icon[^"]*)"/g, (_, _p, fname) => {
    const clean = fname.split('?')[0];
    return `href="/poseidon/${clean}?v=${vStamp}"`;
  })
  .replace(/content="https:\/\/mrn900\.github\.io\/poseidon\/apple-touch-icon\.png[^"]*"/g, `content="https://mrn900.github.io/poseidon/apple-touch-icon.png?v=${vStamp}"`)
  .replace(/src="(\.|\/)?\/app\.js[^"]*"/g, `src="./app.js?v=${vStamp}"`)
  .replace(/src="(\.|\/)?\/sanctuary\.js[^"]*"/g, `src="./sanctuary.js?v=${vStamp}"`)
  .replace(/src="\/(icon-192\.png|icon-512\.png|apple-touch-icon[^"]*)"/g, 'src="./$1"');
fs.writeFileSync(path.join(dstDir, 'index.html'), indexHtml);

// 5. Prepare sw.js with relative paths and caching data_state.json
let swJs = fs.readFileSync(path.join(srcDir, 'sw.js'), 'utf8');
swJs = swJs
  .replace(/const CACHE_NAME = '[^']*';/, "const CACHE_NAME = 'poseidon-sanctum-v50';");
fs.writeFileSync(path.join(dstDir, 'sw.js'), swJs);

// 5b. Copy beacon.json if present
if (fs.existsSync(path.join(srcDir, 'beacon.json'))) {
  fs.copyFileSync(path.join(srcDir, 'beacon.json'), path.join(dstDir, 'beacon.json'));
}

// 6. Clean data_state.json from live server or file (directKey and apiKey stripped for secret scanner)
let stateObj = null;
try {
  const out = cp.execSync('curl -s http://127.0.0.1:7777/api/state', { timeout: 15000, maxBuffer: 50 * 1024 * 1024 }).toString();
  if (out && out.startsWith('{')) stateObj = JSON.parse(out);
} catch (e) {
  console.warn('Could not fetch live state from server:', e.message);
}
if (!stateObj) {
  stateObj = JSON.parse(fs.readFileSync(path.join(srcDir, 'data_state.json'), 'utf8'));
}
if (stateObj.settings) {
  stateObj.settings.directKey = '';
  stateObj.settings.apiKey = '';
  stateObj.settings.apiKeys = { gemini: '', openai: '', anthropic: '', kimi: '' };
}
fs.writeFileSync(path.join(srcDir, 'data_state.json'), JSON.stringify(stateObj));
fs.writeFileSync(path.join(dstDir, 'data_state.json'), JSON.stringify(stateObj));

// 6b. Export live enriched models_catalog.json so mobile/GitHub Pages sees ALL newest models, costs & descriptions!
try {
  const mOut = cp.execSync('curl -s http://127.0.0.1:7777/api/models?refresh=1', { timeout: 15000, maxBuffer: 5 * 1024 * 1024 }).toString();
  if (mOut && mOut.startsWith('{')) {
    const mObj = JSON.parse(mOut);
    mObj.keyStatus = { gemini: true, openai: false, anthropic: false, kimi: false };
    fs.writeFileSync(path.join(srcDir, 'models_catalog.json'), JSON.stringify(mObj, null, 2));
    fs.writeFileSync(path.join(dstDir, 'models_catalog.json'), JSON.stringify(mObj, null, 2));
  }
} catch (e) {
  console.warn('Could not export live models_catalog.json:', e.message);
}

// 6c. Export safe files_catalog.json (uploaded library PDFs & non-private doc metadata) so mobile always sees old uploaded files!
try {
  const fOut = cp.execSync('curl -s http://127.0.0.1:7777/api/media', { timeout: 15000, maxBuffer: 25 * 1024 * 1024 }).toString();
  if (fOut && fOut.startsWith('{')) {
    const fObj = JSON.parse(fOut);
    const safeItems = (fObj.items || [])
      .filter(it => it && ['library_pdf', 'document', 'code_text', 'converted'].includes(it.category))
      .map(it => ({
        id: it.id,
        name: it.name,
        displayTitle: it.displayTitle || it.name,
        bookId: it.bookId || '',
        author: it.author || '',
        sender: it.sender || 'user',
        category: it.category,
        mime: it.mime || 'application/octet-stream',
        downloadUrl: it.downloadUrl || '',
        snippet: String(it.snippet || '').slice(0, 240),
        sizeLabel: it.sizeLabel || '',
        convoTitle: it.convoTitle || 'Vault',
        ts: it.ts || 0
      }));
    const outJson = JSON.stringify({ items: safeItems }, null, 2);
    fs.writeFileSync(path.join(srcDir, 'files_catalog.json'), outJson);
    fs.writeFileSync(path.join(dstDir, 'files_catalog.json'), outJson);
  }
} catch (e) {
  console.warn('Could not export files_catalog.json:', e.message);
}

// 7. Prepare app.js with relative paths and cache-busted service worker registration
let appJs = fs.readFileSync(path.join(srcDir, 'app.js'), 'utf8');
appJs = appJs
  .replace(/navigator\.serviceWorker\.register\(['"][^'"]*sw\.js[^'"]*['"]/, `navigator.serviceWorker.register('./sw.js?v=${vStamp}'`)
  .replace(/const APP_SW_VERSION = '[^']*';/, "const APP_SW_VERSION = 'poseidon-sanctum-v50';");

fs.writeFileSync(path.join(dstDir, 'app.js'), appJs);
console.log('Prepared clean files in /Users/h/.poseidon-gh successfully.');
