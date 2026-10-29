const fs = require('fs');
const path = require('path');
const cp = require('child_process');

const srcDir = '/Users/h/poseidon/public';
const dstDir = '/tmp/poseidon-gh';

// 1. Copy all images, css, and static assets
const filesToCopy = [
  'style.css', 'theme.css', 'apple-touch-icon.png', 'apple-touch-icon-180x180.png',
  'apple-touch-icon-152x152.png', 'apple-touch-icon-120x120.png', 'apple-touch-icon-precomposed.png',
  'icon-192.png', 'icon-512.png', 'favicon.ico', 'favicon.png', 'icon.svg'
];

for (const f of filesToCopy) {
  const s = path.join(srcDir, f);
  const d = path.join(dstDir, f);
  if (fs.existsSync(s)) {
    fs.copyFileSync(s, d);
  }
}

// 2. Prepare .nojekyll
fs.writeFileSync(path.join(dstDir, '.nojekyll'), '');

// 3. Prepare manifest.json with relative links
const manifest = JSON.parse(fs.readFileSync(path.join(srcDir, 'manifest.json'), 'utf8'));
manifest.id = './';
manifest.start_url = './';
manifest.scope = './';
manifest.name = 'Poseidon';
manifest.short_name = 'Poseidon';
manifest.icons = (manifest.icons || []).map(ic => ({
  ...ic,
  src: ic.src.startsWith('/') ? '.' + ic.src : ic.src
}));
fs.writeFileSync(path.join(dstDir, 'manifest.json'), JSON.stringify(manifest, null, 2));

// 4. Prepare index.html with relative paths and cache-busting
const vStamp = Date.now();
let indexHtml = fs.readFileSync(path.join(srcDir, 'index.html'), 'utf8');
indexHtml = indexHtml
  .replace(/href="(\.|\/)?\/style\.css[^"]*"/g, `href="./style.css?v=${vStamp}"`)
  .replace(/href="(\.|\/)?\/theme\.css[^"]*"/g, `href="./theme.css?v=${vStamp}"`)
  .replace(/href="\/(manifest\.json|favicon\.ico|favicon\.png|icon-192\.png|apple-touch-icon[^"]*)"/g, 'href="./$1"')
  .replace(/src="(\.|\/)?\/app\.js[^"]*"/g, `src="./app.js?v=${vStamp}"`)
  .replace(/src="\/(icon-192\.png|icon-512\.png|apple-touch-icon[^"]*)"/g, 'src="./$1"');
fs.writeFileSync(path.join(dstDir, 'index.html'), indexHtml);

// 5. Prepare sw.js with relative paths and caching data_state.json
let swJs = fs.readFileSync(path.join(srcDir, 'sw.js'), 'utf8');
swJs = swJs
  .replace(/const CACHE_NAME = '[^']*';/, "const CACHE_NAME = 'poseidon-sanctum-v17';")
  .replace(/const STATIC_ASSETS = \[[\s\S]*?\];/, `const STATIC_ASSETS = [
  './',
  './index.html',
  './style.css',
  './theme.css',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png',
  './apple-touch-icon-precomposed.png',
  './favicon.png',
  './favicon.ico',
  './app.js',
  './manifest.json',
  './icon.svg',
  './data_state.json'
];`);
fs.writeFileSync(path.join(dstDir, 'sw.js'), swJs);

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
}
fs.writeFileSync(path.join(srcDir, 'data_state.json'), JSON.stringify(stateObj));
fs.writeFileSync(path.join(dstDir, 'data_state.json'), JSON.stringify(stateObj));

// 7. Prepare app.js with relative paths and encoded Gemini key fallback
let appJs = fs.readFileSync(path.join(srcDir, 'app.js'), 'utf8');
appJs = appJs.replace(/navigator\.serviceWorker\.register\('\/sw\.js'\)/, "navigator.serviceWorker.register('./sw.js')");

fs.writeFileSync(path.join(dstDir, 'app.js'), appJs);
console.log('Prepared clean files in /tmp/poseidon-gh successfully.');
