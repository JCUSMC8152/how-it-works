const C={bg:'#132a32',panel:'#203d47',panel2:'#294952',ink:'#edf8f7',muted:'#b5dce2',cyan:'#66cddd',blue:'#2184a0',amber:'#edab79',gold:'#ffd28b',green:'#9fd49c',red:'#ef8c8c',water:'#43b8d0'};
const txt=(x,y,s,size=14,fill=C.ink,weight=500,anchor='start')=>`<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
const panel=(x,y,w,h,active=false)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${active?'#34545b':C.panel}" stroke="${active?C.gold:'#537681'}" stroke-width="${active?3:2}"/>`;
const pipe=(d,active=true,color=C.water,width=9)=>`<path d="${d}" fill="none" stroke="#39565f" stroke-width="${width+6}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${active?color:'#668087'}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${active?'stroke-dasharray="13 13"':''}>${active?'<animate attributeName="stroke-dashoffset" from="26" to="0" dur="1.6s" repeatCount="indefinite"/>':''}</path>`;
const badge=(label,x,y,w=118)=>`<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="#1a3139" stroke="#6a8a92"/><text x="${x+w/2}" y="${y+18}" text-anchor="middle" fill="${C.muted}" font-size="12" font-weight="800">${label}</text>`;
const droplet=(x,y,r=7,color=C.cyan)=>`<path d="M${x} ${y-r*1.6}C${x-r} ${y-r/2} ${x-r} ${y+r} ${x} ${y+r}C${x+r} ${y+r} ${x+r} ${y-r/2} ${x} ${y-r*1.6}Z" fill="${color}"/>`;
const common=(title,step,sub,mobile)=>`<rect width="${mobile?400:600}" height="${mobile?520:350}" rx="18" fill="${C.bg}"/>${txt(22,34,title,mobile?20:19,C.ink,800)}${badge(step,mobile?260:460,15,mobile?118:120)}${txt(22,mobile?62:59,sub,mobile?14:13,C.muted,600)}`;

