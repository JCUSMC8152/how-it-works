const C={bg:'#132a32',panel:'#203d47',panel2:'#294952',ink:'#edf8f7',muted:'#b5dce2',cyan:'#66cddd',blue:'#2184a0',amber:'#edab79',gold:'#ffd28b',green:'#9fd49c',red:'#ef8c8c',soil:'#80654b'};
const txt=(x,y,s,size=14,fill=C.ink,weight=500,anchor='start')=>`<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
const panel=(x,y,w,h,active=false)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${active?'#34545b':C.panel}" stroke="${active?C.gold:'#537681'}" stroke-width="${active?3:2}"/>`;
const badge=(label,x,y,w=118)=>`<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="#1a3139" stroke="#6a8a92"/><text x="${x+w/2}" y="${y+18}" text-anchor="middle" fill="${C.gold}" font-size="12" font-weight="800">${label}</text>`;
const common=(title,step,sub,mobile)=>`<rect width="${mobile?400:600}" height="${mobile?520:350}" rx="18" fill="${C.bg}"/>${txt(22,34,title,mobile?20:19,C.ink,800)}${badge(step,mobile?260:460,15,mobile?118:120)}${txt(22,mobile?62:59,sub,mobile?14:13,C.muted,600)}`;
const flow=(d,active=true,color=C.cyan,width=6,dur=1.6)=>`<path d="${d}" fill="none" stroke="#3a555e" stroke-width="${width+5}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${active?color:'#607980'}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${active?'stroke-dasharray="12 14"':''}>${active?`<animate attributeName="stroke-dashoffset" from="26" to="0" dur="${dur}s" repeatCount="indefinite"/>`:''}</path>`;
const parcel=(x,y,w=42)=>`<g transform="translate(${x} ${y})"><path d="M0 8L${w/2} 0L${w} 8V${w*.72}L${w/2} ${w*.92}L0 ${w*.72}Z" fill="${C.amber}" stroke="#5b3f2f" stroke-width="2"/><path d="M0 8l${w/2} 10L${w} 8M${w/2} 18v${w*.64}" fill="none" stroke="#8f6549" stroke-width="2"/><rect x="${w*.56}" y="${w*.27}" width="${w*.31}" height="${w*.2}" rx="2" fill="#eef5ed"/><path d="M${w*.6} ${w*.34}h${w*.22}M${w*.6} ${w*.4}h${w*.16}" stroke="#3c555d"/></g>`;
const van=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 19h65V0h35l25 27v30H0Z" fill="#397787" stroke="${C.cyan}" stroke-width="3"/><path d="M72 6h22l18 21H72Z" fill="#9fdbe3"/><circle cx="25" cy="57" r="12" fill="#142a32" stroke="#d7edf0" stroke-width="3"/><circle cx="101" cy="57" r="12" fill="#142a32" stroke="#d7edf0" stroke-width="3"/><path d="M12 31h43" stroke="${C.gold}" stroke-width="4"/><text x="33" y="26" fill="#fff" font-size="12" font-weight="800">PARCEL</text></g>`;
const scan=(x,y,active)=>`<g transform="translate(${x} ${y})"><path d="M0 0h38v28H0zM8 28h22l-5 31H13Z" fill="#405c65" stroke="${active?C.gold:'#799096'}" stroke-width="3"/><rect x="7" y="7" width="24" height="11" fill="${active?'#8be6d6':'#607980'}"/>${active?'<path d="M38 14h52" stroke="#ff7878" stroke-width="3" opacity=".9"><animate attributeName="opacity" values=".15;1;.15" dur="1s" repeatCount="indefinite"/></path>':''}</g>`;

