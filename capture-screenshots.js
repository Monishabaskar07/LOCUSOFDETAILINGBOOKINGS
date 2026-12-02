import { execFileSync } from 'child_process';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const outDir = path.join(__dirname, 'screenshots');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const viewports = [
  { name: 'hero-1440px.png', width: 1440, height: 900 },
  { name: 'hero-1920px.png', width: 1920, height: 1080 },
  { name: 'hero-mobile-390px.png', width: 390, height: 844 },
  { name: 'hero-1366px.png', width: 1366, height: 768 },
];

for (const vp of viewports) {
  const outFile = path.join(outDir, vp.name);
  if (fs.existsSync(outFile)) {
    try { fs.unlinkSync(outFile); } catch (_) {}
  }
  console.log(`Capturing ${vp.name} (${vp.width}x${vp.height})...`);
  try {
    execFileSync(chromePath, [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--hide-scrollbars',
      '--autoplay-policy=no-user-gesture-required',
      `--window-size=${vp.width},${vp.height}`,
      `--screenshot=${outFile}`,
      '--virtual-time-budget=4500',
      'http://localhost:5173/',
    ], { timeout: 20000 });
    console.log(`Saved: ${outFile} (${fs.statSync(outFile).size} bytes)`);
  } catch (err) {
    console.error(`Failed to capture ${vp.name}:`, err.message);
  }
}
