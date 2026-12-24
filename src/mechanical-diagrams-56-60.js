const C={bg:'#132a32',panel:'#203d47',panel2:'#294952',ink:'#edf8f7',muted:'#b5dce2',cyan:'#66cddd',blue:'#2184a0',water:'#75d8f0',amber:'#edab79',gold:'#ffd28b',green:'#9fd49c',red:'#ef8c8c',steel:'#9eb7bd',thread:'#8ee6f2',bobbin:'#f29a9a'};
const txt=(x,y,s,size=14,fill=C.ink,weight=500,anchor='start')=>`<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
const panel=(x,y,w,h,active=false)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${active?'#34545b':C.panel}" stroke="${active?C.gold:'#537681'}" stroke-width="${active?3:2}"/>`;
const badge=(label,x,y,w=118)=>`<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="#1a3139" stroke="#6a8a92"/><text x="${x+w/2}" y="${y+18}" text-anchor="middle" fill="${C.gold}" font-size="12" font-weight="800">${label}</text>`;
const common=(title,step,sub,m)=>`<rect width="${m?400:600}" height="${m?520:350}" rx="18" fill="${C.bg}"/>${txt(22,34,title,m?19:18,C.ink,800)}${badge(step,m?260:460,15,m?118:120)}${txt(22,m?62:59,sub,m?13:12,C.muted,600)}`;
const hArrow=(x1,x2,y,color=C.cyan,w=6)=>`<path d="M${x1} ${y}H${x2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><path d="M${x2} ${y}l-${x2>=x1?12:-12} -9v18Z" fill="${color}"/>`;
const vArrow=(x,y1,y2,color=C.cyan,w=6)=>`<path d="M${x} ${y1}V${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><path d="M${x} ${y2}l-9 ${y2>=y1?-12:12}h18Z" fill="${color}"/>`;
const rotor=(cx,cy,r,fill=C.panel2,stroke=C.cyan,spokes=6)=>`<g transform="translate(${cx} ${cy})"><circle r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="5"/><circle r="${Math.max(8,r*.2)}" fill="#142b33" stroke="${stroke}" stroke-width="3"/>${Array.from({length:spokes},(_,i)=>`<path d="M0 -${r*.22}Q${r*.55} -${r*.48} ${r*.76} 0" fill="none" stroke="${stroke}" stroke-width="${Math.max(3,r*.1)}" stroke-linecap="round" transform="rotate(${i*360/spokes})"/>`).join('')}</g>`;
const flywheel=(radius,fill,stroke)=>`<circle r="${radius}" fill="${fill}" stroke="${stroke}" stroke-width="5"/><circle r="${radius-9}" fill="none" stroke="${stroke}" stroke-width="2"/><circle r="16" fill="#142b33" stroke="${stroke}" stroke-width="4"/>${Array.from({length:6},(_,i)=>`<circle cy="-${radius*.56}" r="5" fill="${stroke}" transform="rotate(${i*60})"/>`).join('')}`;

