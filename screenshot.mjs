import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('http://localhost:5173', { waitUntil: 'networkidle' });
  await page.screenshot({ path: 'C:\\Users\\masocampus\\Desktop\\react-component-generator-main\\screenshot.png', fullPage: true });
  await browser.close();
  console.log('Screenshot saved!');
})();