function packageScene(n,m){
  const steps=['LABEL','ACCEPTED','HUB SORT','LOCAL ROUTE','DELIVERED'];
  const subs=['A routing label exists; carrier possession is not yet confirmed','An acceptance scan records carrier receipt in this story','A hub scan and conveyor route the parcel by destination','The local station assigns the parcel to a delivery route','A delivery event closes this fictional parcel journey'];
  const short=['Label exists; carrier possession is not confirmed','Acceptance scan records carrier receipt','Hub scan routes the parcel by destination','Local station assigns a delivery route','Delivery event closes this fictional journey'];
  if(m){
    let s=common('PACKAGE JOURNEY',steps[n],short[n],true);
    s+=panel(20,88,360,108,n===0)+parcel(44,120,58)+txt(123,116,'ROUTING LABEL',15,C.ink,800)+txt(123,143,'Destination + service data',13,C.muted,600)+txt(123,169,n===0?'STATUS: LABEL CREATED':'Label travels with parcel',13,n===0?C.gold:C.muted,800);
    s+=panel(20,214,170,106,n===1||n===2)+txt(35,241,n===1?'CARRIER INTAKE':'SORTING HUB',14,C.ink,800)+scan(42,253,n===1||n===2)+parcel(108,264,42);
    s+=panel(210,214,170,106,n===3)+txt(225,241,'LOCAL STATION',14,C.ink,800)+van(225,263,.9);
    s+=panel(20,340,360,119,n===4)+`<path d="M38 405v-36l57-36 57 36v36h-34v-52H73v52Z" fill="#314f58" stroke="${n===4?C.gold:'#6f8a91'}" stroke-width="3"/><rect x="79" y="371" width="33" height="34" fill="#172f38"/>`+parcel(151,382,42)+txt(208,372,'FRONT DOOR',14,C.ink,800)+txt(208,396,n===4?'DELIVERY RECORDED':'AWAITING ROUTE',12,n===4?C.gold:C.muted,800)+txt(208,421,'A scan records an event,',11,C.muted,600)+txt(208,442,'not continuous location.',11,C.muted,600);
    if(n===2)s+=`<g transform="translate(45 303)">${parcel(0,0,32)}<animateTransform attributeName="transform" type="translate" values="45 303;112 303;45 303" dur="2.8s" repeatCount="indefinite"/></g>`;
    if(n===3)s+=`<g transform="translate(0 0)"><path d="M221 309h144" stroke="${C.gold}" stroke-width="4" stroke-dasharray="9 8"/><animate attributeName="opacity" values=".35;1;.35" dur="1.5s" repeatCount="indefinite"/></g>`;
    if(n===4)s+=`<g>${parcel(170,380,38)}<animateTransform attributeName="transform" type="translate" values="0 0;-53 0;-53 0" dur="2.4s" repeatCount="indefinite"/></g>`;
    return s+txt(22,500,'Illustrative route · no delivery-time promise',12,C.muted,500);
  }
  let s=common('FROM LABEL TO DOOR',steps[n],subs[n],false);
  const xs=[18,135,252,369,486],labs=['LABEL','ACCEPT','SORT','LOCAL','DOOR'];
  xs.forEach((x,i)=>s+=panel(x,92,96,158,i===n)+txt(x+48,116,labs[i],11,i===n?C.gold:C.ink,800,'middle'));
  s+=parcel(39,142,50)+scan(142,146,n===1)+`<path d="M264 210h72v-62h-72zM264 169h72" fill="#315762" stroke="#79a1aa" stroke-width="3"/><path d="M269 184h62" stroke="${C.gold}" stroke-width="5"/>`+parcel(276,156,37)+van(374,162,.72)+`<path d="M503 210v-47l31-22 31 22v47h-19v-29h-24v29Z" fill="#314f58" stroke="${n===4?C.gold:'#738d93'}" stroke-width="3"/>`+parcel(535,190,27);
  s+=flow('M112 228H486',n>0,C.cyan,5);
  if(n===2)s+=`<g>${parcel(263,195,28)}<animateTransform attributeName="transform" type="translate" values="0 0;58 0;0 0" dur="2.5s" repeatCount="indefinite"/></g>`;
  if(n===3)s+=`<g>${van(374,162,.72)}<animateTransform attributeName="transform" type="translate" values="0 0;80 0;0 0" dur="3.4s" repeatCount="indefinite"/></g>`;
  if(n===4)s+=`<path d="M548 182v-22" stroke="${C.gold}" stroke-width="4"><animate attributeName="stroke-width" values="3;8;3" dur="1.3s" repeatCount="indefinite"/></path>`;
  return s+txt(22,326,n===0?'Label created ≠ carrier accepted':'Each status is a recorded event, not continuous location',13,n===0?C.gold:C.muted,700);
}