function clutch(n,m){
 const states=['SEPARATED','SLIPPING','COUPLED','RELEASED'],cx=m?200:300,cy=m?255:180;
 const gap=n===1?8:n===2?0:m?36:42,inputDur='2.4s',outputDur=n===1?'4s':n===2?'2.4s':'5.5s';
 let s=common('FRICTION CLUTCH',states[n],m?['Engine side turns; output is disconnected','Friction contact accelerates the output and makes heat','Static friction locks both sides to one speed','Clamp force removed; output can coast independently'][n]:['Separated friction faces transmit no clutch torque','Relative slip transfers torque while dissipating some energy as heat','Sufficient static friction couples input and output at the same speed','Removing clamp force separates the sides; inertia does not vanish instantly'][n],m);
 const left=m?112:158,right=m?288:442,r=m?68:67,discX=cx+gap/2-5,flyX=cx-gap/2-24;
 s+=`<path d="M${m?28:45} ${cy}H${flyX+3}M${discX+16} ${cy}H${m?372:558}" stroke="${C.steel}" stroke-width="14"/>`;
 s+=`<g transform="translate(${left} ${cy})"><g>${flywheel(r,'#35525b',C.gold)}<path d="M0 -${r+9}V-${r-22}" stroke="${C.red}" stroke-width="7"/><animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="${inputDur}" repeatCount="indefinite" /></g></g>`;
 s+=`<g transform="translate(${right} ${cy})"><g>${flywheel(r,'#2a4650',n===2?C.gold:C.cyan)}<path d="M0 -${r+9}V-${r-22}" stroke="${C.green}" stroke-width="7"/>${n!==0?`<animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="${outputDur}" repeatCount="indefinite" />`:''}</g></g>`;
 s+=`<rect x="${flyX}" y="${cy-r+8}" width="24" height="${2*r-16}" rx="9" fill="#d69b68" stroke="${C.gold}" stroke-width="3"/><rect x="${discX}" y="${cy-r+15}" width="18" height="${2*r-30}" rx="8" fill="${n===1?C.red:C.amber}" stroke="${n===2?C.gold:C.ink}" stroke-width="3"/>`;
 if(n===1)s+=`<path d="M${cx-5} ${cy-r-28}q-14 18 0 34q14-18 0-34M${cx+18} ${cy+r-6}q-14 18 0 34q14-18 0-34" fill="${C.red}" opacity=".85"><animate attributeName="opacity" values=".35;1;.35" dur="1.1s" repeatCount="indefinite"/></path>`;
 if(n===1||n===2)s+=hArrow(m?175:248,m?225:350,cy-r-38,C.green,5);
 s+=txt(left,cy+r+30,'INPUT 1000 rpm',m?12:13,C.gold,900,'middle')+txt(right,cy+r+30,n===1?'OUTPUT 600 rpm':n===2?'OUTPUT 1000 rpm':n===3?'OUTPUT COASTS':'OUTPUT UNDRIVEN',m?12:13,n===0?C.muted:C.green,900,'middle');
 if(m){s+=panel(20,405,360,66,n===1)+txt(38,432,n===1?'RELATIVE SPEED → FRICTION HEAT':n===2?'NO RELATIVE SLIP → LOCKED SPEED':'AIR GAP → NO CLUTCH TORQUE',12,n===1?C.red:n===2?C.green:C.cyan,900)+txt(38,454,n===3?'Output speed decays through other losses, not instantly':'Speed snapshots are illustrative',11,C.muted,600);}
 else{s+=panel(65,287,470,38,n===1)+txt(300,312,n===1?'CONTACT + RELATIVE SLIP → TORQUE TRANSFER + HEAT':n===2?'CLAMPED FACES → STATIC FRICTION → SAME SPEED':'SEPARATED FACES → INDEPENDENT ROTATION',12,n===1?C.red:n===2?C.green:C.cyan,900,'middle');}
 return s+txt(22,m?500:340,'Speed snapshots only; torque capacity and thermal limits are not calculated',11,C.muted,500);
}

