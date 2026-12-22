// Fast look-dev stills: bundles once, one browser. node scripts/stills.mjs <CompositionId> <outDir> <scale> <frame> [frame...]
import {bundle} from '@remotion/bundler';
import {openBrowser, renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';
const [id, out, scale, ...frames] = process.argv.slice(2);
const chromiumOptions = {gl: 'swangle'}, browserExecutable = '/opt/pw-browsers/chromium';
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const browser = await openBrowser('chrome', {chromiumOptions, browserExecutable});
const composition = await selectComposition({serveUrl, id, puppeteerInstance: browser, browserExecutable, chromiumOptions});
for (const f of frames) { const a = Date.now(); await renderStill({composition, serveUrl, frame: +f, scale: +scale, output: path.join(out, `c-${String(f).padStart(4, '0')}.png`), puppeteerInstance: browser, browserExecutable, chromiumOptions, timeoutInMilliseconds: 60000, overwrite: true}); console.log(f, Date.now() - a, 'ms'); }
await browser.close({silent: true}); process.exit(0);
