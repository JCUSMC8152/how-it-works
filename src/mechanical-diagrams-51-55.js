const C={bg:'#132a32',panel:'#203d47',panel2:'#294952',ink:'#edf8f7',muted:'#b5dce2',cyan:'#66cddd',blue:'#2184a0',amber:'#edab79',gold:'#ffd28b',green:'#9fd49c',red:'#ef8c8c',steel:'#9eb7bd'};
const txt=(x,y,s,size=14,fill=C.ink,weight=500,anchor='start')=>`<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
const panel=(x,y,w,h,active=false)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${active?'#34545b':C.panel}" stroke="${active?C.gold:'#537681'}" stroke-width="${active?3:2}"/>`;
const badge=(label,x,y,w=118)=>`<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="#1a3139" stroke="#6a8a92"/><text x="${x+w/2}" y="${y+18}" text-anchor="middle" fill="${C.gold}" font-size="12" font-weight="800">${label}</text>`;
const common=(title,step,sub,mobile)=>`<rect width="${mobile?400:600}" height="${mobile?520:350}" rx="18" fill="${C.bg}"/>${txt(22,34,title,mobile?19:18,C.ink,800)}${badge(step,mobile?260:460,15,mobile?118:120)}${txt(22,mobile?62:59,sub,mobile?13:12,C.muted,600)}`;
const arrow=(x1,y1,x2,y2,color=C.gold,width=6)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/><path d="M${x2-9} ${y2-12}L${x2} ${y2}L${x2+9} ${y2-12}" fill="none" stroke="${color}" stroke-width="${width-1}" stroke-linecap="round"/>`;
const gear=(cx,cy,r,teeth,fill=C.panel2,stroke=C.cyan)=>`<g transform="translate(${cx} ${cy})"><path d="${Array.from({length:teeth*2},(_,i)=>{const a=-Math.PI/2+i*Math.PI/teeth,rr=i%2?r:r+7;return `${i?'L':'M'}${(rr*Math.cos(a)).toFixed(1)} ${(rr*Math.sin(a)).toFixed(1)}`}).join('')}Z" fill="${fill}" stroke="${stroke}" stroke-width="3"/><circle r="${r*.38}" fill="#132a32" stroke="${stroke}" stroke-width="3"/></g>`;
const wheel=(cx,cy,r,label)=>`<g transform="translate(${cx} ${cy})"><circle r="${r}" fill="#192d35" stroke="${C.steel}" stroke-width="6"/><circle r="${r*.3}" fill="${C.panel2}" stroke="${C.cyan}" stroke-width="3"/>${Array.from({length:8},(_,i)=>`<path d="M0 0V-${r*.72}" stroke="#66858d" stroke-width="2" transform="rotate(${i*45})"/>`).join('')}${txt(0,r+22,label,12,C.muted,800,'middle')}</g>`;

function lever(n,m){
  const ratio=n+1, effort=Math.round(120/ratio),W=m?400:600,H=m?520:350;
  const pivotX=m?300:440,loadX=m?340:520,effortX=pivotX-(loadX-pivotX)*ratio;
  const beamY=m?250:180;
  let s=common('LEVER: FORCE × DISTANCE',`${ratio}:1 ARM RATIO`,m?`Longer effort arm needs less force: ${effort} N`:`A ${ratio}× effort arm balances the same 120 N load with ${effort} N`,m);
  s+=`<path d="M${effortX} ${beamY}H${loadX}" stroke="#d7a66e" stroke-width="${m?15:18}" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" values="0 ${pivotX} ${beamY};-2 ${pivotX} ${beamY};0 ${pivotX} ${beamY}" dur="2.2s" repeatCount="indefinite"/></path><path d="M${pivotX-28} ${beamY+68}L${pivotX} ${beamY+8}L${pivotX+28} ${beamY+68}Z" fill="#6d8790" stroke="${C.ink}" stroke-width="3"/>`;
  s+=arrow(effortX,beamY-(m?85:92),effortX,beamY-12,C.gold,6)+arrow(loadX,beamY-(m?64:70),loadX,beamY-12,C.red,6);
  s+=txt(effortX,beamY-(m?98:108),`EFFORT ${effort} N`,m?13:14,C.gold,900,'middle')+txt(loadX,beamY-(m?78:86),'LOAD 120 N',m?13:14,C.red,900,'middle');
  if(m){s+=panel(20,355,360,108)+txt(38,384,`Effort arm: ${(ratio*.2).toFixed(1)} m`,14,C.ink,800)+txt(38,410,'Load arm: 0.2 m',14,C.ink,800)+txt(38,438,`${effort} N × ${(ratio*.2).toFixed(1)} m = 24 N·m`,14,C.cyan,900);}
  else{s+=panel(35,258,530,62)+txt(58,286,`EFFORT ARM ${(ratio*.2).toFixed(1)} m`,13,C.gold,900)+txt(285,286,'LOAD ARM 0.2 m',13,C.red,900)+txt(300,307,`Balanced moments: ${effort} × ${(ratio*.2).toFixed(1)} = 120 × 0.2 = 24 N·m`,13,C.cyan,800,'middle');}
  return s+txt(22,m?500:340,'Ideal static balance; real pivots add friction and structure has weight',11,C.muted,500);
}

