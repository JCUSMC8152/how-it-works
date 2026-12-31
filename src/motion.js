import {extendedFlows} from './extended-diagrams.js';
// Explicit schematic paths communicate the moving entity in each lesson.
// Coordinates share each lesson's 600 × 350 diagram coordinate system.
export const flows={
1:['M280 90V190','Piston travel'],2:['M160 90L420 142L420 168L160 220Z','Chain movement'],3:['M190 145H360V180H430','Fluid pressure transmission (not fluid consumption)'],4:['M140 150H270V245H380H440V175V125V40H380H240H140V125V150','Refrigerant circulation'],5:['M140 150H270V245H380H440V175V125V40H380H240H140V125V150','Refrigerant circulation'],6:['M300 80A80 80 0 1 1 299 80','Drum rotation'],7:['M272 55V230','Rope travel'],8:['M130 230H440','Matching key insertion'],9:['M100 90V140','Effort displacement'],10:['M35 165H560','Air and exhaust gas'],11:['M125 150L170 100H340V140H370V170H445','Energy transfer through grid'],12:['M165 60V25H430V60','External electron path during discharge'],13:['M270 160H330V190H470','Electrical energy'],14:['M300 20A100 100 0 1 1 299 20','Rotor rotation'],15:['M300 75A95 95 0 1 1 299 75','Coil rotation'],16:['M300 75A95 95 0 1 1 299 75','Coil rotation'],17:['M65 130V70H500V270H65V190','Conventional current in closed circuit'],18:['M75 110V70H505V110','Outgoing current'],19:['M70 120V70H500V260H70V185','Conventional current'],20:['M130 155H165V230H360V155H445','Electrical energy on AC charging path'],21:['M145 140H235','Program data loaded into memory'],22:['M75 150L185 80L365 150H525','Packet through upper route'],23:['M120 165H265','Radio information'],24:['M185 135H240','Loading sequence information'],25:['M100 65L300 185','Satellite timing signal'],26:['M155 75L300 155','Touch location changes'],27:['M25 155H150H260','Incoming light'],28:['M175 40H425V285H175Z','Decoder scans a teaching symbol'],29:['M300 90V165','Encoding operation'],30:['M300 180L115 230','Toy token selection'],31:['M240 315H140V120H240V210H120V25H300H475V120H360V210H480V315H300Z','Blood through lung and body circuits'],32:['M300 30V100L210 150','Air through airway'],33:['M25 155H160H230L280 125L310 160L350 140','Vibration transfer to cochlea'],34:['M25 75L210 115L500 165','Light ray'],35:['M295 55V110Q390 145 290 190Q190 220 310 225T300 250T310 280','Food through digestive tract'],36:['M240 200L335 160','Tendon pull direction, schematic'],37:['M145 90V195Q145 240 240 240H315V100Q315 65 370 65T425 100V285','Filtrate through tubule'],38:['M175 60H270H420','Temperature signal to controller'],39:['M115 175Q190 20 290 145L350 185Q440 300 505 180','Sensory and motor signal'],40:['M75 50L110 90L215 160H300','Antigen recognition and response sequence'],41:['M95 240V40H235V65V115H335H470H525V250H270','Water through representative treatment'],42:['M135 80H365H460V175H305','Wastewater treatment flow'],43:['M490 125V215L420 245H150','Stock replenishment'],44:['M160 110V285','Gross-to-net calculation sequence'],45:['M125 92H540','Authorization information to issuer'],46:['M130 125H435V230L300 260L90 280','Parcel transport'],47:['M300 320V45','Vehicle movement in north–south phase'],48:['M530 85L420 100L300 150','Carbon dioxide enters leaves'],49:['M70 260L150 100','Rising moist air'],50:['M300 35V180H115V265','Load transfer to supports']};
const rotor=(x,y,r,blades=4)=>`<g transform="translate(${x} ${y})"><circle r="${r+7}" fill="#f8fcfb" stroke="#487681" stroke-width="2"/><g fill="#70b5c4" stroke="#246276" stroke-width="1.5">${Array.from({length:blades},(_,i)=>`<path d="M0 -5 Q${r*.6} -${r*.95} ${r} -3 Q${r*.7} 7 3 5Z" transform="rotate(${i*360/blades})"/>`).join('')}<animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="2.4s" repeatCount="indefinite" additive="sum"/></g><circle r="5" fill="#173b48"/></g>`;
// The upgraded lessons use moving parts or media inside their own complete scenes.
function illustratedMotion(id,n,route,label){
  const flow=(color='#378ca4',width=5)=>`<path d="${route}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-dasharray="12 18" opacity=".9"><animate attributeName="stroke-dashoffset" from="30" to="0" dur="1.5s" repeatCount="indefinite"/></path>`;
  let art='';
  if(id<=50)art=''; // Each featured scene owns its component motion.
  else if(id===4||id===5)art=''; // The complete refrigeration scene animates its own fan and loop.
  else if(id===6)art=`<g transform="translate(300 160)"><g fill="#e7ad6c" opacity=".85"><path d="M-40 -20Q0 -65 42 -15Q14 -29 -10 -6Z"/><path d="M-25 30Q10 4 47 28Q4 14 -25 30Z"/><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="3s" repeatCount="indefinite" additive="sum"/></g></g>`;
  else if(id===7)art=rotor(300,40,17,6);
  else if(id===8)art=`<path d="M125 230H440" fill="none" stroke="#b45b13" stroke-width="5" stroke-dasharray="20 18"><animate attributeName="stroke-dashoffset" from="38" to="0" dur="2s" repeatCount="indefinite"/></path>`;
  else if(id===9)art=`<path d="M82 86V140" stroke="#b45b13" stroke-width="6" stroke-linecap="round"><animate attributeName="stroke-dasharray" values="8 46;46 8;8 46" dur="2.4s" repeatCount="indefinite"/></path>`;
  else if(id===10)art=`${rotor(410,165,20,10)}${flow('#e28c46',5)}`;
  else if(id===14)art=rotor(300,120,31,3);
  else if(id===15||id===16)art=`<g transform="translate(300 170)"><rect x="-32" y="-13" width="64" height="26" rx="5" fill="none" stroke="#a65c25" stroke-width="4"/><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="3s" repeatCount="indefinite" additive="sum"/></g>`;
  else art=flow([11,12,13,17,18,19,20].includes(id)?'#d18a42':'#378ca4',4);
  return `<g class="mechanism-motion" aria-hidden="true">${art}</g>`;
}