const light=(x,y,color,on,label)=>`<g transform="translate(${x} ${y})"><rect x="-19" y="-48" width="38" height="96" rx="12" fill="#17262c" stroke="#789097" stroke-width="3"/><circle cy="-29" r="10" fill="${color==='red'&&on?'#ff6464':'#49383b'}"/><circle r="10" fill="${color==='yellow'&&on?'#ffd85b':'#514d37'}"/><circle cy="29" r="10" fill="${color==='green'&&on?'#68e38f':'#334b3c'}"/>${label?txt(0,70,label,11,on?C.gold:C.muted,800,'middle'):''}</g>`;
const car=(x,y,rot,color='#e9a46f')=>`<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-12" y="-24" width="24" height="48" rx="8" fill="${color}" stroke="#f5dfcf" stroke-width="2"/><rect x="-8" y="-13" width="16" height="21" rx="4" fill="#305765"/><path d="M-12 -13h-5m29 0h5m-29 25h-5m29 0h5" stroke="#101f25" stroke-width="5"/></g>`;
function trafficScene(n,m){
  const steps=['N–S GREEN','YELLOW','ALL RED','E–W GREEN','WALK'];
  const subs=['North–south vehicles may proceed; conflicting movement stays stopped','North–south yellow warns that its green is ending','A conceptual all-red interval lets the intersection clear','East–west vehicles may proceed; north–south stays stopped','All vehicles are stopped while the pedestrian interval is shown'];
  const short=['N–S vehicles proceed; conflicting traffic stops','N–S green is ending; conflicting traffic stays stopped','All vehicle directions stop during clearance','E–W vehicles proceed; north–south stops','Vehicles stop while the walk interval runs'];
  const nsColor=n===0?'green':n===1?'yellow':'red', ewColor=n===3?'green':'red', walk=n===4;
  if(m){
    let s=common('SIGNAL CONTROLLER',steps[n],short[n],true);
    s+=`<rect x="86" y="86" width="228" height="328" rx="5" fill="#354951"/><rect x="22" y="180" width="356" height="142" rx="5" fill="#354951"/><rect x="91" y="185" width="218" height="132" fill="#405960"/>`;
    s+=`<path d="M199 88v90m0 146v88M24 250h60m232 0h60" stroke="#d6c870" stroke-width="4" stroke-dasharray="16 14"/>`;
    [105,125,145,165,235,255,275,295].forEach(x=>s+=`<path d="M${x} 165v18M${x} 322v18" stroke="#fff" stroke-width="9"/>`);
    s+=light(55,132,nsColor,true,'N–S')+light(347,370,ewColor,true,'E–W');
    s+=car(167,136,0,'#e9a46f')+car(233,365,180,'#78b8d1')+car(55,216,90,'#b8d181')+car(345,286,-90,'#df8ea2');
    if(n===0)s+=`<g>${car(167,136,0,'#e9a46f')}<animateTransform attributeName="transform" type="translate" values="0 0;0 160;0 160" dur="3s" repeatCount="indefinite"/></g>`;
    if(n===3)s+=`<g>${car(55,216,90,'#b8d181')}<animateTransform attributeName="transform" type="translate" values="0 0;285 0;285 0" dur="3s" repeatCount="indefinite"/></g>`;
    s+=`<rect x="27" y="345" width="52" height="64" rx="8" fill="#17262c" stroke="${walk?C.gold:'#789097'}" stroke-width="3"/>${walk?`<circle cx="53" cy="362" r="8" fill="${C.green}"/><path d="M53 372v17m0-11l-10 8m10-8l10 8m-10 3l-8 14m8-14l9 14" stroke="${C.green}" stroke-width="4" stroke-linecap="round"/>`:`<path d="M41 375h24v18H41zM45 365h4v12m6-12v12m6-12v12" fill="${C.red}" stroke="${C.red}" stroke-width="3"/>`}`;
    if(walk)s+=`<g><circle cx="117" cy="349" r="7" fill="${C.gold}"/><path d="M117 356v20m0-12l-12 10m12-10l12 10m-12 2l-10 17m10-17l10 17" stroke="${C.gold}" stroke-width="4" stroke-linecap="round"/><animateTransform attributeName="transform" type="translate" values="0 0;160 0;160 0" dur="4s" repeatCount="indefinite"/></g>`;
    return s+txt(22,500,'Conceptual sequence · real timings and phases vary',12,C.muted,500);
  }
  let s=common('A CONTROLLED FOUR-WAY INTERSECTION',steps[n],subs[n],false);
  s+=`<rect x="205" y="78" width="190" height="250" fill="#354951"/><rect x="18" y="132" width="564" height="145" fill="#354951"/><rect x="211" y="138" width="178" height="133" fill="#405960"/>`;
  s+=`<path d="M300 80v52m0 146v49M20 205h184m192 0h184" stroke="#d6c870" stroke-width="4" stroke-dasharray="17 14"/>`;
  [221,245,269,307,331,355].forEach(x=>s+=`<path d="M${x} 114v20M${x} 276v20" stroke="#fff" stroke-width="10"/>`);
  s+=light(168,105,nsColor,true,'N–S')+light(432,305,ewColor,true,'E–W')+car(270,103,0)+car(329,303,180,'#78b8d1')+car(83,176,90,'#b8d181')+car(517,234,-90,'#df8ea2');
  if(n===0)s+=`<g>${car(270,103,0)}<animateTransform attributeName="transform" type="translate" values="0 0;0 175;0 175" dur="3s" repeatCount="indefinite"/></g>`;
  if(n===3)s+=`<g>${car(83,176,90,'#b8d181')}<animateTransform attributeName="transform" type="translate" values="0 0;430 0;430 0" dur="3.2s" repeatCount="indefinite"/></g>`;
  s+=`<rect x="44" y="292" width="48" height="37" rx="7" fill="#17262c" stroke="${walk?C.gold:'#789097'}" stroke-width="3"/>`+txt(68,317,walk?'WALK':'WAIT',11,walk?C.green:C.red,900,'middle');
  if(walk)s+=`<g><circle cx="225" cy="305" r="6" fill="${C.gold}"/><path d="M225 311v15m0-9l-9 7m9-7l9 7m-9 2l-7 12m7-12l7 12" stroke="${C.gold}" stroke-width="3"/><animateTransform attributeName="transform" type="translate" values="0 0;150 0;150 0" dur="4s" repeatCount="indefinite"/></g>`;
  return s+txt(22,345,n===4?'Button requests service; it does not instantly stop traffic':'Conflicting movement remains red',13,n===4?C.gold:C.muted,700);
}

