// Renders scripts/share-image.html to assets/christmas-share.jpg, the link-preview
// image for /christmas. Run it after editing share-image.html:
//   node scripts/make-share-image.mjs
// JPEG, not WebP: Facebook and X still do not read WebP link-preview images reliably.
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

// Playwright is installed globally in this environment, not in the repo (there is no
// package.json). createRequire finds it the way a CommonJS require() would.
const { chromium } = createRequire(import.meta.url)('playwright');

const here = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(here, 'share-image.html');
const out = path.join(here, '..', 'assets', 'christmas-share.jpg');

// Google Fonts has to be reachable, or the brand serif falls back and the image is wrong.
const proxy = process.env.HTTPS_PROXY || process.env.https_proxy;
const browser = await chromium.launch(proxy ? { proxy: { server: proxy } } : {});
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 2,
  ignoreHTTPSErrors: true
});
await page.goto('file://' + src, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
const serif = await page.evaluate(() => document.fonts.check('500 46px "Libre Caslon Condensed"'));
if (!serif) throw new Error('Libre Caslon Condensed did not load - the image would use a fallback serif. Check network access to fonts.googleapis.com.');
// Shot at 2x and scaled back down to exactly 1200x630: supersampling keeps the serif
// crisp, and the file then matches the og:image:width/height the page declares. It also
// stays under the 2048px-a-side limit that some preview surfaces impose.
const shot = await page.screenshot({ type: 'png' });
await browser.close();
await sharpen(shot, out);
console.log('wrote', path.relative(process.cwd(), out), '1200x630,', (fs.statSync(out).size / 1024).toFixed(0) + ' KB');

// ImageMagick does the downscale; it is already on the machine and needs no package.
function sharpen(png, dest) {
  const tmp = dest + '.png';
  fs.writeFileSync(tmp, png);
  execFileSync('convert', [tmp, '-resize', '1200x630!', '-quality', '88', dest]);
  fs.unlinkSync(tmp);
}