function screwJack(n,m){
  const lead=[2,4,8,10][n],turns=100/lead,W=m?400:600;
  const cx=m?200:330,baseY=m?430:294,saddleY=m?145:88;
  let s=common('SCREW JACK',`${lead} mm / TURN`,m?`${turns} handle turns raise the saddle 100 mm`:`Thread lead sets travel per turn: ${turns} turns produce 100 mm ideal lift`,m);
  s+=`<path d="M${cx-100} ${baseY}H${cx+100}L${cx+72} ${baseY-40}H${cx-72}Z" fill="#46626a" stroke="${C.steel}" stroke-width="3"/><rect x="${cx-38}" y="${saddleY+42}" width="76" height="${baseY-saddleY-78}" rx="10" fill="#273f48" stroke="${C.steel}" stroke-width="3"/>`;
  const threadTop=saddleY+58,threadBottom=baseY-48,spacing=m?Math.max(10,lead*2.1):Math.max(8,lead*1.5);
  for(let y=threadTop;y<threadBottom;y+=spacing)s+=`<path d="M${cx-31} ${y}L${cx+31} ${y-7}" stroke="${C.gold}" stroke-width="3"/>`;
  s+=`<path d="M${cx} ${saddleY+55}V${baseY-48}" stroke="${C.cyan}" stroke-width="10"/><rect x="${cx-85}" y="${saddleY+18}" width="170" height="32" rx="7" fill="#d29b69" stroke="#ffe0c7" stroke-width="3"/><rect x="${cx-64}" y="${saddleY-18}" width="128" height="36" rx="5" fill="#6d7e83" stroke="${C.ink}" stroke-width="3"/>`;
  s+=txt(cx,saddleY+5,'1000 N LOAD',m?13:14,C.ink,900,'middle');
  const handleY=m?340:235;
  s+=`<g transform="translate(${cx} ${handleY})"><path d="M-86 0H86" stroke="${C.amber}" stroke-width="10" stroke-linecap="round"/><circle cx="86" r="13" fill="${C.gold}"/><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="${[3.6,3,2.4,2][n]}s" repeatCount="indefinite" additive="sum"/></g>`;
  s+=`<path d="M${cx+110} ${saddleY+48}V${saddleY+10}" stroke="${C.green}" stroke-width="6"><animate attributeName="y2" values="${saddleY+20};${saddleY};${saddleY+20}" dur="2s" repeatCount="indefinite"/></path><path d="M${cx+101} ${saddleY+20}l9-12 9 12" fill="none" stroke="${C.green}" stroke-width="5"/>`;
  if(m){s+=panel(20,455,360,42)+txt(200,482,`100 mm ÷ ${lead} mm/turn = ${turns} turns`,14,C.cyan,900,'middle');}
  else{s+=panel(38,255,190,66)+panel(372,255,190,66)+txt(133,282,'ROTATION → TRAVEL',13,C.gold,900,'middle')+txt(133,304,`${lead} mm each turn`,13,C.ink,700,'middle')+txt(467,282,'IDEAL LIFT',13,C.green,900,'middle')+txt(467,304,`${turns} turns / 100 mm`,13,C.ink,700,'middle');}
  return s+txt(22,m?514:340,'Pitch is exaggerated; friction and capacity are not calculated',11,C.muted,500);
}