const leaf=(x,y,scale=1,fill='#4e9f68')=>`<g transform="translate(${x} ${y}) scale(${scale})"><path d="M0 0C-55-55-110-13-94 29C-75 77-20 48 0 0Z" fill="${fill}" stroke="#b7e1b6" stroke-width="3"/><path d="M-91 28Q-42 16 0 0M-67 12l-7-24m28 15l-1-29m24 20l7-22" fill="none" stroke="#c5e6bd" stroke-width="2"/></g>`;
function plantScene(n,m){
  const steps=['RESOURCES READY','NO LIGHT','LOW WATER','LOW CO₂'];
  const subs=['Light, water and carbon dioxide support photosynthesis','Without light, this model stops photosynthesis; respiration continues','Limited water restricts photosynthesis and other plant functions','Limited carbon dioxide restricts carbon fixation'];
  const short=['Light, water and CO₂ support photosynthesis','No light: photosynthesis stops in this model','Low water restricts plant functions','Low CO₂ restricts carbon fixation'];
  const lightOn=n!==1, waterOn=n!==2, co2On=n!==3, healthy=n===0;
  if(m){
    let s=common('PLANT RESOURCES',steps[n],short[n],true);
    s+=`<rect x="20" y="340" width="360" height="126" rx="10" fill="#5c4a3b"/><path d="M200 349V171" stroke="#67a46c" stroke-width="16"/>${leaf(196,195,1.25,healthy?'#4e9f68':'#547b5f')}${leaf(210,250,-1.1,healthy?'#4e9f68':'#547b5f')}`;
    s+=`<path d="M200 345q-42 43-80 84m80-84q45 42 78 89m-78-58q-19 36-18 77m18-77q23 33 17 78" fill="none" stroke="${waterOn?'#bd9b6e':'#8c7359'}" stroke-width="9" stroke-linecap="round"/>`;
    s+=`<circle cx="59" cy="125" r="37" fill="${lightOn?C.gold:'#64757a'}"/>${Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return `<path d="M${59+48*Math.cos(a)} ${125+48*Math.sin(a)}l${17*Math.cos(a)} ${17*Math.sin(a)}" stroke="${lightOn?C.gold:'#64757a'}" stroke-width="6"/>`}).join('')}`;
    s+=flow('M83 143L145 193',lightOn,C.gold,5)+flow('M92 440Q145 404 185 360',waterOn,C.cyan,5)+flow('M371 163Q300 166 247 190',co2On,C.cyan,5);
    s+=txt(326,140,'CO₂',22,co2On?C.cyan:'#607980',900,'middle')+txt(70,468,'H₂O + minerals',13,waterOn?C.cyan:C.muted,700)+panel(241,268,137,63,true)+txt(309,293,healthy?'SUGARS BUILD':'OUTPUT LIMITED',13,healthy?C.green:C.gold,900,'middle')+txt(309,316,'→ tissues',12,C.muted,600,'middle');
    if(healthy)s+=`<g><circle cx="227" cy="214" r="6" fill="${C.green}"/><animateTransform attributeName="transform" type="translate" values="0 0;42 93;42 93" dur="2.2s" repeatCount="indefinite"/></g>`;
    return s+txt(22,505,'Most dry-mass carbon enters from air as CO₂',12,C.muted,500);
  }
  let s=common('SUNLIGHT → SUGARS → GROWTH',steps[n],subs[n],false);
  s+=`<path d="M0 276H600V350H0Z" fill="#5c4a3b"/><path d="M300 282V117" stroke="#67a46c" stroke-width="16"/>${leaf(294,141,1.15,healthy?'#4e9f68':'#547b5f')}${leaf(309,205,-1,healthy?'#4e9f68':'#547b5f')}<path d="M300 280q-50 26-86 59m86-59q45 28 80 62m-80-40q-18 20-20 46m20-46q20 20 19 47" fill="none" stroke="${waterOn?'#bd9b6e':'#8c7359'}" stroke-width="8"/>`;
  s+=`<circle cx="68" cy="115" r="33" fill="${lightOn?C.gold:'#64757a'}"/>${flow('M101 126L210 154',lightOn,C.gold,5)}${flow('M560 132L402 153',co2On,C.cyan,5)}${flow('M121 314Q210 287 272 270',waterOn,C.cyan,5)}`;
  s+=txt(496,112,'CO₂ FROM AIR',13,co2On?C.cyan:C.muted,800,'middle')+txt(110,335,'WATER + MINERALS',12,waterOn?C.cyan:C.muted,800,'middle')+panel(423,224,159,70,true)+txt(502,250,healthy?'SUGARS':'SUGAR OUTPUT',13,C.ink,800,'middle')+txt(502,276,healthy?'→ NEW TISSUE':'LIMITED',18,healthy?C.green:C.gold,900,'middle');
  if(healthy)s+=`<g><circle cx="341" cy="177" r="6" fill="${C.green}"/><animateTransform attributeName="transform" type="translate" values="0 0;120 83;120 83" dur="2.2s" repeatCount="indefinite"/></g>`;
  return s+txt(22,345,'Respiration releases usable energy day and night',13,C.muted,600);
}