function waterScene(n,m){
  const step=['SOURCE','CLARIFY','FILTER','DISINFECT','DELIVER'][n];
  if(m){
    const ys=[98,174,251,328,405];
    const labels=['SOURCE INTAKE','MIX + SETTLE','FILTER BED','CONTACT BASIN','TOWER → HOME'];
    let s=common('TAP WATER PATH',step,['Raw water enters the utility','Coagulant helps particles form floc','Layers trap additional material','Controlled dose reduces microbes','Stored water moves under pressure'][n],true);
    s+=pipe(`M62 ${ys[0]+34}V${ys[4]+28}H106`,true,C.water,8);
    ys.forEach((y,i)=>{s+=panel(62,y,316,63,i===n)+txt(82,y+24,labels[i],15,i===n?C.gold:C.ink,800)+txt(82,y+48,['River / lake / groundwater','Floc settles to the basin floor','Granular media · not a sieve alone','Dose + time are controlled','Elevated storage supplies a tap'][i],12,C.muted,500);});
    s+=`<path d="M22 101Q40 86 61 101V154H22Z" fill="#225d70" stroke="${C.cyan}" stroke-width="2"/>${droplet(42,113,6)}`;
    if(n===1)s+=Array.from({length:7},(_,i)=>`<circle cx="${220+i%3*18}" cy="${202+(i%2)*13}" r="${4+i%3}" fill="#d8aa72"><animate attributeName="cy" from="184" to="220" dur="${1.8+i*.15}s" repeatCount="indefinite"/></circle>`).join('');
    if(n===2)s+=`<path d="M280 266v30" stroke="#e7c68e" stroke-width="20" stroke-dasharray="4 5"/><path d="M280 265v31" stroke="${C.cyan}" stroke-width="5" stroke-dasharray="7 9"><animate attributeName="stroke-dashoffset" from="16" to="0" dur="1.2s" repeatCount="indefinite"/></path>`;
    if(n===3)s+=`<g fill="${C.red}">${[0,1,2].map(i=>`<circle cx="${254+i*18}" cy="357" r="5"><animate attributeName="r" values="5;1;5" dur="${1.4+i*.2}s" repeatCount="indefinite"/></circle>`).join('')}</g>`;
    if(n===4)s+=`<path d="M286 430v-26h24v26m-32 0h40" stroke="${C.gold}" stroke-width="4" fill="none"/><path d="M330 431h28v22h-28zM336 431v-12h16v12" fill="none" stroke="${C.ink}" stroke-width="3"/>`;
    return s+txt(22,505,'Representative surface-water process · local systems vary',12,C.muted,500);
  }
  let s=common('FROM SOURCE TO TAP',step,['Raw water enters the utility','Particles join, form floc, and settle','Water passes through filter media','Dose and contact reduce harmful microbes','Storage supports pressurized distribution'][n],false);
  s+=`<path d="M18 119Q48 92 81 119V257H18Z" fill="#225d70" stroke="${C.cyan}" stroke-width="2"/>${droplet(49,145,8)}${txt(50,284,'SOURCE',12,C.muted,800,'middle')}`;
  const xs=[99,213,327,441], labs=['MIX + SETTLE','FILTER','DISINFECT','STORAGE'];
  xs.forEach((x,i)=>{s+=panel(x,96,101,164,n===i+1)+txt(x+50,119,labs[i],12,n===i+1?C.gold:C.ink,800,'middle');});
  s+=pipe('M78 177H548V285H566',true,C.water,8);
  s+=`<path d="M112 145h76v83h-76z" fill="#315763" stroke="#7ba0a7"/><path d="M112 196Q150 178 188 196" fill="#27677b"/>${Array.from({length:7},(_,i)=>`<circle cx="${123+i*10}" cy="${155+i%2*16}" r="${3+i%3}" fill="#d8aa72">${n===1?`<animate attributeName="cy" from="145" to="215" dur="${1.8+i*.12}s" repeatCount="indefinite"/>`:''}</circle>`).join('')}`;
  s+=`<path d="M226 145h75v83h-75z" fill="#35545d" stroke="#7ba0a7"/><path d="M226 164h75M226 184h75M226 205h75" stroke="#e1be83" stroke-width="12"/>${n===2?pipe('M263 137V233',true,C.cyan,5):''}`;
  s+=`<path d="M340 145h75v83h-75z" fill="#27677b" stroke="#7ba0a7"/>${[0,1,2].map(i=>`<circle cx="${360+i*18}" cy="184" r="5" fill="${C.red}">${n===3?`<animate attributeName="opacity" values="1;.15;1" dur="${1.3+i*.2}s" repeatCount="indefinite"/>`:''}</circle>`).join('')}<path d="M350 213h54" stroke="${C.cyan}" stroke-width="4" stroke-dasharray="5 5"/>`;
  s+=`<path d="M470 218v-74h43v74m-50 0h57M476 144l7-26h18l7 26" fill="none" stroke="${C.gold}" stroke-width="5"/><path d="M529 234h39v37h-39zM538 234v-19h20v19" fill="none" stroke="${C.ink}" stroke-width="4"/>${n===4?pipe('M491 218V285H548V251',true,C.cyan,5):''}`;
  return s+txt(22,326,'Clear-looking water is not necessarily safe · treatment is controlled and tested',13,C.muted,600);
}