function pump(n,m){
 const states=['STOPPED','PRIMED','HIGH RESIST.','AIR INGESTED'],cx=m?205:300,cy=m?265:182,r=m?92:86;
 let s=common('CENTRIFUGAL PUMP',states[n],m?['No shaft input: no driven pressure rise','Liquid enters the eye and leaves through the volute','Outlet resistance reduces this fixed-speed flow','Air breaks the continuous liquid path'][n]:['A stopped impeller provides no driven pressure rise','A primed rotating impeller adds energy to liquid entering at its eye','Higher outlet resistance shifts a typical fixed-speed operating point toward less flow','Air at the inlet disrupts pumping in this non-self-priming example'][n],m);
 const inletY=cy,outX=m?315:420,outTop=m?116:104;
 s+=`<path d="M${m?18:35} ${inletY}H${cx-r+12}" stroke="#3e7c8b" stroke-width="34"/><path d="M${cx+r-5} ${cy-20}Q${outX} ${cy-70} ${outX} ${outTop}H${m?382:565}" fill="none" stroke="#3e7c8b" stroke-width="36" stroke-linejoin="round"/><path d="M${m?18:35} ${inletY}H${cx-r+12}" stroke="${n===3?'#d9eef1':C.water}" stroke-width="19"/><path d="M${cx+r-5} ${cy-20}Q${outX} ${cy-70} ${outX} ${outTop}H${m?382:565}" fill="none" stroke="${n===0||n===3?'#d9eef1':C.water}" stroke-width="19" stroke-linejoin="round"/>`;
 s+=`<path d="M${cx-95} ${cy+50}Q${cx-70} ${cy-105} ${cx+45} ${cy-92}Q${cx+132} ${cy-80} ${cx+105} ${cy+45}Q${cx+80} ${cy+120} ${cx-30} ${cy+103}Q${cx-105} ${cy+90} ${cx-95} ${cy+50}Z" fill="#244953" stroke="${C.steel}" stroke-width="5"/>`;
 s+=`<g transform="translate(${cx} ${cy})"><g>${rotor(0,0,r*.62,'#25424b',C.gold,7)}${n!==0?`<animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="2.1s" repeatCount="indefinite" />`:''}</g></g>`;
 if(n===1||n===2){s+=hArrow(m?36:55,cx-45,inletY,C.water,5)+vArrow(outX,cy-58,outTop+12,C.water,5);if(n===1)s+=`<circle cx="${m?62:75}" cy="${inletY}" r="7" fill="${C.ink}"><animate attributeName="cx" values="${m?45:55};${cx-52}" dur="1.5s" repeatCount="indefinite"/></circle>`;}
 if(n===2)s+=`<path d="M${m?342:485} ${outTop-14}l22 22M${m?364:507} ${outTop-14}l-22 22" stroke="${C.red}" stroke-width="8"/><path d="M${m?353:496} ${outTop-30}V${outTop+30}" stroke="${C.red}" stroke-width="5"><animateTransform attributeName="transform" type="rotate" values="0 ${m?353:496} ${outTop};18 ${m?353:496} ${outTop};0 ${m?353:496} ${outTop}" dur="1.8s" repeatCount="indefinite"/></path>`;
 if(n===3)s+=Array.from({length:6},(_,i)=>`<circle cx="${m?45+i*24:60+i*30}" cy="${inletY+(i%2?8:-9)}" r="${5+i%3}" fill="none" stroke="${C.ink}" stroke-width="3"><animate attributeName="cx" values="${m?35+i*18:45+i*22};${cx-45}" dur="${1.4+i*.12}s" repeatCount="indefinite"/></circle>`).join('');
 s+=txt(m?48:72,inletY-27,'INLET / EYE',12,C.muted,800)+txt(m?322:450,outTop+50,'OUTLET',12,C.muted,800);
 if(m){s+=panel(20,405,360,68,n===3)+txt(38,432,n===0?'IMPELLER STOPPED':n===1?'SHAFT → IMPELLER → LIQUID ENERGY':n===2?'MORE RESISTANCE → LESS FLOW':'AIR POCKETS → LOST PRIME',12,n===3?C.red:C.cyan,900)+txt(38,455,n===2?'Pressure can rise while flow falls':'The casing guides flow toward the outlet',11,C.muted,600);}
 else{s+=panel(52,286,496,38,n===3)+txt(300,311,n===0?'NO SHAFT ENERGY → NO DRIVEN PRESSURE RISE':n===1?'LIQUID ENTERS EYE → IMPELLER ADDS ENERGY → OUTLET':n===2?'OUTLET RESISTANCE ↑ → OPERATING FLOW ↓':'AIR AT INLET → CONTINUOUS LIQUID PATH LOST',12,n===3?C.red:C.cyan,900,'middle');}
 return s+txt(22,m?500:340,'Qualitative pump only; pressure, flow and cavitation are not calculated',11,C.muted,500);
}

