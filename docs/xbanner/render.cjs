// Renders the X-banner (60 x 160 cm) and its mockup into ./out.
// PW=<path to playwright-core> node docs/xbanner/render.cjs
const { chromium } = require(process.env.PW || 'playwright-core');
const fs = require('fs');
const path = require('path');

const dir = __dirname;
const out = path.join(dir, 'out');
const url = (file) => 'file://' + path.join(dir, file);

(async () => {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome' });

  const shoot = async (file, viewport, scale, target, extra = {}) => {
    const page = await browser.newPage({ viewport, deviceScaleFactor: scale });
    await page.goto(url(file));
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(800);
    await page.screenshot({ path: path.join(out, target), ...extra });
    await page.close();
  };

  await shoot('attendance.html', { width: 390, height: 844 }, 3, 'attendance-screen.png');
  // 600 x 1600 CSS px at 6x = 3600 x 9600 px, ~152 dpi at 60 x 160 cm
  await shoot('banner.html', { width: 600, height: 1600 }, 6, 'sigap-xbanner-60x160-print.jpg', { type: 'jpeg', quality: 95 });
  await shoot('banner.html', { width: 600, height: 1600 }, 2, 'sigap-xbanner-preview.png');
  await shoot('mockup.html', { width: 1600, height: 2000 }, 2, 'sigap-xbanner-mockup.png');

  const wrapper = path.join(out, 'print.html');
  fs.writeFileSync(wrapper, '<style>@page{size:600mm 1600mm;margin:0}html,body{margin:0}img{display:block;width:600mm;height:1600mm}</style><img src="sigap-xbanner-60x160-print.jpg">');
  const pdf = await browser.newPage();
  await pdf.goto('file://' + wrapper);
  await pdf.waitForLoadState('networkidle');
  await pdf.pdf({ path: path.join(out, 'sigap-xbanner-60x160-print.pdf'), width: '600mm', height: '1600mm', printBackground: true });
  fs.rmSync(wrapper);

  await browser.close();
})();