function wastewaterScene(n,m){
  const step=['COLLECT','SCREEN','BIOLOGY','LIQUID PATH','SOLIDS PATH'][n];
  if(m){
    let s=common('AFTER THE FLUSH',step,['Sewers carry flow to a plant','Debris is removed early','Air supports managed microorganisms','Clarified liquid continues to finishing','Separated solids need more treatment'][n],true);
    const ys=[100,180,260,340],labs=['SEWER + SCREEN','AERATION BASIN','SECONDARY CLARIFIER','FINISH / SOLIDS'];
    ys.forEach((y,i)=>s+=panel(22,y,356,64,(n<2&&i===0)||(n===2&&i===1)||(n>2&&i>=2))+txt(42,y+25,labs[i],15,C.ink,800));
    s+=pipe('M43 132H350V292',true,'#67aebd',7)+`<path d="M240 111v42m13-42v42" stroke="#b8c8c8" stroke-width="5"/><path d="M236 125l22 18m-22-2l22 18" stroke="#9a7861" stroke-width="5"/>`;
    s+=Array.from({length:9},(_,i)=>`<circle cx="${70+(i%5)*45}" cy="${312-(i%2)*18}" r="${3+i%3}" fill="${i%2?C.cyan:C.green}">${n===2?`<animate attributeName="cy" from="322" to="278" dur="${1.2+i*.13}s" repeatCount="indefinite"/>`:''}</circle>`).join('');
    s+=`<path d="M70 367Q200 332 330 367V386H70Z" fill="#7b674f" opacity=".75"/>${n===3?pipe('M200 361H350V443',true,C.cyan,6):''}${n===4?pipe('M200 381V461H70',true,C.amber,6):''}`;
    s+=txt(42,451,n===4?'→ solids treatment / managed use or disposal':'→ required finishing → permitted discharge or reuse',13,n===4?C.gold:C.cyan,700);
    return s+txt(22,504,'Municipal pathway shown · septic systems follow a different process',12,C.muted,500);
  }
  let s=common('WASTEWATER: TWO OUTPUT PATHS',step,['Collection brings wastewater to treatment','Screens remove debris for disposal','Managed microorganisms consume organic material','Liquid continues to required finishing','Sludge receives separate treatment'][n],false);
  s+=panel(18,90,112,183,n<2)+panel(151,90,127,183,n===2)+panel(299,90,127,183,n>2)+panel(448,90,134,75,n===3)+panel(448,198,134,75,n===4);
  s+=txt(74,115,'HEADWORKS',12,C.ink,800,'middle')+txt(214,115,'AERATION',12,C.ink,800,'middle')+txt(362,115,'CLARIFIER',12,C.ink,800,'middle')+txt(515,116,'LIQUID',12,C.ink,800,'middle')+txt(515,225,'SOLIDS',12,C.ink,800,'middle');
  s+=pipe('M18 179H448',true,'#67aebd',8)+`<path d="M68 129v91m16-91v91" stroke="#b8c8c8" stroke-width="5"/><path d="M61 145l30 23m-30 3l30 23" stroke="#9b765a" stroke-width="5"/>`;
  s+=`<path d="M164 142h101v96H164Z" fill="#285b68" stroke="#78a4ad"/>${Array.from({length:12},(_,i)=>`<circle cx="${176+(i%6)*15}" cy="${224-(i%3)*18}" r="${2+i%3}" fill="${i%2?C.cyan:C.green}">${n===2?`<animate attributeName="cy" from="226" to="145" dur="${1.1+i*.1}s" repeatCount="indefinite"/>`:''}</circle>`).join('')}`;
  s+=`<path d="M312 139h100l-13 98h-74z" fill="#286478" stroke="#78a4ad"/><path d="M325 218Q362 194 399 218V237H325Z" fill="#826b50"/><path d="M312 165h100" stroke="#a5e0ea" stroke-width="3"/>`;
  s+=n===3?pipe('M399 165H448',true,C.cyan,6):pipe('M362 217V235H448',n===4,C.amber,6);
  s+=`<path d="M468 137h93v17h-93" fill="none" stroke="${C.cyan}" stroke-width="4"/><path d="M474 249h81" stroke="${C.amber}" stroke-width="11" stroke-linecap="round"/>`;
  return s+txt(22,318,n===4?'Separated solids do not disappear: they require managed treatment':'Treated liquid still needs required finishing before discharge or reuse',13,C.muted,600);
}

