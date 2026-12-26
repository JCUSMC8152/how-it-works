const fs=require('fs'),assert=require('assert/strict'),{spawn}=require('child_process');
process.env.PORT='4199';process.env.BASE_URL='http://127.0.0.1:4199';
process.env.LESSON_IDS=[1,13,24,31,50,100,150,...Array.from({length:50},(_,i)=>151+i)].join(',');
require('./server.cjs');
async function run(file){await new Promise((resolve,reject)=>{const p=spawn(process.execPath,[file],{stdio:'inherit',env:process.env});p.once('error',reject);p.once('exit',code=>code===0?resolve():reject(Error(file+' exit '+code)));});}
(async()=>{const lessons=JSON.parse(fs.readFileSync('src/lessons.json'));assert.equal(lessons.length,200);let ready=false;for(let i=0;i<30;i++){try{ready=(await fetch(process.env.BASE_URL)).ok;if(ready)break;}catch{}await new Promise(r=>setTimeout(r,100));}assert.ok(ready,'local server ready');
const sm=await (await fetch(process.env.BASE_URL+'/sitemap.xml')).text();assert.equal((sm.match(/<loc>/g)||[]).length,207);assert.ok(sm.includes("/digital-safety</loc>"));assert.equal((await fetch(process.env.BASE_URL+"/digital-safety")).status,200);
for(const l of lessons){const r=await fetch(process.env.BASE_URL+'/'+l.slug);assert.equal(r.status,200);assert.ok((await r.text()).includes('data-lesson="'+l.id+'"'));assert.ok(sm.includes('/'+l.slug+'</loc>'));}
await run('tests/browser.cjs');await run('tests/release.cjs');
fs.writeFileSync('docs/qualification-200.json',JSON.stringify({checkedAt:new Date().toISOString(),passed:true,lessonRoutes:200,sitemapPages:207,browserJourneys:114,viewports:[1440,393],nativeScreenReader:false},null,2));console.log('QUALIFICATION_200_PASSED');process.exit(0);})().catch(e=>{console.error(e);process.exit(1)});
