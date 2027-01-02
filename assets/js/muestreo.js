// Simulador de muestreo: extracciones al azar con reposición.
// Uso: <figure class="sampler" data-start="Sabores de" data-slips="Bolivia:10,mi:5"> con un .sampler-body vacío.
for(const box of $$('.sampler')){
  const start=box.dataset.start,words=box.dataset.slips.split(',').map(s=>s.split(':'));
  const slips=words.flatMap(([,n],kind)=>Array(Number(n)).fill(kind)),counts=words.map(()=>0);
  let total=0,last;

  const tray=make('div',{className:'slips'});tray.setAttribute('aria-hidden','true');
  tray.append(...slips.map(kind=>make('span',{className:'slip k'+kind,textContent:words[kind][0]})));
  const draw=make('button',{type:'button',textContent:'Extraer papelito'}),reset=make('button',{type:'button',textContent:'Reiniciar'});
  const actions=make('div',{className:'sampler-actions'});actions.append(draw,reset);
  const result=make('output'),shown=make('div',{className:'sampler-result',innerHTML:'<span>Continuación seleccionada</span>'});
  shown.append(result);
  const left=make('div');left.append(tray,actions,shown);

  const stats=make('div',{className:'sampler-stats',innerHTML:'<p><strong>Extracciones</strong><b>0</b></p>'});
  stats.setAttribute('role','group');stats.setAttribute('aria-label','Recuento de extracciones');
  const rows=words.map(([word])=>{
    const row=make('p',{innerHTML:'<span></span><b>0</b><i aria-hidden="true"><i></i></i>'});
    $('span',row).textContent=word;stats.append(row);return row;
  });
  $('.sampler-body',box).append(left,stats);

  function paint(kind){
    if(kind===undefined)result.textContent=start+'…';
    else result.replaceChildren(start+' ',make('strong',{textContent:words[kind][0]}),'…');
    $('b',stats).textContent=total;reset.disabled=!total;
    rows.forEach((row,i)=>{$('b',row).textContent=counts[i];$('i i',row).style.width=(total?100*counts[i]/total:0)+'%'});
  }
  draw.onclick=()=>{
    const id=Math.floor(Math.random()*slips.length);
    last?.classList.remove('picked');last=tray.children[id];last.classList.add('picked');
    total++;counts[slips[id]]++;paint(slips[id]);
  };
  reset.onclick=()=>{last?.classList.remove('picked');last=undefined;total=0;counts.fill(0);paint();draw.focus()};
  paint();
}
