const notice=document.querySelector('.notice');
let delay,zoom=0;
function inform(message,silent=false){
  notice.classList.toggle("silent",silent);
  clearTimeout(delay); notice.textContent=message;
  delay=setTimeout(()=>notice.textContent='',3500)
}
function progress(){
  const len=document.documentElement.scrollHeight-innerHeight;
  document.getElementById('progress').style.width=Math.min(100,Math.max(0,100*scrollY/Math.max(1,len)))+'%';
}
function size(change){
  zoom=Math.max(-1,Math.min(3,zoom+change));
  document.documentElement.style.setProperty('--scale',String(1+zoom/10));
  document.getElementById('less').disabled=zoom<=-1;
  document.getElementById('more').disabled=zoom>=3;progress()
}
document.getElementById('less').onclick=()=>size(-1);
document.getElementById('more').onclick=()=>size(1);
for(const b of document.querySelectorAll('.copy')){
  b.onclick=async()=>{
    const code=document.getElementById(b.dataset.for);
    const content=code.textContent;
    try{await navigator.clipboard.writeText(content)}
    catch(e){
      const sel=window.getSelection();
      sel.removeAllRanges();const r=document.createRange();r.selectNodeContents(code);sel.addRange(r);
      let ok=false;try{ok=document.execCommand('copy')}catch(ignore){}
      if(!ok){inform('Texto seleccionado. Usa la opción Copiar de tu dispositivo.');return}
      sel.removeAllRanges()
    }
    const lab=b.querySelector('span');clearTimeout(b.timer);b.classList.add('done');lab.textContent='Copiado';
    inform('Prompt copiado. Pégalo en tu chat.',true);
    b.timer=setTimeout(()=>{lab.textContent='Copiar prompt';b.classList.remove('done')},2000)
  }
}
document.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',progress));
window.addEventListener('scroll',progress,{passive:true});window.addEventListener('resize',progress);progress();

const dialog=document.getElementById('source'),go=document.getElementById('goto')
for(const a of document.querySelectorAll('.cite'))a.onclick=ev=>{
 if(!dialog.showModal)return;
 ev.preventDefault()
 const id=a.hash.slice(1),i=Number(id.slice(3));
 document.getElementById('label').textContent='Referencia '+i;
 document.getElementById('context').textContent=document.getElementById(id).dataset.nota||'';
 document.getElementById('record').replaceChildren(document.querySelector('#'+id+' p').cloneNode(true))
 go.href=a.hash;dialog.showModal()
};
if(dialog){
go.onclick=()=>dialog.close();
dialog.addEventListener('click',ev=>{if(ev.target===dialog){
 const b=dialog.getBoundingClientRect();if(ev.clientX<b.left||ev.clientX>b.right||ev.clientY<b.top||ev.clientY>b.bottom)dialog.close()
}})
}
