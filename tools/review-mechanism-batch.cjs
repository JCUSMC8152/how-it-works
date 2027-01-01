const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');

const modules = process.env.HIW_REVIEW_MODULES || path.resolve('node_modules');
const {chromium} = require(path.join(modules, 'playwright-core'));
const {AxeBuilder} = require(path.join(modules, '@axe-core/playwright'));
const base = new URL(process.env.HIW_BASE);
const output = process.env.HIW_REVIEW_DIR || 'docs/visual-review/066-070';
const release = process.env.HIW_REVIEW_RUN || 'local';
const referenceURL = 'https://whatif.crawfordgroupholdings.com/engine-overheats/';
const firstId = Number(process.env.HIW_FIRST_ID || 66);
const lastId = Number(process.env.HIW_LAST_ID || 70);
const lessons = JSON.parse(fs.readFileSync('src/lessons.json', 'utf8')).filter(lesson => lesson.id >= firstId && lesson.id <= lastId);
const active = {66: 2, 67: 1, 68: 1, 69: 1, 70: 3, 71: 2, 72: 2, 73: 1, 74: 0, 75: 0, 76: 2, 77: 1, 78: 2, 79: 0, 80: 3, 81: 2, 82: 1, 83: 2, 84: 0, 85: 2, 86: 2, 87: 3, 88: 1, 89: 3, 90: 2, 91: 0, 92: 1, 93: 2, 94: 1, 95: 2, 96: 3, 97: 2, 98: 0, 99: 0, 100: 2, 101: 1, 102: 2, 103: 3, 104: 1, 105: 0, 106: 1, 107: 3, 108: 3, 109: 3, 110: 1};
const modes = [
  {name: 'desktop', width: 1400, height: 1000, reduced: false, screenshots: true},
  {name: 'phone', width: 393, height: 900, reduced: true, screenshots: true},
  {name: 'narrow', width: 320, height: 900, reduced: false, screenshots: false},
  {name: 'desktop-reduced', width: 1280, height: 1000, reduced: true, screenshots: false}
];
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));

function saveScreenshot(bytes, name) {
  const file = path.join(output, `${release}-${name}.png`);
  fs.writeFileSync(file, bytes);
  return {file, sha256: sha256(bytes)};
}

async function inspectSvg(svg) {
  return svg.evaluate(element => {
    const viewport = element.getBoundingClientRect();
    const ids = [...document.querySelectorAll('[id]')].map(node => node.id);
    const labels = [...element.querySelectorAll('text')];
    const tracks = [...element.querySelectorAll('[data-switch-track]')];
    const switches = [...element.querySelectorAll('[data-bit-switch]')];
    const switchTracksValid = tracks.length === switches.length && switches.every((node, index) => {
      const knob = node.getBoundingClientRect(), track = tracks[index].getBoundingClientRect();
      return knob.left >= track.left && knob.right <= track.right && knob.top >= track.top && knob.bottom <= track.bottom;
    });
    const clipped = labels.filter(node => {
      const rect = node.getBoundingClientRect();
      return rect.left < viewport.left - 1 || rect.top < viewport.top - 1
        || rect.right > viewport.right + 1 || rect.bottom > viewport.bottom + 1;
    }).map(node => node.textContent);
    return {
      viewBox: element.getAttribute('viewBox'),
      accessibleName: element.getAttribute('aria-label'),
      horizontalOverflow: document.documentElement.scrollWidth > innerWidth + 1,
      duplicateIds: ids.filter((id, i) => ids.indexOf(id) !== i),
      clipped,
      switchTracksValid,
      animations: element.querySelectorAll('animate,animateMotion,animateTransform').length
    };
  });
}

async function choose(page, index) {
  await page.locator('#activity').evaluate((control, value) => {
    control.value = String(value);
    control.dispatchEvent(new Event('change', {bubbles: true}));
  }, index);
  await page.locator('#diagram svg').evaluate(async svg => {
    await Promise.allSettled(svg.getAnimations().map(animation => animation.finished));
  });
}

