'use strict';
const $=id=>document.getElementById(id);
const glyphs={
 approve:'M3 10h4v11H3ZM7 11q5-4 5-9 4 0 3 6h4q3 0 2 4l-2 7q-.5 2-3 2H7Z',
 gallery:'M3 5h18v15H3zM3 17l6-6 4 4 3-3 5 5M16 8a1 1 0 1 0 .1 0',
 globe:'M12 2a10 10 0 1 1-.01 0M2 12h20M12 2q-9 10 0 20 9-10 0-20Z',
 up:'M12 21V4m-7 8 7-9 7 9M8 17l4-4 4 4',
 Todos:'M12 2l5 5-5 5-5-5ZM7 12l5 5-5 5-5-5Zm10 0 5 5-5 5-5-5Z',
 Paisajes:'M1 20 9 6l5 9 3-5 6 10ZM6 12l3 1 2-3M17 3a2 2 0 1 0 .1 0',
 Arquitectura:'M3 21h18M5 21V9l7-7 7 7v12m-10 0v-7q0-3 3-5 3 2 3 5v7M3 5v7m18-7v7',
 Personajes:'M2 22q1-5 7-6l3 4 3-4q6 1 7 6M6 13V8q1-5 6-6 5 1 6 6v5l-4 2V9l4-2M6 7l4 2v6Z',
 heart:'M12 21C10 19 2 14 2 8.5A5.5 5.5 0 0 1 12 5a5.5 5.5 0 0 1 10 3.5C22 14 14 19 12 21Z',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
 star:'M12 1l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5Z',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
 next:'M9 5l7 7-7 7',prev:'M15 5l-7 7 7 7',close:'M5 5l14 14M5 19 19 5',
 sound:'M3 9h4l5-5v16l-5-5H3ZM16 9q3 3 0 6m3-9q6 6 0 12',
 mute:'M3 9h4l5-5v16l-5-5H3ZM16 10l5 5m-5 0 5-5',
 link:'M10 13q2 2 5-1l5-5a3.5 3.5 0 0 0-5-5l-4 4M14 11q-2-2-5 1l-5 5a3.5 3.5 0 0 0 5 5l4-4',
 instagram:'M8 3h8q5 0 5 5v8q0 5-5 5H8q-5 0-5-5V8q0-5 5-5ZM16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm1-5h.2',
 tiktok:'M14 3h3q0 4 5 5v3q-3 0-5-2v7a6 6 0 1 1-7-6v3a3 3 0 1 0 4 3Z'
};
function icon(key,solid=false){
 return '<svg width="21" height="21" viewBox="0 0 24 24" fill="'+(solid?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+glyphs[key]+'"/></svg>'
}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
for(const [id,key] of Object.entries({'close-modal':'close',next:'next',previous:'prev'}))$(id).innerHTML=icon(key);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const games=[...new Set(artworks.map(a=>a.game))];
const stories=artworks.filter(a=>a.story);
const routeGame=g=>'#mundo/'+encodeURIComponent(g);
const routeStory=a=>'#historia/'+encodeURIComponent(a.id);
const origin=a=>a.game==='Universo UMBRA'?'Ilustración con IA':'Fotografía virtual';
for(const [key,base] of Object.entries({instagram:'https://www.instagram.com/',tiktok:'https://www.tiktok.com/@'})){
 const user=redes[key]?.replace(/^@/,'');
 if(user)$('social').insertAdjacentHTML('beforeend','<a target="_blank" rel="noopener noreferrer" aria-label="'+key+' de UMBRA" href="'+base+encodeURIComponent(user)+'">'+icon(key)+'<span><small>'+(key==='instagram'?'Instagram':'TikTok')+'</small>@'+esc(user)+'</span>'+icon('next')+'</a>');
}
function get(k,f){try{return JSON.parse(localStorage.getItem('umbra-'+k))??f}catch{return f}}
function put(k,v){try{localStorage.setItem('umbra-'+k,JSON.stringify(v))}catch{}}
const favorites=new Set(get('favorites',[]).filter(id=>artworks.some(a=>a.id===id)));
const seen=new Set(get('read',[]));
let sound=get('sound',false),audio,bus,notice;
function toast(s){
 const t=$('toast');t.textContent=s;t.classList.add('visible');
 clearTimeout(notice);notice=setTimeout(()=>t.classList.remove('visible'),2100)
}
function audioLabel(){
 const b=$('audio');b.innerHTML=icon(sound?'sound':'mute');b.title=sound?'Silenciar sonido':'Activar sonido';
 b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',sound)
}

const notes={
 on:[392,587,784],off:[587,392],open:[294,440,659],close:[330,220],
 save:[523,659,988],remove:[659,494],next:[440,554],previous:[554,440],
 story:[330,494,587],world:[330,494],read:[494,740],copy:[880,659],
 surprise:[294,392,587,880],correct:[523,784,1047],reveal:[392,330],
 download:[494,370,247],up:[440,660,880],nav:[294,440],explore:[294,440],
 Todos:[294,440],Paisajes:[392,587],Arquitectura:[330,494],Personajes:[440,659],
 social:[587,740],reset:[262],order:[494],home:[196,392],favorites:[523,784]
};
function chime(key){
 if(!sound)return;
 try{
  audio??=new (window.AudioContext||window.webkitAudioContext)();
  if(audio.state==='suspended')audio.resume();
  const t=audio.currentTime;
  if(bus)bus.gain.setTargetAtTime(0,t,.012);
  bus=audio.createGain();bus.connect(audio.destination);
  notes[key].forEach((hz,i)=>{
   const o=audio.createOscillator(),g=audio.createGain(),start=t+i*.067;
   o.frequency.value=hz;g.gain.setValueAtTime(0,start);g.gain.linearRampToValueAtTime(.018,start+.024);
   g.gain.exponentialRampToValueAtTime(.0001,start+(key==='off'?.18:.44));
   o.connect(g).connect(bus);o.start(start);o.stop(start+.46)
  })
 }catch{sound=false;audioLabel();toast('Sonido no disponible en este navegador')}
}
audioLabel();
$('audio').onclick=()=>{
 if(sound){chime('off');sound=false}else{sound=true;chime('on')}
 put('sound',sound);audioLabel();toast(sound?'Sonido activado':'Sonido desactivado')
};
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');if(!b)return;
 const key=b.dataset.filter||({another:'story',explore:'explore',share:'copy',done:'read',up:'up',download:'download',clear:'reset','empty-action':'reset','nav-favorites':'favorites',exit:'close'})[b.id];
 if(key)chime(key);
 else if(b.closest('#social'))chime('social');
 else if(b.matches('a[href^="#historia"]'))chime('story');
 else if(b.matches('a[href^="#mundo"]'))chime('world');
 else if(b.matches('.brand'))chime('home');
 else if(b.matches('.nav-link'))chime('nav');
},true);
$('up').onclick=()=>{
 document.querySelector('.nav .brand').focus({preventScroll:true});
 window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
};
const views=new Map(get('views',[]));
const count=a=>views.get(a.id)||0;
$('order').onchange=()=>{chime('order');render()};
for(const b of document.querySelectorAll('.filter')){
 const topic=b.dataset.filter;
 const file=artworks.find(a=>a.category===topic)?.file||'basilica.webp';
 const img=new Image();img.alt='';img.src=file;
 b.innerHTML=icon(topic)+'<span>'+topic+'</span>';b.prepend(img)
}
let mode='',game='',query='',category='Todos',visible=[],items=[],index=0;
const dialog=$('lightbox'),special=$('special');
function favLabel(b,a,compact){
 const active=favorites.has(a.id);
 b.innerHTML=icon('heart',active)+(compact?'':active?'En favoritos':'Guardar favorito');
 b.classList.toggle('saved',active);b.setAttribute('aria-pressed',active);
 b.title=(active?'Quitar de favoritos':'Añadir a favoritos');b.setAttribute('aria-label',b.title+' · '+a.name)
}
function toggle(a){
 chime(favorites.has(a.id)?'remove':'save');
 if(favorites.has(a.id))favorites.delete(a.id);else favorites.add(a.id);
 put('favorites',[...favorites]);$('fav-count').textContent=favorites.size;
 if(!dialog.open)render();
 for(const b of document.querySelectorAll('.art-favorite'))if(b.dataset.id===a.id)favLabel(b,a,true);
 if(dialog.open)favLabel($('modal-favorite'),a,false)
}
function card(a){
 const el=document.createElement('article');el.className='artwork';
 el.innerHTML='<button class="art-image" aria-label="Ver '+esc(a.name)+'"><img loading="lazy" alt="'+esc(a.alt)+'" src="'+esc(a.file)+'"><span class="view-label">'+icon('expand')+'</span></button><div class="art-meta"><h3><button>'+esc(a.name)+'</button></h3></div>';
 if(category==='Todos'){
  const b=document.createElement('button');b.className='art-favorite';b.dataset.id=a.id;
  favLabel(b,a,true);b.onclick=()=>toggle(a);el.append(b)
 }
 el.querySelectorAll('.art-image,h3 button').forEach(btn=>btn.onclick=()=>openImage(a,visible));return el
}
function render(){
 visible=artworks.filter(a=>(mode!=='favoritos'||favorites.has(a.id))&&(!game||game===a.game)&&(category==='Todos'||a.category===category)&&norm([a.name,a.game,a.category,a.description].join(' ')).includes(norm(query.trim())));
 const order=$('order').value;
 if(order!=='original')visible.sort((a,b)=>(order==='personal'&&Number(favorites.has(b.id))-Number(favorites.has(a.id)))||count(b)-count(a));
 $('hint').textContent=order==='original'?'Orden original del archivo':order==='views'?'Según tus vistas en este navegador':favorites.size||views.size?'Tus favoritas primero, luego las que más ves':'Selección inicial · Se adapta a tus favoritos y vistas';
 $('gallery').replaceChildren(...visible.map(card));
 $('result-count').textContent=visible.length+(visible.length===1?' obra':' obras');
 $('clear').hidden=category==='Todos'&&!query;
 document.querySelectorAll('.filter').forEach(b=>{const active=b.dataset.filter===category;b.classList.toggle('active',active);b.setAttribute('aria-pressed',active)});
 $('empty').hidden=!!visible.length;
 const none=mode==='favoritos'&&!favorites.size;
 $('empty-title').textContent=none?'Todavía no tienes favoritos':'No se encontraron obras';
 $('empty-desc').textContent=none?'Pulsa el corazón de una imagen para guardarla aquí.':'Prueba con otro tema o término de búsqueda.';
 $('empty-action').textContent=none?'Explorar colección':'Limpiar filtros';
}
function reset(){category='Todos';query='';$('search').value='';render()}
function show(){
 const a=items[index];syncLikes(a);
 views.set(a.id,count(a)+1);put('views',[...views]);$('modal-image').src=a.file;$('modal-image').alt=a.alt;
 $('modal-title').textContent=a.name;$('modal-category').textContent=a.game+' · '+origin(a);
 $('modal-category').hidden=category!=='Todos';$('modal-position').textContent=(index+1)+' de '+items.length;
 $('download').href=a.file;$('download').download='UMBRA-'+a.id+'.'+a.file.split('.').pop();
 $('previous').hidden=$('next').hidden=items.length<2;favLabel($('modal-favorite'),a,false);dialog.scrollTop=0
}
function openImage(a,all){chime("open");items=all;index=items.indexOf(a);show();dialog.showModal();document.body.style.overflow='hidden'}
function step(n){if(items.length>1){chime(n>0?"next":"previous");index=(index+items.length+n)%items.length;show()}}
$('previous').onclick=()=>step(-1);$('next').onclick=()=>step(1);
$('close-modal').onclick=()=>{chime('close');dialog.close()};$('modal-favorite').onclick=()=>toggle(items[index]);
dialog.onclose=()=>{
 ++likesRequest;
 document.body.style.overflow='';
 if(!$('coleccion').hidden){
  const focused=document.activeElement.closest('.artwork');
  const id=focused?.querySelector('img')?.getAttribute('src');
  render();
  if(id)Array.from($('gallery').querySelectorAll('img')).find(i=>i.getAttribute('src')===id)?.parentElement.focus({preventScroll:true})
 }
};
dialog.oncancel=()=>chime('close');
dialog.onclick=e=>{if(e.target===dialog)$('close-modal').click()};
dialog.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}};
let touchX; $('modal-image').ontouchstart=e=>touchX=e.touches[0].clientX;
$('modal-image').ontouchend=e=>{const dx=e.changedTouches[0].clientX-touchX;if(Math.abs(dx)>55)step(dx<0?1:-1)};
$('featured').onclick=()=>openImage(artworks.find(a=>a.id==='basilica'),artworks);
const phrases=[
 'Volví por el camino más largo. Era el único en el que todavía caminábamos juntos.',
 'Encendí la lámpara al anochecer. Por costumbre, la dejé en tu ventana.',
 'La casa ya no está. Aun así, al pasar por allí, bajo la voz.',
 'De aquel invierno solo recuerdo el calor de tus manos.',
 'Tardé años en olvidar tu voz. Bastó una campana para devolvérmela.'
];
let verse=0;
function writeVerse(){$('verse').textContent='«'+phrases[verse]+'»'}
writeVerse();
$('another').onclick=()=>{verse=(verse+1)%phrases.length;writeVerse()};
const riddle=$('riddle');
let deck=[],target;
function shuffle(list){
 const copy=list.slice();
 for(let i=copy.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]
 }
 return copy
}
function challenge(){
 if(!deck.length){
  deck=shuffle(artworks);
  if(deck.length>1&&deck.at(-1)===target)deck.unshift(deck.pop())
 }
 target=deck.pop();chime('surprise');
 const clue=$('clue');
 clue.style.visibility='hidden';
 clue.onload=()=>{clue.style.visibility='visible'};
 clue.src=target.file;$('clue').alt='Detalle de una obra de UMBRA';
 riddle.classList.remove('solved');
 $('question').textContent='¿Qué obra se esconde aquí?';
 $('solution').hidden=true;$('options').hidden=false;
 const others=shuffle(artworks.filter(a=>a!==target)).slice(0,2);
 $('options').replaceChildren(...shuffle([target,...others]).map(a=>{
  const b=document.createElement('button');b.className='secondary';b.textContent=a.name;
  b.onclick=()=>{
   const win=a===target;chime(win?'correct':'reveal');
   $('question').textContent=win?'¡La reconociste!':'El detalle pertenece a…';
   $('answer').textContent=target.name+' · '+target.game;
   riddle.classList.add('solved');$('clue').alt=target.alt;
   $('options').hidden=true;$('solution').hidden=false;$('replay').focus({preventScroll:true})
  };return b
 }));
 if(!riddle.open)riddle.showModal();else $('exit').focus();
 riddle.scrollTop=0
}
$('surprise').onclick=$('replay').onclick=challenge;
$('exit').onclick=()=>riddle.close();
riddle.oncancel=()=>chime('close');
riddle.onclick=e=>{if(e.target===riddle)$('exit').click()};
$('full').onclick=()=>{riddle.close();openImage(target,[target])};