function valve(n,m){
 const pressures=[[100,100],[120,100],[100,120],[130,100]][n],open=n===1||n===3,cx=m?205:305,cy=m?265:183;
 let s=common('SPRING CHECK VALVE',n===0?'ΔP = 0':n===2?'REVERSE −20':`OPEN +${pressures[0]-pressures[1]}`,m?['Equal pressure; spring keeps the poppet seated','Forward pressure exceeds the 10 kPa teaching threshold','Reverse pressure presses the poppet into its seat','Larger forward difference opens the same valve farther'][n]:['Equal upstream and downstream pressures leave the spring-loaded poppet closed','A 20 kPa forward difference exceeds the invented 10 kPa cracking threshold','A 20 kPa reverse difference pushes the poppet more firmly toward its seat','A 30 kPa forward difference opens the valve; actual flow still depends on resistance'][n],m);
 const bodyX=m?28:48,bodyW=m?344:504,seatX=m?180:260,poppetX=open?(m?235:345):(m?190:275),springEnd=m?350:520;
 s+=`<path d="M${bodyX} ${cy-62}H${seatX-12}L${seatX+10} ${cy-25}H${springEnd}M${bodyX} ${cy+62}H${seatX-12}L${seatX+10} ${cy+25}H${springEnd}" fill="none" stroke="${C.steel}" stroke-width="8" stroke-linejoin="round"/><path d="M${seatX} ${cy-42}V${cy+42}" stroke="${C.gold}" stroke-width="8"/>`;
 s+=`<path d="M${poppetX} ${cy-45}L${poppetX-22} ${cy}L${poppetX} ${cy+45}Z" fill="${open?C.green:C.amber}" stroke="${C.ink}" stroke-width="4"/>`;
 const springStart=poppetX+8,turns=6,span=springEnd-springStart-8,step=span/(turns*2);
 s+=`<path d="M${springStart} ${cy}${Array.from({length:turns*2},(_,i)=>`L${(springStart+(i+1)*step).toFixed(1)} ${cy+(i%2?-20:20)}`).join('')}L${springEnd} ${cy}" fill="none" stroke="${C.cyan}" stroke-width="5"/>`;
 if(open){s+=hArrow(bodyX+18,seatX-30,cy,C.water,6)+hArrow(poppetX+30,springEnd-20,cy,C.water,6)+`<circle cx="${bodyX+30}" cy="${cy}" r="7" fill="${C.ink}"><animate attributeName="cx" values="${bodyX+25};${seatX-28};${poppetX+35};${springEnd-25}" dur="${n===3?'1.3s':'1.8s'}" repeatCount="indefinite"/></circle>`;}else if(n===2)s+=hArrow(springEnd-10,poppetX+28,cy,C.red,7);else s+=hArrow(bodyX+22,seatX-28,cy,C.muted,4);
 s+=txt(m?55:72,cy-83,`UPSTREAM ${pressures[0]} kPa`,m?12:13,n===2?C.muted:C.water,900)+txt(m?235:365,cy-83,`DOWNSTREAM ${pressures[1]} kPa`,m?12:13,n===2?C.red:C.muted,900);
 if(m){s+=panel(20,405,360,66,!open)+txt(38,432,open?'FORWARD FORCE > SPRING → OPEN':n===2?'REVERSE FORCE + SPRING → SEALED':'SPRING HOLDS POPPET ON SEAT',12,open?C.green:n===2?C.red:C.gold,900)+txt(38,455,'Illustrative cracking threshold: 10 kPa',11,C.muted,600);}
 else{s+=panel(58,286,484,38,!open)+txt(300,311,open?'FORWARD ΔP EXCEEDS THRESHOLD → POPPET OPENS':n===2?'REVERSE ΔP → POPPET PRESSED INTO SEAT':'EQUAL PRESSURE + SPRING → POPPET STAYS SEATED',12,open?C.green:n===2?C.red:C.gold,900,'middle');}
 return s+txt(22,m?500:340,'Teaching threshold only; leakage, water hammer and flow coefficient omitted',11,C.muted,500);
}

