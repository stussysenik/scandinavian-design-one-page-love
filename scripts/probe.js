// Probe rendered elements by their visible text to get real selectors,
// computed colors, and ancestor chains. Use when override rules do not take
// effect (specificity battles) or when an element's markup is unknown.
//
// Usage: node probe.js <url> "text one,text two,text three"
const { chromium } = require('playwright-core');

const [, , url, textsArg] = process.argv;
const texts = (textsArg || '').split(',').map((t) => t.trim()).filter(Boolean);

(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    bypassCSP: true,
  });
  await page.goto(url, { waitUntil: 'load', timeout: 45000 });
  await page.waitForTimeout(1500);

  const info = await page.evaluate((targets) => {
    const describe = (el, label) => {
      if (!el) return `${label}: NOT FOUND`;
      const cs = getComputedStyle(el);
      const chain = [];
      let n = el;
      for (let i = 0; i < 5 && n && n.tagName !== 'BODY'; i++) {
        chain.push(
          `${n.tagName.toLowerCase()}${n.id ? '#' + n.id : ''}${
            n.classList?.length ? '.' + [...n.classList].join('.') : ''
          }`
        );
        n = n.parentElement;
      }
      return `"${label}": color=${cs.color} bg=${cs.backgroundColor} font=${cs.fontSize}/${cs.fontWeight} border=${cs.border}\n  chain: ${chain.join(' < ')}`;
    };
    const byText = (txt) =>
      [...document.querySelectorAll('a, span, button, div, h1, h2, h3, h4, td, th, li, label, b, p')].find(
        (e) => e.childElementCount === 0 && e.textContent.trim() === txt
      );
    return targets.map((t) => describe(byText(t), t)).join('\n');
  }, texts);

  console.log(info);
  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