const cloud=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-74 28C-94-10-58-34-31-20C-17-57 39-61 53-22C91-28 108 18 79 39H-57C-72 39-81 34-74 28Z" fill="#e8f2f3" stroke="#a7c7cd" stroke-width="3"/></g>`;
function cloudScene(n,m){
  const steps=['MOIST AIR','RISING + COOLING','CLOUD DROPLETS','PARTICLES GROW','RAIN FALLS'];
  const subs=['Water vapor is present but invisible; no cloud yet','Rising air expands and cools toward saturation','Visible tiny droplets form around particles','Collisions or ice processes build larger particles','Large particles fall; some may evaporate below cloud'];
  const short=['Invisible water vapor is present; no cloud yet','Rising air expands and cools','Visible droplets form around particles','Collisions or ice processes grow particles','Large particles fall; some may evaporate'];
  const drops=n>=2;
  if(m){
    let s=common('AIR PARCEL JOURNEY',steps[n],short[n],true);
    s+=`<rect x="0" y="376" width="400" height="144" fill="#225b70"/><path d="M0 376Q45 354 90 376T180 376T270 376T360 376T450 376" fill="none" stroke="#6bc4d5" stroke-width="7"/><path d="M0 348Q85 311 170 348V376H0Z" fill="#526e55"/>`;
    if(n<2)s+=`<path d="M84 347C74 292 102 240 139 197C174 156 179 123 164 91" fill="none" stroke="${C.cyan}" stroke-width="40" opacity=".16"/>`+flow('M84 347C74 292 102 240 139 197C174 156 179 123 164 91',true,C.cyan,7,2.3);
    if(drops)s+=cloud(217,163,1.28);
    if(n===2)s+=Array.from({length:15},(_,i)=>`<circle cx="${143+(i%5)*35}" cy="${132+Math.floor(i/5)*27}" r="${2+i%3}" fill="${C.cyan}" stroke="#edf8f7"><animate attributeName="opacity" values=".35;1;.35" dur="${1.1+i*.07}s" repeatCount="indefinite"/></circle>`).join('');
    if(n===3)s+=Array.from({length:10},(_,i)=>`<circle cx="${145+(i%5)*38}" cy="${136+Math.floor(i/5)*35}" r="${4+i%4}" fill="${C.cyan}"><animate attributeName="r" values="2;${4+i%4};${4+i%4}" dur="${1.8+i*.1}s" repeatCount="indefinite"/></circle>`).join('');
    if(n===4)s+=Array.from({length:9},(_,i)=>`<path d="M${146+(i%5)*39} ${194+Math.floor(i/5)*20}v${55+i%3*18}" stroke="${C.cyan}" stroke-width="${4+i%3}" stroke-linecap="round"><animate attributeName="stroke-dasharray" values="1 80;30 50;1 80" dur="${1+i*.08}s" repeatCount="indefinite"/></path>`).join('')+txt(200,319,'some evaporate',12,C.gold,700,'middle');
    s+=panel(232,273,146,70,n===1)+txt(305,299,n===0?'WARM + MOIST':n===1?'EXPANDS + COOLS':n===2?'SATURATED':n===3?'GROWING':'PRECIPITATING',13,n===1?C.gold:C.ink,900,'middle')+txt(305,324,'sizes exaggerated',11,C.muted,600,'middle');
    return s+txt(22,500,'Cloud = visible droplets or ice, not invisible vapor',12,C.muted,500);
  }
  let s=common('FROM INVISIBLE VAPOR TO RAIN',steps[n],subs[n],false);
  s+=`<path d="M0 276H600V350H0Z" fill="#225b70"/><path d="M0 276Q65 250 130 276T260 276T390 276T520 276T650 276" fill="none" stroke="#6bc4d5" stroke-width="7"/><path d="M0 247Q110 197 220 247V276H0Z" fill="#526e55"/>`;
  if(n<2)s+=flow('M97 263C80 210 122 172 176 144C223 120 244 93 228 70',true,C.cyan,8,2.3)+txt(83,198,'invisible vapor',12,C.muted,700);
  if(drops)s+=cloud(350,140,1.35);
  if(n===2)s+=Array.from({length:18},(_,i)=>`<circle cx="${248+(i%6)*38}" cy="${103+Math.floor(i/6)*29}" r="${2+i%3}" fill="${C.cyan}" stroke="#edf8f7"><animate attributeName="opacity" values=".3;1;.3" dur="${1.1+i*.06}s" repeatCount="indefinite"/></circle>`).join('');
  if(n===3)s+=Array.from({length:13},(_,i)=>`<circle cx="${250+(i%6)*39}" cy="${108+Math.floor(i/6)*33}" r="${4+i%4}" fill="${C.cyan}"><animate attributeName="r" values="2;${4+i%4};${4+i%4}" dur="${1.7+i*.08}s" repeatCount="indefinite"/></circle>`).join('');
  if(n===4)s+=Array.from({length:11},(_,i)=>`<path d="M${254+(i%6)*38} ${171+Math.floor(i/6)*18}v${55+i%3*16}" stroke="${C.cyan}" stroke-width="${4+i%3}" stroke-linecap="round"><animate attributeName="stroke-dasharray" values="1 80;28 52;1 80" dur="${1+i*.06}s" repeatCount="indefinite"/></path>`).join('');
  s+=panel(448,235,134,60,true)+txt(515,260,['VAPOR','COOLING','DROPLETS','GROWTH','FALLING'][n],13,C.gold,900,'middle')+txt(515,282,'conceptual parcel',11,C.muted,600,'middle');
  return s+txt(22,340,n===4?'Falling particles can partly or fully evaporate below cloud':'Droplet and rain sizes are exaggerated',13,C.muted,600);
}

