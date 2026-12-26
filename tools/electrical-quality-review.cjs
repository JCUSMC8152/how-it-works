const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const {chromium} = require(path.join(process.env.HIW_REVIEW_MODULES, 'playwright-core'));
const {AxeBuilder} = require(path.join(process.env.HIW_REVIEW_MODULES, '@axe-core/playwright'));
const base = process.env.HIW_BASE;
const reportPath = process.env.HIW_REVIEW_REPORT;
const lessons = JSON.parse(fs.readFileSync('src/lessons.json', 'utf8')).slice(60, 65);
const motionStates = {61: 3, 62: 1, 63: 3, 64: 1, 65: 2};

async function review(context, lesson, phone) {
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  try {
    const response = await page.goto(`${base}/${lesson.slug}/`, {waitUntil: 'domcontentloaded'});
    assert.equal(response.status(), 200);
    await page.locator('#diagram svg').waitFor();
    await page.evaluate(() => document.fonts.ready.then(() => true));
    const modes = [];
    for (const name of ['show', 'try', 'more']) {
      await page.locator(`[data-mode="${name}"]`).click();
      const axe = await new AxeBuilder({page}).include('#visual-panel').analyze();
      modes.push({name, violations: axe.violations.map(({id, nodes}) => ({id, nodes: nodes.map(n => n.target)}))});
    }
    await page.locator('[data-mode="try"]').click();
    const states = [];
    for (const [index, option] of lesson.control.options.entries()) {
      await page.locator('#activity').selectOption(String(index));
      const result = await page.locator('#result').textContent();
      assert.ok(result.includes(lesson.activityStates[index]), `Changed result for ${lesson.slug}, ${option}`);
      const metrics = await page.locator('#diagram svg').evaluate(svg => {
        const view = svg.getBoundingClientRect();
        const overflow = [...svg.querySelectorAll('text')].filter(t => {
          const rect = t.getBoundingClientRect();
          return rect.left < view.left - 1 || rect.right > view.right + 1 || rect.bottom > view.bottom + 1;
        }).map(t => t.textContent);
        return {overflow, pageFits: document.documentElement.scrollWidth <= innerWidth + 1,
          animations: svg.querySelectorAll('animate,animateTransform,animateMotion').length};
      });
      states.push({option, ...metrics});
    }

    await page.locator('#activity').selectOption(String(motionStates[lesson.id]));
    const svg = page.locator('#diagram svg');
    const start = await svg.evaluate(node => { node.pauseAnimations(); node.setCurrentTime(.25); return node.getCurrentTime(); });
    const firstFrame = await svg.screenshot({animations: 'allow'});
    await svg.evaluate(node => node.setCurrentTime(.86));
    const secondFrame = await svg.screenshot({animations: 'allow'});
    return {id: lesson.id, viewport: phone ? '320 px normal motion' : '1280 px reduced motion', states, modes, start,
      visibleMotion: !firstFrame.equals(secondFrame), errors};
  } finally {
    await page.close();
  }
}

(async () => {
  const browser = await chromium.launch({executablePath: process.env.HIW_EDGE, args: ['--no-sandbox'],
    proxy: process.env.HIW_BROWSER_PROXY ? {server: process.env.HIW_BROWSER_PROXY, bypass: 'localhost,127.0.0.1'} : undefined});
  try {
    const contexts = await Promise.all([true, false].map(phone => browser.newContext({
      viewport: {width: phone ? 320 : 1280, height: 940},
      reducedMotion: phone ? 'no-preference' : 'reduce',
      ignoreHTTPSErrors: Boolean(process.env.HIW_BROWSER_PROXY)
    })));
    const results = (await Promise.all(contexts.map(async (context, index) => {
      const group = [];
      for (const lesson of lessons) group.push(await review(context, lesson, index === 0));
      return group;
    }))).flat();
    const passed = results.every((item, index) => item.errors.length === 0 &&
      item.states.every(s => s.pageFits && s.overflow.length === 0 && (index < 5 || s.animations === 0)) &&
      item.modes.every(mode => mode.violations.length === 0) && (index < 5 ? item.visibleMotion : !item.visibleMotion));
    fs.writeFileSync(reportPath, JSON.stringify({base, passed, results}, null, 2));
    console.log(JSON.stringify({passed, cases: results.length, scans: results.length * 3, report: reportPath}));
    if (!passed) process.exitCode = 1;
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error.stack);
  process.exitCode = 1;
});
