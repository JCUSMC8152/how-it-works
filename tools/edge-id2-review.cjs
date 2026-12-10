const {spawn}=require('child_process');
const fs=require('fs');
const path=require('path');
const crypto=require('crypto');
const root='C:\\Users\\crawf\\Downloads\\hiw-bicycle-20261210-src\\how-it-works-visual-bicycle-phone-002-20261210';
const python='C:\\Users\\crawf\\Downloads\\hiw-python-embed\\python.exe';
const edge='C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const out=path.join(root,'docs','visual-review','windows-20261210');
const hostedBase=process.env.HIW_ID2_BASE||process.argv[2]||'';
const prefixValue=process.env.HIW_ID2_PREFIX||process.argv[3]||'';
const evidencePrefix=prefixValue?prefixValue+'-':'';
const reportName=process.env.HIW_ID2_REPORT||process.argv[4]||'edge-id2-review.json';
fs.mkdirSync(out,{recursive:true});
const server=hostedBase?null:spawn(python,['-m','http.server','8766','--directory',path.join(root,'dist')],{stdio:'ignore',windowsHide:true});
const browser=spawn(edge,['--headless=new','--disable-gpu','--remote-debugging-port=9239','--user-data-dir='+path.join(root,'.edge-id2-profile'),'about:blank'],{stdio:'ignore',windowsHide:true});
const pause=ms=>new Promise(r=>setTimeout(r,ms));
async function waitFor(url){for(let i=0;i<100;i++){try{const r=await fetch(url);if(r.ok)return}catch{}await pause(200)}throw Error('Timed out: '+url)}
async function session(url,width,height,reduced){
  const tab=await (await fetch('http://127.0.0.1:9239/json/new?'+encodeURIComponent(url),{method:'PUT'})).json();
  const ws=new WebSocket(tab.webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j});
  let seq=0;const pending=new Map(),exceptions=[];
  ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.method==='Runtime.exceptionThrown')exceptions.push(m.params.exceptionDetails.text);if(m.id&&pending.has(m.id)){const p=pending.get(m.id);pending.delete(m.id);m.error?p.j(Error(m.error.message)):p.r(m.result)}};
  const send=(method,params={})=>new Promise((r,j)=>{const id=++seq;pending.set(id,{r,j});ws.send(JSON.stringify({id,method,params}))});
  const evalv=async expression=>(await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true})).result.value;
  await send('Page.enable');await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<600});
  await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:reduced?'reduce':'no-preference'}]});
  await send('Page.navigate',{url});
  for(let i=0;i<100;i++){if(await evalv("document.readyState==='complete'&&/^1 \\/ /.test(document.querySelector('#stage-label')?.textContent||'')&&!!document.querySelector('#diagram svg')"))break;await pause(100)}
  return {ws,send,evalv,exceptions};
}
async function shot(s,file){
  const m=await s.send('Page.getLayoutMetrics'),z=m.cssContentSize;
  const cap=await s.send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:0,y:0,width:Math.min(z.width,1600),height:Math.min(z.height,2200),scale:1}});
  const bytes=Buffer.from(cap.data,'base64');fs.writeFileSync(file,bytes);
  return {path:file,sha256:crypto.createHash('sha256').update(bytes).digest('hex'),bytes:bytes.length};
}
async function inspect(width,height,reduced){
  const s=await session((hostedBase||'http://127.0.0.1:8766')+'/bicycle-gears/',width,height,reduced),mode=width<600?'phone':'desktop';
  const baseline=await s.evalv(`(()=>{const svg=document.querySelector('#diagram svg'),ids=[...document.querySelectorAll('[id]')].map(x=>x.id);const unlabeled=[...document.querySelectorAll('button,select,input')].filter(x=>!x.textContent.trim()&&!x.getAttribute('aria-label')&&!document.querySelector('label[for="'+x.id+'"]')).map(x=>x.id||x.tagName);return {title:document.title,innerWidth,scrollWidth:document.documentElement.scrollWidth,viewBox:svg.getAttribute('viewBox'),svgTitle:svg.querySelector('title')?.textContent||'',paused:svg.animationsPaused(),duplicateIds:[...new Set(ids.filter((x,i)=>ids.indexOf(x)!==i))],unlabeled}})()`);
  await s.evalv("document.querySelector('[data-mode=try]').click()");
  const count=await s.evalv("document.querySelector('#activity').options.length"),states=[];
  for(let n=0;n<count;n++){
    await s.evalv(`(()=>{const e=document.querySelector('#activity');e.value='${n}';e.dispatchEvent(new Event('change',{bubbles:true}))})()`);await pause(120);
    states.push(await s.evalv("(()=>({option:document.querySelector('#activity').selectedOptions[0].textContent,result:document.querySelector('#result').textContent,viewBox:document.querySelector('#diagram svg').getAttribute('viewBox'),paused:document.querySelector('#diagram svg').animationsPaused(),text:[...document.querySelectorAll('#diagram svg text')].map(x=>x.textContent).join(' | ')}))()"));
  }
  const screenshot=await shot(s,path.join(out,`${evidencePrefix}hiw-002-${mode}-state-${count-1}.png`));
  await s.evalv("document.querySelector('[data-mode=show]').click();document.querySelector('#next').focus()");
  const before=await s.evalv("document.querySelector('#stage-label').textContent");
  await s.send('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',windowsVirtualKeyCode:13,nativeVirtualKeyCode:13,text:'\r',unmodifiedText:'\r'});
  await s.send('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13,nativeVirtualKeyCode:13});await pause(120);
  const after=await s.evalv("document.querySelector('#stage-label').textContent");
  const motion=await s.evalv("(()=>{const svg=document.querySelector('#diagram svg');document.querySelector('#play').click();const a=svg.getCurrentTime();return new Promise(r=>setTimeout(()=>r({a,b:document.querySelector('#diagram svg').getCurrentTime(),paused:document.querySelector('#diagram svg').animationsPaused(),pressed:document.querySelector('#play').getAttribute('aria-pressed')}),350))})()");
  s.ws.close();return {id:2,slug:'bicycle-gears',mode,reduced,baseline,states,keyboard:{before,after,advanced:before!==after},motion,screenshot,exceptions:s.exceptions};
}
async function reference(width,height){
  const s=await session('https://whatif.crawfordgroupholdings.com/engine-overheats/',width,height,width<600);
  const screenshot=await shot(s,path.join(out,`whatif-engine-reference-${width<600?'phone':'desktop'}.png`));
  const summary=await s.evalv("(()=>({title:document.title,innerWidth,scrollWidth:document.documentElement.scrollWidth,svgs:document.querySelectorAll('svg').length,buttons:document.querySelectorAll('button').length,headings:[...document.querySelectorAll('h1,h2')].slice(0,5).map(x=>x.textContent.trim())}))()");
  s.ws.close();return {summary,screenshot,exceptions:s.exceptions};
}
(async()=>{
  await waitFor('http://127.0.0.1:9239/json/version');await waitFor((hostedBase||'http://127.0.0.1:8766')+'/bicycle-gears/');
  const results=[await inspect(1400,1000,false),await inspect(393,900,true)];
  const references=[await reference(1400,1000),await reference(393,900)];
  const passed=results.every(x=>x.baseline.scrollWidth<=x.baseline.innerWidth+1&&!x.baseline.duplicateIds.length&&!x.baseline.unlabeled.length&&!x.exceptions.length&&x.keyboard.advanced&&(x.reduced?x.motion.paused:x.motion.b>x.motion.a));
  const report={created:'2026-12-10',source:'b5f5335cf2817a744ca9771819dc4d320a757c7d',comparison:'What If engine-overheating',results,references,passed};
  fs.writeFileSync(path.join(out,reportName),JSON.stringify(report,null,2));
  console.log(JSON.stringify({passed,results:results.map(x=>({mode:x.mode,overflow:x.baseline.scrollWidth-x.baseline.innerWidth,viewBox:x.baseline.viewBox,keyboard:x.keyboard.advanced,motion:x.motion,exceptions:x.exceptions,states:x.states,shot:x.screenshot})),references:references.map(x=>x.screenshot)}));
  if(!passed)process.exitCode=1;
})().catch(e=>{console.error(e.stack||e);process.exitCode=1}).finally(()=>{if(server)server.kill();browser.kill()});
