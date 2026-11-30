import {newLessons} from './new-data.js';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function newDiagram(id,n,caption){
  const lesson=newLessons[id];
  if(!lesson||!Number.isInteger(n)||n<0||n>3)throw Error('Invalid diagram state');
  const labels=lesson.options.map(s=>s.replace(/^(How |The )/,'').slice(0,30));
  const colors=['#126e8b','#d18720','#56a9a1','#b45b13'];
  const nodes=labels.map((label,i)=>{
    const x=35+i*140,active=i===n;
    return `<g><rect x="${x}" y="${active?105:125}" width="120" height="${active?105:80}" rx="15" fill="${active?'#f6c887':'#e4f1f3'}" stroke="${active?'#b45b13':'#173b48'}" stroke-width="${active?4:2}"/><circle cx="${x+60}" cy="${active?130:147}" r="10" fill="${colors[i]}"/><text x="${x+60}" y="${active?170:185}" font-size="14" text-anchor="middle" fill="#173b48">${esc(label.slice(0,15))}</text><text x="${x+60}" y="${active?190:204}" font-size="13" text-anchor="middle" fill="#173b48">${esc(label.slice(15))}</text></g>`;
  }).join('');
  const arrows=[0,1,2].map(i=>`<path d="M${155+i*140} 165h17m-8-7 8 7-8 7" fill="none" stroke="#126e8b" stroke-width="3"/>`).join('');
  return `<svg viewBox="0 0 600 370" role="img" aria-label="${esc(caption)}"><title>${esc(caption)}</title><text x="35" y="55" font-size="20" fill="#173b48">${esc(lesson.options[n])}</text>${arrows}${nodes}<text x="35" y="295" font-size="15" fill="#173b48">Stage ${n+1} of 4 · highlighted cause or change</text><text x="35" y="330" font-size="13" fill="#173b48">Conceptual sequence; see text explanation for conditions and limits.</text></svg>`;
}
