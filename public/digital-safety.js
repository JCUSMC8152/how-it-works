/* Original CGH scenario lab. No telemetry, storage, network, or external account actions. */
const lessons=[...document.querySelectorAll('[data-safety-lesson]')],selector=document.querySelector('#safety-topic'),controls=document.querySelector('#safety-controls'),tabs=document.querySelector('#safety-topics');
function reveal(i){
 if(!Number.isInteger(i)||i<0||i>=lessons.length)return;
 selector.value=String(i);lessons.forEach((l,n)=>l.hidden=n!==i);
 document.querySelector('#safety-prev').disabled=i===0;document.querySelector('#safety-next').disabled=i===lessons.length-1;
 document.querySelector('#safety-counter').textContent=(i+1)+' of '+lessons.length;
}
if(lessons.length&&selector&&controls){
 controls.hidden=false;tabs.hidden=true;reveal(0);
 selector.addEventListener('change',()=>reveal(Number(selector.value)));
 document.querySelector('#safety-prev').addEventListener('click',()=>reveal(Number(selector.value)-1));
 document.querySelector('#safety-next').addEventListener('click',()=>reveal(Number(selector.value)+1));
 for(const lesson of lessons){
  const choices=[...lesson.querySelectorAll('[data-choice]')],diagram=lesson.querySelector('.safety-diagram'),out=lesson.querySelector('.safety-result'),nodes=[...diagram.querySelectorAll('.safety-node strong')];
  for(const choice of choices)choice.addEventListener('click',()=>{
   const safe=choice.dataset.correct==='true';choices.forEach(b=>b.setAttribute('aria-pressed',b===choice?'true':'false'));
   const labels=JSON.parse(choice.dataset.nodes);nodes.forEach((node,i)=>node.textContent=labels[i]);
   diagram.dataset.result=safe?'safer':'risk';out.textContent=(safe?'Safer choice: ':'Risk remains: ')+choice.dataset.note;
  });
  lesson.querySelector('[data-reset]').addEventListener('click',()=>{
   const labels=JSON.parse(diagram.dataset.initial);nodes.forEach((node,i)=>node.textContent=labels[i]);diagram.dataset.result='initial';
   choices.forEach(b=>b.setAttribute('aria-pressed','false'));out.textContent='Choose an action to see how the scenario changes.';
  });
 }
}