function ratchet(n,m){
  const states=['FORWARD DRIVE','REVERSE BLOCKED','PAWL RELEASED','RE-ENGAGED'],W=m?400:600,cx=m?190:300,cy=m?270:185,r=m?88:90;
  let s=common('RATCHET + PAWL',states[n],m?['Wheel advances; pawl rides over teeth','Pawl seats against a tooth and blocks reverse','Pawl lifted clear; wheel can move either way','Pawl returns to a tooth before holding'][n]:['Drive turns the toothed wheel while the pawl rides over each tooth','Reverse torque seats the pawl face against a tooth and stops the wheel','The pawl is intentionally lifted clear, so the wheel is no longer held','The pawl returns to a gap and can hold the next reverse attempt'][n],m);
  s+=`<g transform="translate(${cx} ${cy})">${gear(0,0,r,12,'#31535e',C.cyan)}${n===0||n===2?`<animateTransform attributeName="transform" type="rotate" from="0" to="${n===0?360:-360}" dur="${n===0?3:4}s" repeatCount="indefinite" additive="sum"/>`:n===1?'<animateTransform attributeName="transform" type="rotate" values="0;-5;0" dur=".7s" repeatCount="indefinite" additive="sum"/>':''}</g>`;
  const px=m?315:445,py=m?155:92,tipX=cx+(m?68:72),tipY=cy-(m?50:54),lift=n===2?-45:n===3?-10:0;
  s+=`<g transform="rotate(${lift} ${px} ${py})"><path d="M${px} ${py}L${tipX} ${tipY}" stroke="${n===1?C.red:C.gold}" stroke-width="${m?18:20}" stroke-linecap="round"/><circle cx="${px}" cy="${py}" r="13" fill="${C.panel2}" stroke="${C.ink}" stroke-width="3"/>${n===0?'<animateTransform attributeName="transform" type="rotate" values="0;7;0" dur=".7s" repeatCount="indefinite" additive="sum"/>':''}</g>`;
  s+=txt(m?px:px+55,m?py-26:py+22,'PAWL',13,n===1?C.red:C.gold,900,'middle');
  if(m){s+=panel(20,390,360,68,n===1)+txt(38,417,n===1?'CONTACT FACE CARRIES REVERSE LOAD':n===2?'NO CONTACT: HOLDING FUNCTION DISABLED':'TOOTH-BY-TOOTH INDEXING',13,n===1?C.red:C.cyan,900)+txt(38,442,n===1?'Wheel only rocks into the stop':'State shows the actual pawl position',12,C.muted,600);}
  else{s+=panel(42,282,516,42,n===1)+txt(300,309,n===1?'REVERSE ATTEMPT → PAWL/TOOTH CONTACT → STOP':n===2?'PAWL CLEAR → WHEEL FREE IN EITHER DIRECTION':'FORWARD TOOTH PASSES → PAWL DROPS INTO NEXT GAP',13,n===1?C.red:C.cyan,900,'middle');}
  return s+txt(22,m?500:340,'Teaching geometry; tooth strength, impact and wear are not calculated',11,C.muted,500);
}

function bearing(n,m){
  const states=['STATIONARY','INNER RACE TURNS','RADIAL LOAD','POOR LUBRICATION'],W=m?400:600,cx=m?200:300,cy=m?250:190,outer=m?128:105,inner=m?61:52,ballR=m?15:13;
  let s=common('BALL BEARING CUTAWAY',states[n],m?['Balls separate stationary races','Inner race drives rolling elements','Load passes through a compressed contact zone','Thin lubricant film raises friction and heat'][n]:['Balls separate the shaft race from the fixed outer housing','The turning inner race makes each ball roll and circulate around the raceway','A radial force crosses the loaded balls into the stationary housing','Insufficient lubricant increases sliding friction and local heating'][n],m);
  s+=`<circle cx="${cx}" cy="${cy}" r="${outer}" fill="#1a3139" stroke="${C.steel}" stroke-width="18"/><circle cx="${cx}" cy="${cy}" r="${inner}" fill="#36545d" stroke="${n===3?C.red:C.cyan}" stroke-width="18"/><circle cx="${cx}" cy="${cy}" r="${inner-19}" fill="#132a32" stroke="${C.steel}" stroke-width="4"/>`;
  const balls=Array.from({length:8},(_,i)=>{const a=i*Math.PI/4,active=n===2&&(i===2||i===3),x=cx+(outer+inner)/2*Math.cos(a),y=cy+(outer+inner)/2*Math.sin(a);return `<g transform="translate(${x} ${y})"><circle r="${ballR+(active?2:0)}" fill="${active?C.gold:n===3?C.amber:'#d6e5e6'}" stroke="${active?C.red:'#5d747a'}" stroke-width="3"/>${n===1?'<path d="M-7 0H7" stroke="#55717a" stroke-width="3"><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="1.2s" repeatCount="indefinite"/></path>':''}</g>`;}).join('');
  s+=`<g transform="rotate(0 ${cx} ${cy})">${balls}${n===1?`<animateTransform attributeName="transform" type="rotate" from="0 ${cx} ${cy}" to="360 ${cx} ${cy}" dur="4s" repeatCount="indefinite"/>`:''}</g>`;
  if(n===2)s+=arrow(cx,cy-(outer+65),cx,cy-outer+8,C.red,8)+txt(cx,cy-(outer+78),'RADIAL LOAD',14,C.red,900,'middle');
  if(n===3)s+=`<path d="M${cx-92} ${cy-70}q-18 22 0 44q18-22 0-44M${cx+82} ${cy+42}q-18 22 0 44q18-22 0-44" fill="${C.red}" opacity=".85"><animate attributeName="opacity" values=".35;1;.35" dur="1.3s" repeatCount="indefinite"/></path>`;
  if(m){s+=panel(20,405,360,62,n===3)+txt(38,432,n===2?'SHAFT → INNER RACE → BALLS → OUTER RACE':n===3?'THIN FILM → MORE SLIDING + HEAT':'ROLLING CONTACT SEPARATES THE RACES',12,n===3?C.red:C.cyan,900)+txt(38,454,'Real contact patches are small and elastic',11,C.muted,600);}
  else{s+=panel(45,296,510,32,n===3)+txt(300,317,n===2?'LOAD PATH: SHAFT → INNER RACE → BALLS → OUTER RACE / HOUSING':n===3?'POOR LUBRICATION → MORE SLIDING FRICTION + HEAT':'BALLS ROLL BETWEEN INNER AND OUTER RACEWAYS',12,n===3?C.red:C.cyan,900,'middle');}
  return s+txt(22,m?500:340,'Contact deformation is exaggerated; life and capacity are not calculated',11,C.muted,500);
}

