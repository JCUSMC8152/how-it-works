import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const safety=JSON.parse(readFileSync('src/digital-safety.json','utf8'));
const registry=JSON.parse(readFileSync('src/lessons.json','utf8'));
const page=readFileSync('dist/digital-safety/index.html','utf8');
const home=readFileSync('dist/index.html','utf8'),sitemap=readFileSync('dist/sitemap.xml','utf8');
test('supplemental lab preserves all 200 original lessons, 8 unique topics, 207 sitemap entries',()=>{
 assert.equal(registry.length,200);assert.equal(safety.length,8);assert.equal(new Set(safety.map(l=>l.slug)).size,8);
 assert(safety.every(l=>!registry.some(r=>r.slug===l.slug)));
 assert.equal((sitemap.match(/<loc>/g)||[]).length,207);assert(sitemap.includes('/digital-safety</loc>'));assert(home.includes('href="/digital-safety"'));
});
test('each scenario has three distinct state consequences, one correct answer and reviewed source',()=>{
 for(const l of safety){
  assert.equal(l.options.length,3);assert.equal(l.notes.length,3);assert.equal(l.outcomes.length,3);assert.equal(new Set(l.outcomes.map(v=>JSON.stringify(v))).size,3);assert.equal(l.nodes.length,3);
  assert(l.outcomes.every(v=>v.length===3&&v.every(x=>typeof x==='string'&&x.length)));
  assert(Number.isInteger(l.correct)&&l.correct>=0&&l.correct<3);assert(l.source.startsWith('https://'));assert(l.reviewed==='2026-12-20');assert(l.limit.length>20);
  assert(page.includes('id="'+l.slug+'"'));
 }
 assert.equal((page.match(/data-choice=/g)||[]).length,24);
 assert.equal((page.match(/data-correct="true"/g)||[]).length,8);
});
test('page has static explanations, reference links, CSP-compatible assets and no account forms',()=>{
 assert.equal((page.match(/Explain the safer choice/g)||[]).length,8);assert.equal((page.match(/Read the primary source/g)||[]).length,8);
 assert(page.includes('<noscript>'));assert(page.includes('src="/digital-safety.js"'));assert(page.includes('href="/digital-safety.css"'));
 assert(!/<script(?![^>]*src=)[^>]*>/.test(page));assert(!/<form\b/.test(page));
 const js=readFileSync('public/digital-safety.js','utf8');assert(!/\bfetch\(|localStorage|sessionStorage|XMLHttpRequest|sendBeacon/.test(js));
});
