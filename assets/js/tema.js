// Se carga en <head> para aplicar el tema antes de pintar la página.
// El claro es el predeterminado; el oscuro solo se usa si el lector lo elige.
try{if(localStorage.getItem('tema')==='oscuro')document.documentElement.dataset.tema='oscuro'}catch{}
