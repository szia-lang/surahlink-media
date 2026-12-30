// Fast look-dev stills: bundles once, 3 browsers with one tab each. node scripts/stills.mjs <CompositionId> <outDir> <scale> <frame> [frame...]
import {bundle} from '@remotion/bundler';
import {openBrowser, renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';
import fs from 'node:fs';
const [id, out, scale, ...frames] = process.argv.slice(2);
const chromiumOptions = {gl: 'swangle'}, browserExecutable = '/opt/pw-browsers/chromium';
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')}); const queue = [...frames]; let bad = 0;
await Promise.all(Array.from({length: Math.min(3, frames.length)}, async () => {
  const browser = await openBrowser('chrome', {chromiumOptions, browserExecutable}); const composition = await selectComposition({serveUrl, id, puppeteerInstance: browser, browserExecutable, chromiumOptions});
  for (let f; (f = queue.shift()) !== undefined;) { const a = Date.now(); try { await renderStill({composition, serveUrl, frame: +f, scale: +scale, output: path.join(out, `c-${String(f).padStart(4, '0')}.png`), puppeteerInstance: browser, browserExecutable, chromiumOptions, timeoutInMilliseconds: 60000, overwrite: true}); console.log(f, Date.now() - a, 'ms'); } catch (e) { bad++; console.log(f, 'error', String(e).slice(0, 300)); } }
  await browser.close({silent: true});
}));
fs.rmSync(serveUrl, {recursive: true, force: true}); // ~190 MB per bundle: 257 leftovers once nearly filled the disk
process.exit(bad ? 1 : 0);
