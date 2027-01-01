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

// Tema claro u oscuro (la elección guardada se aplica en tema.js)
const root=document.documentElement;
const theme=make('button',{type:'button',className:'theme',innerHTML:'<svg class="night" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14A8.5 8.5 0 0 1 10 3.5 8.7 8.7 0 1 0 20.5 14Z"/></svg><svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.700 6.300l1.400-1.400"/></svg>'});
function paintTheme(){theme.title=root.dataset.tema?'Cambiar a tema claro':'Cambiar a tema oscuro';theme.setAttribute('aria-label',theme.title)}
theme.onclick=()=>{
  if(root.dataset.tema)delete root.dataset.tema;else root.dataset.tema='oscuro';
  try{localStorage.setItem('tema',root.dataset.tema||'claro')}catch{}
  paintTheme();
};
paintTheme();$('#less').before(theme);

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

// Ventanas de referencias e imágenes
function openDialog(className,title,...content){
  const dialog=make('dialog',{className,innerHTML:'<form method="dialog"><h2 id="ventana"></h2><button aria-label="Cerrar" autofocus>Cerrar ×</button></form>'});
  dialog.setAttribute('aria-labelledby','ventana');$('h2',dialog).textContent=title;dialog.append(...content);
  dialog.onclick=ev=>{
    if(ev.target!==dialog)return;
    const b=dialog.getBoundingClientRect();
    if(ev.clientX<b.left||ev.clientX>b.right||ev.clientY<b.top||ev.clientY>b.bottom)dialog.close();
  };
  dialog.onclose=()=>dialog.remove();
  document.body.append(dialog);dialog.showModal();return dialog;
}
for(const a of $$('.cite'))a.onclick=ev=>{
  ev.preventDefault();
  const ref=$(a.hash),link=make('a',{href:a.hash,textContent:'Ir a la bibliografía ↓'});
  const dialog=openDialog('source','Referencia '+a.hash.replace('#ref',''),make('p',{className:'context',textContent:ref.dataset.nota||''}),$('p',ref).cloneNode(true),link);
  link.onclick=()=>dialog.close();
};
for(const figure of $$('.images figure,.screenshot')){
  const images=$$('img',figure),caption=$('figcaption',figure).textContent,large=figure.matches('.screenshot');
  const button=make('button',{type:'button'});
  button.setAttribute('aria-label','Ampliar: '+caption);figure.prepend(button);button.append(...images);
  button.onclick=()=>{
    const img=images.find(i=>i.getClientRects().length); // la del tema activo
    openDialog(large?'viewer large':'viewer','Imagen ampliada',make('img',{src:img.src,alt:img.alt}),make('p',{textContent:caption}));
  };
}