$('explore').onclick=()=>location.hash='coleccion';
$('clear').onclick=reset;$('empty-action').onclick=()=>{if(mode==='favoritos'&&!favorites.size)location.hash='coleccion';else reset()};
$('search').oninput=e=>{query=e.target.value;render()};
document.querySelectorAll('.filter').forEach(b=>b.onclick=()=>{category=b.dataset.filter;render()});
function worlds(){
 special.innerHTML='<p class="section-kicker">ARCHIVO DE MUNDOS</p><h2>Mundos</h2><div class="worlds">'+games.map(g=>{
 const group=artworks.filter(a=>a.game===g);
 return '<a class="world" href="'+routeGame(g)+'"><img src="'+esc(group[0].file)+'" alt=""><span><small>'+origin(group[0])+'</small><h3>'+esc(g)+'</h3>'+group.length+(group.length===1?' obra':' obras')+'</span>'+icon('next')+'</a>'
 }).join('')+'</div>'
}
function library(){
 special.innerHTML='<p class="section-kicker">RELATOS ORIGINALES · UMBRA</p><h2>Historias del archivo</h2><p class="progress">'+stories.filter(a=>seen.has(a.id)).length+' de '+stories.length+' leídas en este navegador</p>'+games.map(g=>{
 const group=stories.filter(a=>a.game===g);
 return group.length?'<h3 class="group"><a href="'+routeGame(g)+'">'+esc(g)+icon('next')+'</a></h3>'+group.map(a=>'<a class="tale" href="'+routeStory(a)+'"><img alt="" src="'+esc(a.file)+'"><div><h3>'+esc(a.name)+'</h3><p>'+esc(a.description)+'</p><small>'+(seen.has(a.id)?'Leída':'Leer historia')+'</small></div>'+icon('next')+'</a>').join(''):''
 }).join('')
}
function reader(a){
 const next=stories[(stories.indexOf(a)+1)%stories.length];
 special.innerHTML='<div class="reader"><a class="reading" href="#historias">'+icon('prev')+' Todas las historias</a><button class="panorama" aria-label="Ampliar imagen"><img src="'+esc(a.file)+'" alt="'+esc(a.alt)+'">'+icon('expand')+'</button><div class="prose frame"><a class="section-kicker" href="'+routeGame(a.game)+'">'+esc(a.game)+'</a><h2>'+esc(a.name)+'</h2><div class="byline">Relato original de UMBRA · '+origin(a)+'</div>'+a.story.split(/\n+/).map(p=>'<p>'+esc(p)+'</p>').join('')+'<div class="tail"><button class="text-button" id="share">'+icon('link')+' Copiar enlace</button><button class="secondary" id="done"></button></div><a class="more" href="'+routeStory(next)+'"><small>SIGUIENTE HISTORIA</small><h3>'+esc(next.name)+' '+icon('next')+'</h3></a></div></div>';
 special.querySelector('.panorama').onclick=()=>openImage(a,[a]);
 const label=()=>{$('done').textContent=seen.has(a.id)?'Marcar como pendiente':'Marcar como leída'};label();
 $('done').onclick=()=>{if(seen.has(a.id))seen.delete(a.id);else seen.add(a.id);put('read',[...seen]);label()};
 $('share').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);toast('Enlace copiado')}catch{prompt('Copia el enlace de la historia',location.href)}}
}
function route(first=false){
 if(dialog.open)dialog.close();if(riddle.open)riddle.close();category='Todos';
 let [page,key]=location.hash.slice(1).split('/');try{key=decodeURIComponent(key||'')}catch{key=''}
 mode=page||'inicio';game=mode==='mundo'&&games.includes(key)?key:'';
 const a=stories.find(a=>a.id===key);
 const standalone=mode==='mundos'||mode==='historias'||(mode==='historia'&&a);
 $('letter').hidden=$('inicio').hidden=mode!=='inicio';special.hidden=!standalone;
 $('coleccion').hidden=!!standalone||mode==='inicio';
 $('fav-count').textContent=favorites.size;
 document.querySelectorAll('nav a').forEach(b=>b.classList.toggle('selected',b.hash==='#'+(game?'mundos':mode==='historia'?'historias':mode)));
 if(mode==='mundos')worlds();else if(mode==='historias')library();else if(mode==='historia'&&a)reader(a);
 else{
 $('section-title').textContent=game||(mode==='favoritos'?'Tus favoritos':'La colección');
 $('kicker').innerHTML=game?'<a href="#mundos">‹ TODOS LOS MUNDOS</a>':'EXPLORA EL ARCHIVO';
 reset()
 }
 document.title='UMBRA · '+(standalone?special.querySelector('h2').textContent:game||'Archivo de mundos');
 if(!first)window.scrollTo({top:0,behavior:'instant'})
}
window.onhashchange=()=>route();
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.hash===location.hash){e.preventDefault();route()}});
// Los favoritos son privados. Solo se habilitan reacciones con un servicio configurado.
const likesConfig={url:'https://ijtfftzdpmijpxfygdtz.supabase.co',key:'sb_publishable_krSz-gD34mbClH3GtZ4rOw_CXmPj0nx'};
let likesRequest=0;
async function syncLikes(a,change=false){
 const b=$('applaud'),seq=++likesRequest;
 if(!change)b.hidden=true;
 b.disabled=true;
 if(!likesConfig.url||!likesConfig.key||!crypto.randomUUID)return;
 try{
  const storageKey='umbra-vote-'+a.id;
  let token=localStorage.getItem(storageKey);
  if(!token){token=crypto.randomUUID();localStorage.setItem(storageKey,token)}
  const response=await fetch(likesConfig.url+'/rest/v1/rpc/umbra_reaccion',{
   method:'POST',headers:{apikey:likesConfig.key,'Content-Type':'application/json'},
   body:JSON.stringify({obra:a.id,clave:token,estado:change?b.getAttribute('aria-pressed')!=='true':null}),
   signal:AbortSignal.timeout(7000)
  });
  if(!response.ok)throw Error();
  const data=await response.json();
  if(seq!==likesRequest)return;
  b.setAttribute('aria-pressed',String(data.mio));
  b.innerHTML=icon('approve',data.mio)+' Me gusta · '+Number(data.total);
  b.title=data.mio?'Retirar mi reacción pública':'Dar un me gusta público';
  b.setAttribute('aria-label',b.title+' · '+data.total);
  b.disabled=false;
  b.hidden=false;
  b.onclick=()=>{chime(data.mio?'remove':'save');syncLikes(a,true)};
 }catch{if(seq===likesRequest){b.hidden=true;toast('Reacciones no disponibles. Vuelve a abrir la foto para reintentar.')}}
}

window.addEventListener('focus',()=>{
 if(dialog.open&&!$('applaud').disabled)syncLikes(items[index])
});
route(true)