const truck=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 16h52V0h28l20 20v30H0Z" fill="#d99b66" stroke="#ffe0c7" stroke-width="3"/><rect x="58" y="6" width="18" height="14" fill="#9ed3dc"/><circle cx="21" cy="51" r="9" fill="#142a32" stroke="#edf8f7" stroke-width="3"/><circle cx="78" cy="51" r="9" fill="#142a32" stroke="#edf8f7" stroke-width="3"/></g>`;
function bridgeScene(n,m){
  const steps=['BEAM','ARCH','SUSPENSION'];
  const subs=['Bending puts the upper beam region in compression and lower region in tension','The arch carries much of the load in compression and pushes outward at supports','Hangers and main cables carry tension; towers carry compression'];
  const short=['Beam bends: compression above, tension below','Arch compression pushes outward at supports','Cables carry tension; towers carry compression'];
  const W=m?400:600,H=m?520:350, deckY=m?260:183, left=m?54:72,right=m?346:528;
  let s=common(m?'BRIDGE LOAD PATH':`${steps[n]} BRIDGE LOAD PATH`,steps[n],m?short[n]:subs[n],m);
  s+=`<path d="M${left-30} ${m?440:292}H${right+30}V${H}H${left-30}Z" fill="#5c4a3b"/><path d="M${left} ${deckY}H${right}" stroke="#aabcc1" stroke-width="20"/><path d="M${left} ${deckY}H${right}" stroke="#314b54" stroke-width="12"/>${truck(m?151:250,deckY-(m?61:57),m?1:.9)}`;
  if(n===0){
    s+=`<path d="M${left} ${deckY-8}Q${W/2} ${deckY+10} ${right} ${deckY-8}" fill="none" stroke="${C.red}" stroke-width="5"/><path d="M${left} ${deckY+8}Q${W/2} ${deckY+26} ${right} ${deckY+8}" fill="none" stroke="${C.cyan}" stroke-width="5"/>`;
    s+=`<path d="M${left+25} ${deckY+10}v${m?145:95}h-40v24h80v-24h-40M${right-25} ${deckY+10}v${m?145:95}h-40v24h80v-24h-40" fill="none" stroke="#9aaeb4" stroke-width="12"/>`;
    s+=txt(W/2,m?345:238,'TOP: COMPRESSION',14,C.red,900,'middle')+txt(W/2,m?371:261,'BOTTOM: TENSION',14,C.cyan,900,'middle');
  }else if(n===1){
    s+=`<path d="M${left+10} ${m?410:280}Q${W/2} ${m?90:55} ${right-10} ${m?410:280}" fill="none" stroke="${C.red}" stroke-width="17"/>`;
    s+=flow(`M${W/2} ${deckY-60}V${deckY-5}Q${W/2-100} ${m?330:235} ${left+10} ${m?410:280}`,true,C.red,6,2)+flow(`M${W/2} ${deckY-60}V${deckY-5}Q${W/2+100} ${m?330:235} ${right-10} ${m?410:280}`,true,C.red,6,2);
    s+=`<path d="M${left+12} ${m?417:287}h-38m38 0l-28-22m${right-12} 22h38m-38 0l28-22" stroke="${C.gold}" stroke-width="5"/>`+txt(W/2,m?462:318,'OUTWARD THRUST → ABUTMENTS',13,C.gold,900,'middle');
  }else{
    const top=m?106:44, towerL=m?95:145,towerR=m?305:455;
    s+=`<path d="M${towerL} ${m?410:290}V${top}M${towerR} ${m?410:290}V${top}" stroke="${C.red}" stroke-width="18"/><path d="M${left-25} ${m?350:250}Q${towerL} ${top} ${W/2} ${deckY-32}Q${towerR} ${top} ${right+25} ${m?350:250}" fill="none" stroke="${C.cyan}" stroke-width="8"/>`;
    const hs=m?[130,165,200,235,270]:[185,230,275,325,370,415]; hs.forEach(x=>{const y=top+Math.pow((x-(x<W/2?towerL:towerR))/(W/2-towerL),2)*(deckY-top-32);s+=`<path d="M${x} ${y}V${deckY}" stroke="${C.cyan}" stroke-width="4"/>`;});
    s+=txt(W/2,m?330:235,'CABLES + HANGERS: TENSION',13,C.cyan,900,'middle')+txt(W/2,m?463:321,'TOWERS: COMPRESSION · CABLES END AT ANCHORAGES',m?12:13,C.red,900,'middle');
  }
  s+=`<path d="M${W/2} ${m?84:72}V${deckY-55}" stroke="${C.gold}" stroke-width="8" stroke-linecap="round"><animate attributeName="y2" values="${deckY-55};${deckY-43};${deckY-55}" dur="1.5s" repeatCount="indefinite"/></path><path d="M${W/2-11} ${deckY-60}l11 16 11-16" fill="none" stroke="${C.gold}" stroke-width="6"/>`;
  return s+txt(22,m?502:342,'Schematic load path only · not a capacity or safety calculation',12,C.muted,500);
}

export function logisticsNaturalScene(id,n,mobile=false){
  if(id===46)return packageScene(n,mobile);
  if(id===47)return trafficScene(n,mobile);
  if(id===48)return plantScene(n,mobile);
  if(id===49)return cloudScene(n,mobile);
  if(id===50)return bridgeScene(n,mobile);
  throw Error('Unsupported logistics/natural lesson');
}

// Asset revision: 2026-12-21 reviewed batch 046-050.