async function checkLesson(context, mode, lesson, model) {
  const page = await context.newPage();
  const exceptions = [];
  page.on('pageerror', error => exceptions.push(error.message));
  try {
    const response = await page.goto(new URL(`/${lesson.slug}/`, base).href);
    assert.equal(response.status(), 200);
    const svg = page.locator('#diagram svg');
    await svg.waitFor();
    await page.evaluate(() => document.fonts.ready.then(() => true));
    const states = [];
    const scans = [];
    const panel = page.locator('#visual-panel');
    for (const name of ['show', 'try', 'more']) {
      await page.locator(`[data-mode="${name}"]`).click();
      const results = await new AxeBuilder({page}).include('.lesson').analyze();
      scans.push({name, violations: results.violations.map(v => ({id: v.id, targets: v.nodes.map(n => n.target)}))});
    }
    await page.locator('[data-mode="try"]').click();
    for (const [index, option] of lesson.control.options.entries()) {
      await choose(page, index);
      const result = await page.locator('#result').textContent();
      assert.equal(result, model(lesson.id, index).text, `Result changed for ${lesson.slug} / ${option}`);
      const metrics = await inspectSvg(svg);
      const capture = mode.screenshots ? saveScreenshot(await panel.screenshot(),
        `${lesson.id}-${mode.name}-state-${index}`) : null;
      states.push({index, option, result, ...metrics, capture});
    }

    await choose(page, active[lesson.id]);
    await svg.evaluate(s => { s.pauseAnimations(); s.setCurrentTime(.16); });
    const first = await svg.screenshot();
    await svg.evaluate(s => s.setCurrentTime(.45));
    const second = await svg.screenshot();
    const visibleMotion = !first.equals(second);
    const motionFrames = mode.name === 'desktop' ? [
      saveScreenshot(first, `${lesson.id}-motion-start`), saveScreenshot(second, `${lesson.id}-motion-end`)
    ] : [];

    await page.locator('[data-mode="show"]').click();
    const before = await page.locator('#stage-label').textContent();
    await page.locator('#next').focus();
    await page.keyboard.press('Enter');
    const keyboard = before !== await page.locator('#stage-label').textContent();
    await page.locator('#enlarge').focus();
    await page.keyboard.press('Enter');
    const enlarges = await page.locator('#enlarge').getAttribute('aria-pressed') === 'true';
    await page.keyboard.press('Enter');
    const fitsAgain = await page.locator('#enlarge').getAttribute('aria-pressed') === 'false';
    await page.locator('#play').click();
    const t1 = await svg.evaluate(s => s.getCurrentTime());
    await pause(250);
    const t2 = await svg.evaluate(s => s.getCurrentTime());
    await page.locator('#play').click();
    const paused = await svg.evaluate(s => s.animationsPaused());
    const playback = mode.reduced ? t2 === t1 && paused : t2 > t1 && paused;
    const expectedViewBox = mode.width <= 500 ? '0 0 400 520' : '0 0 600 350';
    const passed = !exceptions.length && keyboard && enlarges && fitsAgain && playback
      && visibleMotion !== mode.reduced && scans.every(scan => !scan.violations.length)
      && states.every(s => s.accessibleName && s.viewBox === expectedViewBox && !s.horizontalOverflow && s.switchTracksValid
        && !s.clipped.length && !s.duplicateIds.length && (!mode.reduced || !s.animations));
    return {id: lesson.id, mode: mode.name, passed, states, scans, keyboard, enlarges, fitsAgain, playback, visibleMotion, motionFrames, exceptions};
  } finally {
    await page.close();
  }
}

async function checkReference(context, mode) {
  const page = await context.newPage();
  try {
    const response = await page.goto(referenceURL);
    assert.equal(response.status(), 200);
    assert.match(await page.title(), /engine overheats/i);
    await page.getByRole('heading', {name: 'Follow the heat.'}).waitFor();
    assert.ok(await page.locator('svg').count());
    await page.evaluate(() => document.fonts.ready.then(() => true));
    await page.getByRole('heading', {name: 'Follow the heat.'}).evaluate(node =>
      node.scrollIntoView({block: 'start', behavior: 'instant'}));
    return saveScreenshot(await page.screenshot(), `reference-${mode.name}`);
  } finally {
    await page.close();
  }
}

(async () => {
  const {model} = await import('../src/models.js');
  fs.mkdirSync(output, {recursive: true});
  const proxy = process.env.HIW_BROWSER_PROXY;
  const browser = await chromium.launch({
    executablePath: process.env.HIW_EDGE,
    args: process.env.HIW_NO_SANDBOX === '1' ? ['--no-sandbox'] : [],
    proxy: proxy ? {server: proxy, bypass: 'localhost,127.0.0.1'} : undefined
  });
  try {
    const cases = [], references = [];
    await Promise.all(modes.map(async mode => {
      const context = await browser.newContext({
        viewport: {width: mode.width, height: mode.height},
        reducedMotion: mode.reduced ? 'reduce' : 'no-preference',
        ignoreHTTPSErrors: Boolean(proxy)
      });
      try {
        for (const lesson of lessons) cases.push(await checkLesson(context, mode, lesson, model));
        if (mode.screenshots) references.push(await checkReference(context, mode));
      } finally {
        await context.close();
      }
    }));
    references.sort((a, b) => a.file.localeCompare(b.file));
    cases.sort((a, b) => a.id - b.id || a.mode.localeCompare(b.mode));
    const passed = cases.every(result => result.passed) && references.length === 2;
    const report = {base: base.href, source: process.env.HIW_SOURCE, browser: browser.version(), referenceURL,
      passed, cases, references};
    const reportPath = path.join(output, `${release}-review.json`);
    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2) + '\n');
    console.log({passed, cases: cases.length, stateChecks: cases.reduce((sum, c) => sum + c.states.length, 0),
      axeScans: cases.reduce((sum, c) => sum + c.scans.length, 0), references: references.length, reportPath});
    if (!passed) process.exitCode = 1;
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error.stack);
  process.exitCode = 1;
});
