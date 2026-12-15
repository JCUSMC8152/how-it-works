const {spawn}=require('child_process');
const fs=require('fs');
const path=require('path');
const crypto=require('crypto');

const root=process.env.HIW_ROOT||process.cwd();
const python=process.env.HIW_PYTHON||'C:\\Users\\crawf\\Downloads\\hiw-python-embed\\python.exe';
const edge=process.env.HIW_EDGE||'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const hostedBase=(process.env.HIW_BASE||process.argv[2]||'').replace(/\/$/,'');
const evidencePrefix=(process.env.HIW_PREFIX||process.argv[3]||'local').replace(/[^a-z0-9-]/gi,'-');
const minId=Number(process.env.HIW_MIN||6),maxId=Number(process.env.HIW_MAX||10);
const idRange=`${String(minId).padStart(3,'0')}-${String(maxId).padStart(3,'0')}`;
const reportName=process.env.HIW_REPORT||process.argv[4]||`edge-${evidencePrefix}-${idRange}-review.json`;
const out=path.join(root,'docs','visual-review','windows-20261210');
const lessons=JSON.parse(fs.readFileSync(path.join(root,'src','lessons.json'),'utf8')).filter(x=>x.id>=minId&&x.id<=maxId);
fs.mkdirSync(out,{recursive:true});

const server=hostedBase?null:spawn(python,['-m','http.server','8767','--directory',path.join(root,'dist')],{stdio:'ignore',windowsHide:true});
const browserArgs=['--headless=new','--disable-gpu','--remote-debugging-port=9240','--user-data-dir='+path.join(root,'.edge-machine-profile')];
if(process.env.HIW_NO_SANDBOX==='1')browserArgs.push('--no-sandbox');
browserArgs.push('about:blank');
const browser=spawn(edge,browserArgs,{stdio:'ignore',windowsHide:true});
const pause=ms=>new Promise(r=>setTimeout(r,ms));
const digest=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');

async function waitFor(url){
  for(let i=0;i<120;i++){
    try{const response=await fetch(url);if(response.ok)return}catch{}
    await pause(200);
  }
  throw Error('Timed out: '+url);
}

async function session(url,width,height,reduced){
  const tab=await (await fetch('http://127.0.0.1:9240/json/new?'+encodeURIComponent(url),{method:'PUT'})).json();
  const ws=new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((resolve,reject)=>{ws.onopen=resolve;ws.onerror=reject});
  let sequence=0;
  const pending=new Map(),exceptions=[];
  ws.onmessage=event=>{
    const message=JSON.parse(event.data);
    if(message.method==='Runtime.exceptionThrown')exceptions.push(message.params.exceptionDetails.text);
    if(message.id&&pending.has(message.id)){
      const request=pending.get(message.id);pending.delete(message.id);
      message.error?request.reject(Error(message.error.message)):request.resolve(message.result);
    }
  };
  const send=(method,params={})=>new Promise((resolve,reject)=>{
    const id=++sequence;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}));
  });
  const evaluate=async expression=>(await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true})).result.value;
  await send('Page.enable');await send('Runtime.enable');await send('Network.enable');
  await send('Network.setCacheDisabled',{cacheDisabled:true});
  await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<600});
  await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:reduced?'reduce':'no-preference'}]});
  await send('Page.navigate',{url});
  for(let i=0;i<120;i++){
    if(await evaluate("document.readyState==='complete'&&/^1 \\/ /.test(document.querySelector('#stage-label')?.textContent||'')&&!!document.querySelector('#diagram svg')"))break;
    await pause(100);
  }
  return {ws,send,evaluate,exceptions};
}

async function panelShot(session,file){
  await session.evaluate("window.scrollTo(0,0);document.scrollingElement.scrollTop=0");
  await pause(50);
  const box=await session.evaluate("(()=>{const r=document.querySelector('#visual-panel').getBoundingClientRect();return{x:r.x,y:r.y,width:r.width,height:r.height}})()");
  const capture=await session.send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:box.x,y:box.y,width:box.width,height:box.height,scale:1}});
  const bytes=Buffer.from(capture.data,'base64');fs.writeFileSync(file,bytes);
  return {path:path.relative(root,file).split(path.sep).join('/'),sha256:digest(bytes),bytes:bytes.length};
}

async function fullShot(session,file){
  const metrics=await session.send('Page.getLayoutMetrics'),size=metrics.cssContentSize;
  const capture=await session.send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:0,y:0,width:Math.min(size.width,1600),height:Math.min(size.height,2200),scale:1}});
  const bytes=Buffer.from(capture.data,'base64');fs.writeFileSync(file,bytes);
  return {path:path.relative(root,file).split(path.sep).join('/'),sha256:digest(bytes),bytes:bytes.length};
}