function inventoryScene(n,m){
  const forecast=[20,40,60][n],order=forecast-10,boxes=[2,5,8][n];
  if(m){
    let s=common('GROCERY REPLENISHMENT',`${forecast} FORECAST`,`15 on hand + 5 safety stock → order ${order}`,true);
    s+=panel(22,94,170,173,true)+txt(107,120,'STORE SHELF',13,C.ink,800,'middle')+`<path d="M43 150h128M43 199h128M43 248h128" stroke="#89a6ac" stroke-width="5"/>`;
    s+=Array.from({length:15},(_,i)=>`<rect x="${48+(i%5)*24}" y="${130+Math.floor(i/5)*49}" width="17" height="20" rx="2" fill="${i<5?C.gold:C.cyan}" stroke="#173b48"/>`).join('');
    s+=panel(210,94,168,74,true)+txt(294,121,'ORDER MATH',13,C.ink,800,'middle')+txt(294,149,`${forecast} + 5 − 15 = ${order}`,20,C.gold,800,'middle');
    s+=panel(210,188,168,79,n>0)+`<path d="M235 237h75v-32h38l20 32v17H235Z" fill="#3a7180" stroke="${C.cyan}" stroke-width="3"/><circle cx="258" cy="254" r="10" fill="#152b33" stroke="${C.ink}"/><circle cx="344" cy="254" r="10" fill="#152b33" stroke="${C.ink}"/>`+txt(294,211,'SUPPLIER TRUCK',12,C.ink,800,'middle');
    s+=panel(22,292,356,151,true)+txt(42,322,`${order} units ordered`,17,C.gold,800)+txt(42,347,'Cartons move supplier → receiving → shelf',13,C.muted,600);
    s+=Array.from({length:boxes},(_,i)=>`<g><rect x="${44+(i%6)*49}" y="${370+Math.floor(i/6)*42}" width="35" height="28" rx="3" fill="${C.amber}" stroke="#553c2b" stroke-width="2"/>${n>0?`<animateTransform attributeName="transform" type="translate" values="0 0;${95-i*3} 0;0 0" dur="${3+i*.12}s" repeatCount="indefinite"/>`:''}</g>`).join('');
    return s+txt(22,495,'Forecasts are estimates · actual sales can differ',12,C.muted,500);
  }
  let s=common('ONE-PRODUCT REPLENISHMENT',`${forecast} UNIT FORECAST`,`Expected demand changes the purchase order`,false);
  s+=panel(18,88,166,184,true)+txt(101,113,'STORE · 15 ON HAND',12,C.ink,800,'middle')+`<path d="M36 147h130M36 199h130M36 251h130" stroke="#89a6ac" stroke-width="5"/>`;
  s+=Array.from({length:15},(_,i)=>`<rect x="${42+(i%5)*24}" y="${126+Math.floor(i/5)*52}" width="17" height="21" rx="2" fill="${i<5?C.gold:C.cyan}" stroke="#173b48"/>`).join('');
  s+=panel(211,88,174,89,true)+txt(298,113,'ORDER CALCULATION',12,C.ink,800,'middle')+txt(298,148,`${forecast} + 5 − 15 = ${order}`,21,C.gold,800,'middle');
  s+=panel(416,88,166,184,n>0)+txt(499,113,'SUPPLIER',12,C.ink,800,'middle')+`<path d="M435 166h83v-39h38l19 39v28H435Z" fill="#3a7180" stroke="${C.cyan}" stroke-width="3"/><circle cx="460" cy="195" r="12" fill="#152b33" stroke="${C.ink}"/><circle cx="548" cy="195" r="12" fill="#152b33" stroke="${C.ink}"/>`;
  s+=Array.from({length:boxes},(_,i)=>`<g><rect x="${430+(i%4)*34}" y="${220+Math.floor(i/4)*30}" width="26" height="23" rx="2" fill="${C.amber}" stroke="#553c2b"/>${n>0?`<animateTransform attributeName="transform" type="translate" values="0 0;-${190-i*4} 0;0 0" dur="${3.2+i*.12}s" repeatCount="indefinite"/>`:''}</g>`).join('');
  s+=pipe('M416 235H385V221H184',true,C.gold,5)+txt(298,207,`${order} UNIT PURCHASE ORDER`,13,C.gold,800,'middle');
  return s+txt(22,321,'Safety stock: 5 · New sales feed the next forecast · no lead time modeled',13,C.muted,600);
}