function zipper(n,m){
 const states=['SEPARATE','CLOSING','JOINED','OPENING'],cx=m?200:300,top=m?105:82,bottom=m?392:270,sliderY=n===0?(m?340:230):n===1?(m?260:190):n===2?(m?120:105):(m?255:185);
 let s=common('ZIPPER SLIDER',states[n],m?['Two toothed tapes remain apart','Converging slider channels mesh teeth behind it','Alternating tooth features interlock across the centerline','The divider sends teeth into separate channels'][n]:['Two flexible tapes carry opposing rows of shaped teeth','A converging slider channel guides neighboring teeth into engagement','Interlocked tooth heads and recesses resist sideways separation','Reverse slider travel uses its divider to separate the rows'][n],m);
 const count=m?11:9,dy=(bottom-top)/(count-1);
 s+=`<path d="M${m?60:85} ${top-18}V${bottom+18}M${m?340:515} ${top-18}V${bottom+18}" stroke="#d7a66e" stroke-width="20" opacity=".75"/>`;
 for(let i=0;i<count;i++){
  const y=top+i*dy,joined=n===2||(n===1&&y>sliderY+20)||(n===3&&y<sliderY-20);
  const lx=joined?cx-15:(m?118:165),rx=joined?cx+15:(m?282:435),shift=i%2?6:-6;
  s+=`<path d="M${lx-26} ${y-9}h25l10 9l-10 9h-25Z" fill="${i%2?C.gold:C.amber}" stroke="#fff0d2" stroke-width="2"/><path d="M${rx+26} ${y-9}h-25l-10 9l10 9h25Z" fill="${i%2?C.amber:C.gold}" stroke="#fff0d2" stroke-width="2"/>`;
  if(joined)s+=`<path d="M${cx-15} ${y+shift*.15}H${cx+15}" stroke="${C.cyan}" stroke-width="3"/>`;
 }
 if(n!==2){s+=`<g transform="translate(${cx} ${sliderY})"><path d="M-60 -42H60L42 48H-42Z" fill="#46636b" stroke="${C.ink}" stroke-width="5"/><path d="M-29 -28L-8 26M29 -28L8 26" stroke="${C.gold}" stroke-width="7" stroke-linecap="round"/><circle cy="-57" r="15" fill="none" stroke="${C.steel}" stroke-width="7"/>${n===1?`<animateTransform attributeName="transform" type="translate" values="${cx} ${sliderY+28};${cx} ${sliderY-18};${cx} ${sliderY+28}" dur="2.2s" repeatCount="indefinite"/>`:n===3?`<animateTransform attributeName="transform" type="translate" values="${cx} ${sliderY-24};${cx} ${sliderY+26};${cx} ${sliderY-24}" dur="2.2s" repeatCount="indefinite"/>`:''}</g>`;}
 if(n===1)s+=vArrow(m?365:545,sliderY+55,sliderY-55,C.green,6);if(n===3)s+=vArrow(m?365:545,sliderY-55,sliderY+55,C.red,6);
 if(m){s+=panel(20,430,360,54)+txt(200,453,n===0?'TWO TAPES + TWO TOOTH ROWS':n===1?'CHANNELS CONVERGE → TEETH MESH':n===2?'INTERLOCK RESISTS SIDEWAYS PULL':'DIVIDER → TWO SEPARATE CHANNELS',12,n===3?C.red:C.cyan,900,'middle')+txt(200,474,'Slider guides the teeth; it does not bond them',11,C.muted,600,'middle');}
 else{s+=panel(55,292,490,34)+txt(300,314,n===0?'ROWS APART':n===1?'SLIDER TRAVEL → CHANNELS CONVERGE → TEETH ENGAGE':n===2?'ALTERNATING TEETH INTERLOCK ACROSS CENTER':'REVERSE TRAVEL → DIVIDER SEPARATES ROWS',12,n===3?C.red:C.cyan,900,'middle');}
 return s+txt(22,m?500:340,'Generic toothed zipper; coil and molded designs use different geometry',11,C.muted,500);
}