function differential(n,m){
  const speeds=[[100,100],[80,120],[60,140],[0,200]][n],W=m?400:600,cx=m?200:300,cy=m?270:180;
  let s=common('OPEN DIFFERENTIAL',`${speeds[0]} / ${speeds[1]} rpm`,m?`Left + right average remains the 100 rpm carrier speed`:`Carrier speed is the average axle speed: (${speeds[0]} + ${speeds[1]}) ÷ 2 = 100 rpm`,m);
  const leftX=m?66:90,rightX=m?334:510,wheelY=m?375:220;
  s+=wheel(leftX,wheelY,m?35:34,`LEFT ${speeds[0]}`)+wheel(rightX,wheelY,m?35:34,`RIGHT ${speeds[1]}`);
  s+=`<path d="M${leftX+35} ${wheelY}H${cx-58}M${cx+58} ${wheelY}H${rightX-35}" stroke="${C.steel}" stroke-width="11"/>`;
  s+=`<g transform="translate(${cx} ${cy})">${gear(0,0,m?70:68,18,'#31535e',C.gold)}<circle r="${m?49:47}" fill="#152d35" stroke="${C.steel}" stroke-width="4"/>${n>0?gear(0,-2,m?19:18,10,'#406772',C.cyan):gear(0,-2,m?19:18,10,'#406772',C.steel)}<path d="M-${m?50:48} 0H${m?50:48}" stroke="${C.amber}" stroke-width="8"/><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="3s" repeatCount="indefinite" additive="sum"/></g>`;
  s+=`<g transform="translate(${cx-54} ${wheelY})">${gear(0,0,m?25:24,12,'#31535e',C.cyan)}${speeds[0]?`<animateTransform attributeName="transform" type="rotate" from="0" to="-360" dur="${(240/speeds[0]).toFixed(2)}s" repeatCount="indefinite" additive="sum"/>`:''}</g><g transform="translate(${cx+54} ${wheelY})">${gear(0,0,m?25:24,12,'#31535e',C.cyan)}<animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="${(240/speeds[1]).toFixed(2)}s" repeatCount="indefinite" additive="sum"/></g>`;
  if(!m)s+=`<path d="M410 118L356 ${cy-43}" stroke="${C.gold}" stroke-width="10" stroke-linecap="round"/>${gear(410,95,25,12,'#31535e',C.gold)}`+txt(410,68,'DRIVE PINION',11,C.gold,900,'middle')+txt(cx,88,'RING GEAR / CARRIER',11,C.gold,900,'middle');
  if(m){s+=panel(20,445,360,42)+txt(200,466,`(${speeds[0]} + ${speeds[1]}) ÷ 2 = 100 rpm`,14,C.cyan,900,'middle')+txt(200,483,n===3?'One wheel stopped; the other doubles in this ideal speed example':'Spider gears allow unequal axle speeds',11,C.muted,600,'middle');}
  else{s+=panel(72,288,456,40)+txt(300,307,`LEFT ${speeds[0]} + RIGHT ${speeds[1]} = 200 rpm total`,13,C.cyan,900,'middle')+txt(300,322,n===0?'Spider gears do not spin relative to the carrier':'Spider gears rotate relative to the carrier as axle speeds differ',11,C.muted,600,'middle');}
  return s+txt(22,m?510:340,'Ideal speed relation only; available traction and torque are separate',11,C.muted,500);
}

export function mechanicalScene(id,n,mobile=false){
  if(id===51)return lever(n,mobile);
  if(id===52)return screwJack(n,mobile);
  if(id===53)return ratchet(n,mobile);
  if(id===54)return bearing(n,mobile);
  if(id===55)return differential(n,mobile);
  throw Error('Unsupported mechanical lesson');
}