function payrollScene(n,m){
  const retirement=n>0?50:0,benefit=n>1?30:0,net=850-retirement-benefit;
  const deductions=[['WITHHOLDING',150,C.red],...(n>0?[['RETIREMENT',50,C.cyan]]:[]),...(n>1?[['BENEFIT',30,C.amber]]:[])];
  if(m){
    let s=common('FICTIONAL PAYCHECK',['BASIC','+ RETIREMENT','+ RETIREMENT + BENEFIT'][n],`$1,000 gross → $${net} net`,true);
    s+=panel(22,94,356,70,true)+txt(42,122,'GROSS PAY',14,C.ink,800)+txt(356,141,'$1,000',27,C.gold,800,'end');
    let y=188; deductions.forEach(([label,value,color],i)=>{s+=panel(42,y,316,52,i===deductions.length-1)+txt(61,y+32,label,13,C.ink,800)+txt(338,y+33,`− $${value}`,18,color,800,'end'); if(i<deductions.length-1)s+=pipe(`M200 ${y+52}V${y+65}`,true,color,4); y+=66;});
    s+=panel(22,398,356,66,true)+txt(42,426,'NET PAY',15,C.ink,800)+txt(356,448,`$${net}`,30,C.green,900,'end');
    s+=pipe(`M200 ${Math.min(y,382)}V398`,true,C.green,5);
    return s+txt(22,500,'Withholding is a payment toward tax, not final tax liability',12,C.muted,500);
  }
  let s=common('GROSS PAY → DEDUCTIONS → NET PAY',['BASIC PACKAGE','ADD RETIREMENT','ADD BENEFIT'][n],`Fictional values · no tax-rate calculation`,false);
  s+=panel(18,101,126,147,true)+txt(81,129,'GROSS PAY',12,C.ink,800,'middle')+txt(81,178,'$1,000',28,C.gold,900,'middle')+txt(81,211,'before deductions',12,C.muted,600,'middle');
  s+=panel(171,88,242,173,true)+txt(292,114,'DEDUCTIONS',12,C.ink,800,'middle');
  deductions.forEach(([label,value,color],i)=>{const y=137+i*42;s+=`<rect x="190" y="${y}" width="204" height="32" rx="8" fill="#172f38" stroke="${color}" stroke-width="2"/>`+txt(204,y+21,label,12,C.ink,800)+txt(380,y+22,`− $${value}`,15,color,800,'end')});
  s+=panel(440,101,142,147,true)+txt(511,129,'NET PAY',12,C.ink,800,'middle')+txt(511,178,`$${net}`,29,C.green,900,'middle')+txt(511,211,'take-home amount',12,C.muted,600,'middle');
  s+=pipe('M144 176H171',true,C.gold,5)+pipe('M413 176H440',true,C.green,5);
  s+=`<rect x="18" y="281" width="564" height="18" rx="9" fill="#2b4851"/><rect x="18" y="281" width="${564*net/1000}" height="18" rx="9" fill="${C.green}"><animate attributeName="width" from="0" to="${564*net/1000}" dur="1.2s" fill="freeze"/></rect>`;
  return s+txt(22,327,`$1,000 − $150${retirement?' − $50':''}${benefit?' − $30':''} = $${net}`,15,C.ink,700);
}