function lockstitch(n,m){
 const states=['NEEDLE DOWN','LOOP FORMS','HOOK SWEEPS','TAKE-UP'],cx=m?198:300,fabricY=m?280:185,needleTop=m?105:78,needleY=[fabricY+70,fabricY+40,fabricY+25,fabricY-35][n],bobX=m?230:375,bobY=m?380:255;
 let s=common('LOCKSTITCH CYCLE',states[n],m?['Needle carries the top thread through fabric','Rising needle leaves a loop beside its eye','Rotary hook carries that loop around the bobbin thread','Take-up tightens the interlock; feed dogs advance fabric'][n]:['The eye-point needle carries top thread through both fabric layers','As the needle begins rising, slack top thread forms a loop for the hook','The hook catches the top-thread loop and sweeps it around the lower-thread supply','The take-up lever removes slack while feed dogs move fabric for the next stitch'][n],m);
 s+=`<rect x="${m?32:45}" y="${fabricY-18}" width="${m?336:510}" height="18" rx="5" fill="#d5a06f"/><rect x="${m?32:45}" y="${fabricY}" width="${m?336:510}" height="18" rx="5" fill="#b97955"/>`;
 s+=`<path d="M${cx} ${needleTop}V${needleY}" stroke="${C.steel}" stroke-width="10"/><path d="M${cx-7} ${needleY}l7 22l7-22Z" fill="${C.ink}"/>`;
 const topPath=n===0?`M${m?90:130} ${needleTop}Q${cx-35} ${needleTop+10} ${cx} ${needleTop+25}V${needleY+8}`:n===1?`M${m?90:130} ${needleTop}Q${cx-35} ${needleTop+10} ${cx} ${needleTop+25}V${needleY+8}Q${cx+72} ${fabricY+85} ${cx+18} ${fabricY+45}`:n===2?`M${m?90:130} ${needleTop}Q${cx-35} ${needleTop+10} ${cx} ${needleTop+25}V${needleY+8}Q${bobX+95} ${bobY+70} ${bobX+70} ${bobY-20}Q${bobX} ${bobY-80} ${cx+18} ${fabricY+30}`:`M${m?90:130} ${needleTop}Q${cx-35} ${needleTop-25} ${cx} ${needleTop+25}V${fabricY+30}Q${bobX} ${bobY-35} ${bobX+22} ${bobY}`;
 s+=`<path d="${topPath}" fill="none" stroke="${C.thread}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
 s+=`<circle cx="${bobX}" cy="${bobY}" r="${m?54:48}" fill="#233f48" stroke="${C.steel}" stroke-width="6"/><circle cx="${bobX}" cy="${bobY}" r="${m?25:22}" fill="none" stroke="${C.bobbin}" stroke-width="8"/><path d="M${bobX} ${bobY}Q${bobX+55} ${fabricY+36} ${m?340:500} ${fabricY+22}" fill="none" stroke="${C.bobbin}" stroke-width="5"/>`;
 if(n===0)s+=`<animate attributeName="opacity" values="1;1" dur="1s"/>`+vArrow(cx,needleTop+15,needleY-15,C.gold,5);
 if(n===1)s+=`<path d="M${cx+14} ${fabricY+33}q55 35 8 68" fill="none" stroke="${C.thread}" stroke-width="5"><animate attributeName="d" values="M${cx+14} ${fabricY+33}q30 18 8 42;M${cx+14} ${fabricY+33}q66 42 8 78;M${cx+14} ${fabricY+33}q30 18 8 42" dur="1.8s" repeatCount="indefinite"/></path>`;
 if(n===2)s+=`<g transform="translate(${bobX} ${bobY})"><g><path d="M0 -${m?68:62}Q${m?62:56} -${m?35:31} ${m?65:58} 12" fill="none" stroke="${C.gold}" stroke-width="9" stroke-linecap="round"/><path d="M${m?61:54} 4l14 10l-16 7Z" fill="${C.gold}"/><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="2.4s" repeatCount="indefinite" /></g></g>`;
 if(n===3){s+=`<path d="M${m?86:130} ${needleTop+12}L${m?62:95} ${needleTop-28}L${m?42:65} ${needleTop+8}" fill="none" stroke="${C.gold}" stroke-width="8" stroke-linejoin="round"><animateTransform attributeName="transform" type="translate" values="0 10;0 -8;0 10" dur="1.8s" repeatCount="indefinite"/></path>`;s+=hArrow(m?62:90,m?128:170,fabricY+36,C.green,5);}
 s+=txt(m?40:58,fabricY-30,'FABRIC',12,C.muted,800)+txt(m?92:160,bobY+13,'BOBBIN THREAD',12,C.bobbin,900,'middle');
 if(m){s+=panel(20,455,360,38)+txt(200,480,n===0?'TOP THREAD PASSES THROUGH FABRIC':n===1?'RISING NEEDLE → CATCHABLE LOOP':n===2?'HOOK SWEEPS LOOP AROUND BOBBIN':'TAKE-UP TIGHTENS + FEED ADVANCES',12,C.cyan,900,'middle');}
 else{s+=panel(56,294,488,32)+txt(300,315,n===0?'NEEDLE + TOP THREAD → THROUGH FABRIC':n===1?'NEEDLE RISES → TOP-THREAD LOOP FORMS':n===2?'ROTARY HOOK → LOOP AROUND LOWER THREAD':'TAKE-UP REMOVES SLACK → FEED DOGS ADVANCE',12,C.cyan,900,'middle');}
 return s+txt(22,m?510:340,'Representative two-thread lockstitch; hook timing and thread paths vary',11,C.muted,500);
}

export function mechanicalScene2(id,n,mobile=false){
 if(id===56)return clutch(n,mobile);
 if(id===57)return pump(n,mobile);
 if(id===58)return valve(n,mobile);
 if(id===59)return zipper(n,mobile);
 if(id===60)return lockstitch(n,mobile);
 throw Error('Unsupported mechanical lesson');
}