async function reviewLesson(lesson,width,height,reduced){
  const mode=width<600?'phone':'desktop';
  const sessionBase=hostedBase||'http://127.0.0.1:8767';
  const s=await session(`${sessionBase}/${lesson.slug}/`,width,height,reduced);
  const baseline=await s.evaluate(`(()=>{const svg=document.querySelector('#diagram svg'),ids=[...document.querySelectorAll('[id]')].map(x=>x.id);const unlabeled=[...document.querySelectorAll('button,select,input')].filter(x=>!x.textContent.trim()&&!x.getAttribute('aria-label')&&!document.querySelector('label[for="'+x.id+'"]')).map(x=>x.id||x.tagName);return{title:document.title,innerWidth,scrollWidth:document.documentElement.scrollWidth,viewBox:svg.getAttribute('viewBox'),svgTitle:svg.querySelector('title')?.textContent||'',paused:svg.animationsPaused(),duplicateIds:[...new Set(ids.filter((x,i)=>ids.indexOf(x)!==i))],unlabeled}})()`);
  await s.evaluate("document.querySelector('[data-mode=try]').click()");
  const count=await s.evaluate("document.querySelector('#activity').options.length"),states=[];
  for(let state=0;state<count;state++){
    await s.evaluate(`(()=>{const select=document.querySelector('#activity');select.value='${state}';select.dispatchEvent(new Event('change',{bubbles:true}))})()`);
    await pause(150);
    const metadata=await s.evaluate("(()=>{const svg=document.querySelector('#diagram svg');return{option:document.querySelector('#activity').selectedOptions[0].textContent,result:document.querySelector('#result').textContent,viewBox:svg.getAttribute('viewBox'),paused:svg.animationsPaused(),currentTime:svg.getCurrentTime(),animationCount:svg.querySelectorAll('animate,animateTransform,animateMotion').length,text:[...svg.querySelectorAll('text')].map(x=>x.textContent).join(' | ')}})()");
    const screenshot=await panelShot(s,path.join(out,`${evidencePrefix}-hiw-${String(lesson.id).padStart(3,'0')}-${mode}-state-${state}.png`));
    states.push({...metadata,screenshot});
  }
  await s.evaluate("document.querySelector('[data-mode=show]').click();document.querySelector('#next').focus()");
  const before=await s.evaluate("document.querySelector('#stage-label').textContent");
  await s.send('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',windowsVirtualKeyCode:13,nativeVirtualKeyCode:13,text:'\r',unmodifiedText:'\r'});
  await s.send('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13,nativeVirtualKeyCode:13});await pause(150);
  const after=await s.evaluate("document.querySelector('#stage-label').textContent");
  const motion=await s.evaluate("(()=>{document.querySelector('#play').click();const svg=document.querySelector('#diagram svg'),a=svg.getCurrentTime();return new Promise(resolve=>setTimeout(()=>{const current=document.querySelector('#diagram svg');resolve({a,b:current.getCurrentTime(),paused:current.animationsPaused(),animationCount:current.querySelectorAll('animate,animateTransform,animateMotion').length,pressed:document.querySelector('#play').getAttribute('aria-pressed')})},400))})()");
  s.ws.close();
  return {id:lesson.id,slug:lesson.slug,mode,reduced,baseline,states,keyboard:{before,after,advanced:before!==after},motion,exceptions:s.exceptions};
}

async function reference(width,height){
  const mode=width<600?'phone':'desktop',s=await session('https://whatif.crawfordgroupholdings.com/engine-overheats/',width,height,width<600);
  const screenshot=await fullShot(s,path.join(out,`${evidencePrefix}-whatif-engine-reference-${mode}.png`));
  const summary=await s.evaluate("(()=>({title:document.title,innerWidth,scrollWidth:document.documentElement.scrollWidth,svgs:document.querySelectorAll('svg').length,buttons:document.querySelectorAll('button').length,headings:[...document.querySelectorAll('h1,h2')].slice(0,5).map(x=>x.textContent.trim())}))()");
  s.ws.close();return {mode,summary,screenshot,exceptions:s.exceptions};
}

(async()=>{
  await waitFor('http://127.0.0.1:9240/json/version');
  await waitFor(`${hostedBase||'http://127.0.0.1:8767'}/${lessons[0].slug}/`);
  const results=[];
  for(const lesson of lessons){
    results.push(await reviewLesson(lesson,1400,1000,false));
    results.push(await reviewLesson(lesson,393,900,true));
  }
  const references=[await reference(1400,1000),await reference(393,900)];
  const passed=results.every(result=>result.baseline.scrollWidth<=result.baseline.innerWidth+1&&!result.baseline.duplicateIds.length&&!result.baseline.unlabeled.length&&!result.exceptions.length&&result.keyboard.advanced&&(result.reduced||result.states.some(state=>state.animationCount>0))&&result.states.every(state=>state.viewBox===(result.mode==='phone'?'0 0 400 520':'0 0 600 350')&&(!result.reduced||state.animationCount===0||state.paused))&&(result.reduced?(result.motion.animationCount===0||result.motion.paused):result.motion.b>result.motion.a));
  const report={created:new Date().toISOString(),source:process.env.HIW_SOURCE||'working-tree',base:hostedBase||'local-build',comparison:'What If engine-overheating',ids:lessons.map(x=>x.id),results,references,passed};
  fs.writeFileSync(path.join(out,reportName),JSON.stringify(report,null,2));
  console.log(JSON.stringify({passed,ids:report.ids,cases:results.length,stateScreenshots:results.reduce((sum,x)=>sum+x.states.length,0),report:path.join(out,reportName)}));
  if(!passed)process.exitCode=1;
})().catch(error=>{console.error(error.stack||error);process.exitCode=1}).finally(()=>{if(server)server.kill();browser.kill()});