function paymentScene(n,m){
  const step=['AUTHORIZE','CAPTURE','CLEAR','SETTLE'][n];
  const stageText=['Issuer response reserves availability · merchant not funded','Merchant submits the approved $100 amount','Records determine obligations among participants','$100 − illustrative $3 fee = $97 merchant funding'][n];
  if(m){
    let s=common('CARD PAYMENT',step,stageText,true);
    const ys=[96,171,246,321],labs=['CUSTOMER + CARD','MERCHANT + TERMINAL','NETWORK + ISSUER','ACQUIRER + DEPOSIT'];
    ys.forEach((y,i)=>s+=panel(22,y,356,58,(n===0&&i<3)||(n===1&&i===1)||(n===2&&i===2)||(n===3&&i===3))+txt(42,y+24,labs[i],14,C.ink,800)+txt(357,y+40,['$100 request',n===0?'APPROVED ≠ DEPOSIT':n===1?'CAPTURE $100':'SALE $100',n===2?'OBLIGATION RECORDS':'ISSUER ↔ NETWORK',n===3?'$97 FUNDED':'NOT YET FUNDED'][i],12,i===n?C.gold:C.muted,700,'end'));
    const endY=[246,246,321,379][n]; s+=pipe(`M200 154V${endY}`,true,n===3?C.green:C.cyan,6);
    s+=`<rect x="52" y="112" width="48" height="30" rx="5" fill="${C.gold}"/><path d="M60 126h32" stroke="#3d3325" stroke-width="4"/><rect x="270" y="187" width="65" height="39" rx="7" fill="#314d57" stroke="${C.cyan}" stroke-width="3"/><rect x="282" y="195" width="41" height="17" fill="#7da7ad"/>`;
    if(n===3)s+=txt(200,426,'$97',28,C.green,900,'middle')+txt(200,451,'merchant funding under its agreement',12,C.muted,600,'middle');
    else s+=txt(200,426,n===0?'APPROVED':'$100',27,C.gold,900,'middle')+txt(200,451,n===0?'authorization is not a bank deposit':step.toLowerCase()+' stage',12,C.muted,600,'middle');
    return s+txt(22,500,'Actors, fees, and timing vary · no settlement time promised',12,C.muted,500);
  }
  let s=common('A $100 CARD SALE',step,stageText,false);
  const xs=[18,133,248,363,478],labs=['CUSTOMER','MERCHANT','ACQUIRER','NETWORK','ISSUER'];
  xs.forEach((x,i)=>{const active=n===0||n===2||(n===1&&i===1)||(n===3&&i>0);s+=panel(x,106,104,105,active)+txt(x+52,130,labs[i],11,C.ink,800,'middle');});
  s+=`<rect x="39" y="149" width="60" height="35" rx="5" fill="${C.gold}"/><path d="M48 164h41" stroke="#4f3d23" stroke-width="5"/><rect x="156" y="145" width="59" height="45" rx="7" fill="#314d57" stroke="${C.cyan}" stroke-width="3"/><rect x="167" y="153" width="37" height="18" fill="#7da7ad"/>`;
  s+=`<path d="M271 153h58v38h-58zM283 153v-16h34v16" fill="none" stroke="${C.ink}" stroke-width="3"/><circle cx="415" cy="160" r="25" fill="#19343e" stroke="${C.cyan}" stroke-width="3"/><path d="M400 160h30m-15-15v30" stroke="${C.cyan}" stroke-width="3"/><path d="M500 149h61v41h-61zM507 149v-15h47v15" fill="none" stroke="${C.ink}" stroke-width="3"/>`;
  const routes=[['M122 158H478','request → approval'],['M185 211V255H300','capture $100'],['M248 158H582','clearing records'],['M530 211V271H185V211','$97 merchant funding']];
  s+=pipe(routes[n][0],true,n===3?C.green:C.cyan,6)+txt(300,248,routes[n][1],14,n===3?C.green:C.gold,800,'middle');
  if(n===3)s+=panel(184,268,232,42,true)+txt(300,295,'$100 − $3 = $97',20,C.green,900,'middle');
  else s+=badge(n===0?'NO DEPOSIT YET':step,241,278,118);
  return s+txt(22,331,'Authorization approves a request; settlement moves funds later',13,C.muted,600);
}

export function civicBusinessScene(id,n,mobile=false){
  if(id===41)return waterScene(n,mobile);
  if(id===42)return wastewaterScene(n,mobile);
  if(id===43)return inventoryScene(n,mobile);
  if(id===44)return payrollScene(n,mobile);
  if(id===45)return paymentScene(n,mobile);
  throw Error('Unsupported civic/business lesson');
}
