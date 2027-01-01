// Comportamiento común a todas las páginas del libro.
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const make=(tag,props={})=>Object.assign(document.createElement(tag),props);

// Avisos accesibles
const notice=document.body.appendChild(make('div',{className:'notice'}));
notice.setAttribute('role','status');
let noticeTimer;
function inform(text){clearTimeout(noticeTimer);notice.textContent=text;noticeTimer=setTimeout(()=>notice.textContent='',3500)}

// Progreso de lectura
const bar=$('#progress');
function progress(){
  const len=document.documentElement.scrollHeight-innerHeight;
  bar.style.width=Math.min(100,Math.max(0,100*scrollY/Math.max(1,len)))+'%';
}
addEventListener('scroll',progress,{passive:true});addEventListener('resize',progress);
$$('details').forEach(d=>d.addEventListener('toggle',progress));

// Tamaño del texto, recordado entre capítulos
const store={get(){try{return Number(localStorage.getItem('texto'))||0}catch{return 0}},set(v){try{localStorage.setItem('texto',v)}catch{}}};
let zoom=0;
function size(value){
  zoom=Math.max(-1,Math.min(3,value));
  document.documentElement.style.setProperty('--scale',1+zoom/10);
  $('#less').disabled=zoom<=-1;$('#more').disabled=zoom>=3;
  store.set(zoom);progress();
}
$('#less').onclick=()=>size(zoom-1);$('#more').onclick=()=>size(zoom+1);size(store.get());

// Botón de copiar en cada prompt
const icon='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h1"/></svg>';
for(const box of $$('.prompt')){
  const code=$('code',box),title=$('figcaption',box);
  const button=make('button',{type:'button',className:'copy',innerHTML:icon+'<span>Copiar</span>'});
  button.setAttribute('aria-label','Copiar: '+title.textContent.trim());
  const label=$('span',button);let timer;
  button.onclick=async()=>{
    try{await navigator.clipboard.writeText(code.textContent)}
    catch{
      const sel=getSelection(),range=document.createRange();
      range.selectNodeContents(code);sel.removeAllRanges();sel.addRange(range);
      let ok=false;try{ok=document.execCommand('copy')}catch{}
      if(!ok){inform('Texto seleccionado. Usa la opción Copiar de tu dispositivo.');return}
      sel.removeAllRanges();
    }
    clearTimeout(timer);button.classList.add('done');label.textContent='Copiado';
    inform('Texto copiado. Pégalo en tu chat.');
    timer=setTimeout(()=>{label.textContent='Copiar';button.classList.remove('done')},2000);
  };
  title.append(button);
}

// Ficha de cada referencia
if($('.cite')&&window.HTMLDialogElement){
  const dialog=document.body.appendChild(make('dialog',{innerHTML:'<form method="dialog"><h2 id="ficha"></h2><button aria-label="Cerrar ficha" autofocus>Cerrar ×</button></form><p class="context"></p><div class="record"></div><a class="goto">Ir a la bibliografía ↓</a>'}));
  dialog.setAttribute('aria-labelledby','ficha');
  for(const a of $$('.cite'))a.onclick=ev=>{
    ev.preventDefault();
    const ref=$(a.hash);
    $('h2',dialog).textContent='Referencia '+a.hash.replace('#ref','');
    $('.context',dialog).textContent=ref.dataset.nota||'';
    $('.record',dialog).replaceChildren($('p',ref).cloneNode(true));
    $('.goto',dialog).href=a.hash;dialog.showModal();
  };
  $('.goto',dialog).onclick=()=>dialog.close();
  dialog.onclick=ev=>{
    if(ev.target!==dialog)return;
    const b=dialog.getBoundingClientRect();
    if(ev.clientX<b.left||ev.clientX>b.right||ev.clientY<b.top||ev.clientY>b.bottom)dialog.close();
  };
}