// Asset revision: 2026-12-21 reviewed batch 046-050.
export function decorate(svg,id,n,stage,playing,reduced){if(id>=101)return; // Expansion snapshots use explicit state geometry, without decorative motion.
if(id>=61&&id<=100){
 if(reduced){
  svg.querySelectorAll('animate,animateTransform,animateMotion').forEach(animation=>animation.remove());
  svg.pauseAnimations();
 }else if(playing){
  svg.unpauseAnimations();
 }else{
  svg.pauseAnimations();
  svg.setCurrentTime(1.5);
 }
 return;
}
const [d,label]=flows[id]||extendedFlows[id];
if(id>=51){
// Inactive physical snapshots must not imply energy, fluid or signal flow.
const off={62:[2],63:[0],64:[0,2,3],65:[0,3],68:[],69:[0,2],70:[0],73:[0,2],74:[1],77:[0,2],78:[],81:[0,3],82:[],83:[0],84:[1,3],85:[0,3],87:[0,2],89:[0,2],90:[2],93:[0],94:[],99:[1,2,3],100:[0]};
if(off[id]?.includes(n))return;
}
const active=[...svg.querySelectorAll('text')].filter(t=>stage.toLowerCase().split(/[^a-z]+/).filter(w=>w.length>3).some(w=>t.textContent.toLowerCase().includes(w)));
active.forEach(t=>{t.setAttribute('fill',id<=60?'#ffd28b':'#8f4209');t.setAttribute('font-weight','800')});
// Some states explicitly have no flow or have a different direction/path.
if((id===4&&n===0)||(id===5&&n===2)||([12,15,16,17,19].includes(id)&&n===0)||(id===13&&n===0)||(id===14&&(n===0||n===3))||(id===19&&n>1)||(id===26&&n===3)||(id===8&&n===0))return;
let route=d;
if(id===30)route=`M300 180L${115+n*190} 230`;
if(id===50&&n===1)route='M300 35V162Q200 190 115 265';
if(id===50&&n===2)route='M300 35V180V165Q220 140 150 60V265';
if(id===1&&[1,3].includes(n))route='M280 190V90';
if(id===12&&n===2)route='M430 60V25H165V60';
if(id===20&&n===1)route='M130 155H165V90H360V155H445';
if(id===32&&n===2)route='M210 150L300 100V30';
if(id===1){if(playing&&!reduced)svg.unpauseAnimations();else{svg.pauseAnimations();svg.setCurrentTime(.85)}return}
if(id<=50){svg.insertAdjacentHTML('beforeend',illustratedMotion(id,n,route,label));if(reduced){svg.pauseAnimations();svg.setCurrentTime(1.5);svg.querySelectorAll('animate,animateTransform,animateMotion').forEach(animation=>animation.remove())}else if(!playing){svg.pauseAnimations();svg.setCurrentTime(1.5)}else svg.unpauseAnimations();return}
if(id<=60){if(reduced){svg.pauseAnimations();svg.setCurrentTime(1.5);svg.querySelectorAll('animate,animateTransform,animateMotion').forEach(animation=>animation.remove())}else if(!playing){svg.pauseAnimations();svg.setCurrentTime(1.5)}else svg.unpauseAnimations();return}
const ns='http://www.w3.org/2000/svg',g=document.createElementNS(ns,'g'),dot=document.createElementNS(ns,'circle'),title=document.createElementNS(ns,'title');g.setAttribute('aria-label',label);title.textContent=label;g.append(title);dot.setAttribute('r','7');dot.setAttribute('fill','#b45b13');dot.setAttribute('stroke','#fff');dot.setAttribute('stroke-width','2');const motion=document.createElementNS(ns,'animateMotion');motion.setAttribute('path',route);motion.setAttribute('dur','3.5s');motion.setAttribute('repeatCount','indefinite');dot.append(motion);g.append(dot);svg.append(g);if(!playing||reduced){svg.pauseAnimations();svg.setCurrentTime(1.5)}else svg.unpauseAnimations();}

