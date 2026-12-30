// Takes the picture that appears when somebody shares the site: img/card.png, 1200 by 630.
// Needs Playwright, and the site running at the given address:  node tools/serve.mjs 8000 &  node tools/card.mjs http://localhost:8000/
import { chromium } from 'playwright';
const browser = await chromium.launch(), page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' });
await page.goto(process.argv[2] ?? 'http://localhost:8000/');
await page.addStyleTag({ content: '.top nav { visibility: hidden } .hero { min-height: 630px !important; height: 630px }' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: new URL('../img/card.png', import.meta.url).pathname });
await browser.close();
