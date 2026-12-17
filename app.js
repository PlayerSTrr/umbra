
'use strict';
const $=id=>document.getElementById(id);
const glyphs={
down:'M12 2v13m-5-5 5 5 5-5M4 15v5h16v-5M12 18v4',
 pause:'M9 5v14M15 5v14',play:'M6 4v16l13-8Z',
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
const likesConfig={url:'https://ijtfftzdpmijpxfygdtz.supabase.co',key:'sb_publishable_krSz-gD34mbClH3GtZ4rOw_CXmPj0nx'};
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
// Frecuencia, intervalo, resonancia del aire y duración de cada escena.
const timbres={
 'lotf-42':[147,1.5,440,2.6], 'lotf-2':[196,1.25,830,2.4],
 'lotf-7':[110,2.01,380,2.1], 'lotf-53':[165,1.498,960,2.6],
 'lotf-47':[131,1.2,535,2.3], 'lotf-9':[123,1.5,640,1.8],
 'lotf-32':[220,2.007,1200,1.9], 'lotf-12':[98,2.5,240,2.2],
 'lotf-18':[185,1.33,715,2.3], 'lotf-49':[110,1.2,315,2.7],
 'lotf-28':[175,1.5,490,2], 'lotf-34':[196,2.012,1050,1.6],
 'lotf-20':[165,1.25,510,1.7], 'lotf-24':[247,1.5,1360,1.9],
 estatua:[147,2.5,700,2.7],basilica:[131,1.5,415,2.8],
 monasterio:[175,2.02,690,2.8],santuario:[220,1.25,960,2.6],
 caballero:[123,2.002,470,2],catedral:[98,1.5,360,3]
};
const voice=a=>timbres[a.id]||[147,1.5,500,2];
function chime(key,a){
 if(!sound||(dialog.open&&silentPreview))return;
 try{
  audio??=new (window.AudioContext||window.webkitAudioContext)();
  if(audio.state==='suspended')audio.resume();
  const t=audio.currentTime;
  if(bus)bus.gain.setTargetAtTime(0,t,.035);
  bus=audio.createGain();bus.connect(audio.destination);
  const tune=notes[key]||notes.nav;
  const [f,ratio,color,duration]=a?voice(a):[tune[0]*.53,tune.length>1?tune[1]/tune[0]:2,620,key==='off'?.35:.79];
  const attack=a?.185:.036;
  for(const [pitch,weight,delay] of [[1,1,0],[ratio,.41,attack*.7],[2.003,.12,attack*.3]]){
   const oscillator=audio.createOscillator(),vol=audio.createGain(),start=t+delay;
   oscillator.frequency.value=f*pitch;
   vol.gain.setValueAtTime(0,start);
   vol.gain.linearRampToValueAtTime(weight*(a?.008:.012),start+attack);
   vol.gain.exponentialRampToValueAtTime(.00001,start+duration);
   oscillator.connect(vol).connect(bus);oscillator.start(start);oscillator.stop(start+duration+.02)
  }
  if(a){
   const grain=audio.createBufferSource(),filter=audio.createBiquadFilter(),level=audio.createGain();
   grain.buffer=audio.createBuffer(1,Math.ceil(audio.sampleRate*duration),audio.sampleRate);
   let data=grain.buffer.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
   filter.type='bandpass';filter.frequency.value=color;filter.Q.value=2;
   level.gain.setValueAtTime(0,t);level.gain.linearRampToValueAtTime(.013,t+.23);
   level.gain.exponentialRampToValueAtTime(.00001,t+duration);
   grain.connect(filter).connect(level).connect(bus);grain.start()
  }
 }catch{sound=false;audioLabel();toast('Sonido no disponible en este navegador')}




















}
audioLabel();
$('audio').onclick=()=>{
 if(sound){chime('off');sound=false}else{sound=true;chime('on')}
 $('ambient').innerHTML=icon(sound?'sound':'mute');$('ambient').setAttribute('aria-pressed',sound);ambience(); put('sound',sound);audioLabel();toast(sound?'Sonido activado':'Sonido desactivado')
};
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');if(!b)return;
 if(dialog.open&&silentPreview)return; const key=b.dataset.tone||({another:'next',backVerse:'previous',pauseVerse:'read',explore:'explore',share:'copy',done:'read',up:'up',download:'download',clear:'reset','empty-action':'reset','nav-favorites':'favorites',exit:'close'})[b.id];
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
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const stats={},busy=new Set(),tokens={},found=new Set(get('fragments',[]));
let featured=artworks.find(a=>a.id==='basilica'),generation=0,loading=false;
function token(id){
 if(tokens[id])return tokens[id];
 const key='umbra-vote-'+id;
 try{tokens[id]=localStorage.getItem(key)}catch{}
 if(!tokens[id]){
  tokens[id]=crypto.randomUUID?crypto.randomUUID():'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,c=>(+c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16));
  try{localStorage.setItem(key,tokens[id])}catch{}
 }
 return tokens[id]
}
async function rpc(method,body){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),9500);
 try{
  const r=await fetch(likesConfig.url+'/rest/v1/rpc/umbra_'+method,{method:'POST',headers:{apikey:likesConfig.key,'Content-Type':'application/json'},body:JSON.stringify(body),signal:controller.signal});
  if(!r.ok)throw Error();
  return await r.json()
 }finally{clearTimeout(timer)}
}
const score=a=>stats[a.id]?.total||0;
const views=a=>stats[a.id]?.vistas||0;
const rank=(a,b)=>score(b)-score(a)||views(b)-views(a);
const byViews=(a,b)=>views(b)-views(a)||score(b)-score(a);
function feature(){
 const top=artworks.slice().sort(rank)[0];
 featured=score(top)?top:artworks.find(a=>a.id==='basilica');
 const b=$('featured');
 b.querySelector('span').textContent=score(top)?'OBRA DESTACADA · ♥ '+score(top):'SELECCIÓN EDITORIAL';
 b.querySelector('strong').textContent=featured.name;b.setAttribute('aria-label','Ver '+featured.name);
 $('inicio').style.setProperty('--cover','url("'+encodeURI(featured.file)+'")')
}
function paint(b,a){
 const s=stats[a.id],mine=!!s?.mio;
 b.dataset.id=a.id;b.setAttribute('aria-pressed',mine);
 b.setAttribute('aria-busy',busy.has(a.id));b.classList.toggle('liked',mine);
 b.title=mine?'Retirar Me gusta':'Me gusta';
 b.setAttribute('aria-label',b.title+' · '+a.name+' · '+(s?s.total:'consultando'));
 b.innerHTML=icon('heart',mine)+'<span>'+(s?s.total:'…')+'</span>';
 b.onclick=()=>like(a)
}
function repaint(){
 const map=new Map(artworks.map(a=>[a.id,a]));
 document.querySelectorAll('.love[data-id]').forEach(b=>paint(b,map.get(b.dataset.id)));
 feature()
}
async function refresh(first=false){
 if(loading||busy.size||document.hidden)return;
 const seq=generation;loading=true;
 try{
  const rows=await rpc('resumen',{claves:Object.fromEntries(artworks.map(a=>[a.id,token(a.id)]))});
  if(seq!==generation)return;
  const initial=!Object.keys(stats).length;
  for(const a of artworks)if(rows[a.id])stats[a.id]=rows[a.id];
  repaint();
  if((initial||first)&&!dialog.open&&!$('coleccion').hidden)render()
 }catch{if(first)toast('Sin conexión con los corazones. Reintentaremos en breve.')}
 finally{loading=false}
}
async function like(a){
 const id=a.id;if(busy.has(id))return;
 busy.add(id);generation++;repaint();
 try{
  const clave=token(id),obra=id;
  const current=stats[id]||await rpc('reaccion',{obra,clave,estado:null});
  const result=await rpc('reaccion',{obra,clave,estado:!current.mio});
  stats[id]={...stats[id],...result};chime(result.mio?'save':'remove');
  document.querySelectorAll('.love').forEach(b=>{
   if(b.dataset.id===id&&result.mio&&!reduced.matches){b.classList.remove('bloom');void b.offsetWidth;b.classList.add('bloom')}
  })
 }catch{toast('No se pudo confirmar el corazón. Vuelve a intentarlo.')}
 finally{busy.delete(id);generation++;repaint();if(Object.keys(stats).length<artworks.length)refresh()}
}
const visited=new Set();
async function visit(a){
 if(visited.has(a.id))return;visited.add(a.id);
 try{const n=await rpc('visita',{obra:a.id,clave:token(a.id)});if(stats[a.id])stats[a.id].vistas=n}
 catch{visited.delete(a.id)}
}
function fragmentsNav(){$('fav-count').textContent=found.size}
function discover(a){
 if(!a.fragment||found.has(a.id))return;
 found.add(a.id);put('fragments',[...found]);fragmentsNav()
}
function fragments(){
 const all=artworks.filter(a=>a.fragment),has=all.filter(a=>found.has(a.id));
 special.innerHTML='<p class="section-kicker">CUADERNO DEL VIAJERO</p><h2>Fragmentos de almas</h2><p class="progress">'+has.length+' de '+all.length+' en este navegador · Contempla una obra o llega al final de su historia para descubrir una frase.</p><div class="souls"></div><a class="reading" href="#coleccion">Explorar colección '+icon('next')+'</a>';
 for(const a of has){
  const b=document.createElement('button');b.className='soul frame';
  b.innerHTML=icon('star')+'<blockquote>«'+esc(a.fragment)+'»</blockquote><small>'+esc(a.name)+'</small>';
  b.onclick=()=>openImage(a,has);special.querySelector('.souls').append(b)
 }
}
function daylight(){
 const h=new Date().getHours();
 document.body.dataset.light=h<5?'vigilia':h<12?'alba':h<18?'ocaso':'noche'
}
daylight();setInterval(daylight,60000);
for(let n=0;n<16;n++){
 const dust=document.createElement('i');dust.style.cssText='left:'+Math.random()*100+'%;animation-delay:-'+Math.random()*28+'s;animation-duration:'+(17+Math.random()*16)+'s';
 $('dust').append(dust)
}

$('order').onchange=()=>{chime('order');render()};





const portals=[['historias','Historias','book','lotf-7'],['mundos','Mundos','globe','lotf-53'],['personajes','Personajes','Personajes','lotf-2'],['reliquias','Reliquias','Todos','lotf-28']];
document.querySelector('.filters').innerHTML=portals.map(([url,title,k,id])=>'<a href="#'+url+'" class="filter"><img alt="" src="'+esc(artworks.find(a=>a.id===id)?.file||artworks[0].file)+'">'+icon(k)+'<span>'+title+'</span></a>').join('');
let mode='',game='',query='',category='Todos',visible=[],items=[],index=0;
const dialog=$('lightbox'),special=$('special');
let bed,bedTimer;
function quietBed(){
 if(!bed)return;const old=bed;bed=null;
 old.gain.gain.setTargetAtTime(0,audio.currentTime,.12);
 old.nodes.forEach(o=>o.stop(audio.currentTime+.7))
}
let airBuffer;
function ambience(){
 quietBed();if(!sound||!audio||document.hidden||!dialog.classList.contains('immersed'))return;
 const a=items[index],t=audio.currentTime,gain=audio.createGain(),nodes=[];
 bed={gain,nodes};gain.connect(audio.destination);gain.gain.value=0;gain.gain.setTargetAtTime(.14,t,.85);
 if(!airBuffer){
  airBuffer=audio.createBuffer(2,audio.sampleRate*8,audio.sampleRate);
  for(let c=0;c<2;c++){const arr=airBuffer.getChannelData(c);for(let i=0;i<arr.length;i++)arr[i]=2*Math.random()-1}
 }
 const z=zones.findIndex(zone=>zone[4].includes(a.id));
 const [hz,speed,bright]=[[295,.074,840],[520,.17,2350],[410,.095,1350],[180,.23,960],[245,.05,650]][z]||[320,.09,810];
 for(const [freq,rate,level] of [[hz,speed,.36],[bright,speed*2.23,.093]]){
  const noise=audio.createBufferSource(),filter=audio.createBiquadFilter(),amp=audio.createGain(),lfo=audio.createOscillator(),mod=audio.createGain();
  noise.buffer=airBuffer;noise.loop=true;filter.type='bandpass';filter.frequency.value=freq+voice(a)[2]*.08;filter.Q.value=1.1;
  amp.gain.value=level;lfo.frequency.value=rate;mod.gain.value=level*.61;
  lfo.connect(mod).connect(amp.gain);noise.connect(filter).connect(amp).connect(gain);noise.start(t,Math.random()*6);lfo.start();nodes.push(noise,lfo)
 }
 // Gotas, brasas y campanas lejanas con intervalos irregulares.
 const loop=audio.createBuffer(2,audio.sampleRate*19,audio.sampleRate);
 for(let i=0;i<[2,14,6,47,3][z];i++){
  const start=Math.floor((1+Math.random()*15)*audio.sampleRate),span=[1.9,.23,.78,.06,2.5][z];
  const hz=voice(a)[0]*[1.5,3,2,5,1][z]*[1,1.5,2][i%3],pan=Math.random();
  for(let c=0;c<2;c++){
   const wave=loop.getChannelData(c);
   for(let j=0;j<audio.sampleRate*span;j++){
    const u=j/audio.sampleRate,v=u/span;
    const tone=z===3?Math.random()-.5:Math.sin(6.283*hz*u*(z===1?1+.35*v:1));
    wave[start+j]+=tone*(c?pan:1-pan)*.055*Math.sin(Math.PI*Math.min(.5,v*9))*Math.exp(-6*v)
   }
  }
 }
 const fleck=audio.createBufferSource();fleck.buffer=loop;fleck.loop=true;fleck.connect(gain);fleck.start();nodes.push(fleck)
}

let hideTimer;
function wake(){
 dialog.classList.remove('still');clearTimeout(hideTimer);
 if(dialog.classList.contains('immersed'))hideTimer=setTimeout(()=>dialog.classList.add('still'),3200)
}
function immerse(on){
 dialog.classList.toggle('immersed',on);wake();if(on&&bus)bus.gain.setTargetAtTime(0,audio.currentTime,.06);
 if(on){
  discover(items[index]);ambience();


  $('leave').focus({preventScroll:true})
 }else{
  quietBed();
  if(dialog.open)$('contemplate').focus({preventScroll:true})
 }
}
$('contemplate').onclick=()=>immerse(true);
$('leave').onclick=()=>immerse(false);
$('ambient').onclick=()=>{$('audio').click();wake()};
$('caption').onclick=()=>{$('whisper').hidden=!$('whisper').hidden;$('caption').setAttribute('aria-pressed',!$('whisper').hidden)};
dialog.addEventListener('pointermove',wake);dialog.addEventListener('pointerdown',wake);
dialog.addEventListener('focusin',wake);
dialog.addEventListener('cancel',e=>{if(dialog.classList.contains('immersed')){e.preventDefault();immerse(false)}});


function card(a){
 const el=document.createElement('article');el.className='artwork';
 el.innerHTML='<button class="art-image" aria-label="Ver '+esc(a.name)+'"><img loading="lazy" alt="'+esc(a.alt)+'" src="'+esc(a.file)+'"></button><div class="art-meta"><h3><button>'+esc(a.name)+'</button></h3></div>';
 const b=document.createElement('button');b.className='love';paint(b,a);el.append(b);
 el.querySelectorAll('.art-image,h3 button').forEach(btn=>btn.onclick=()=>openImage(a,visible));return el
}
function render(){
 visible=artworks.filter(a=>(!game||game===a.game)&&(category==='Todos'||a.category===category)&&norm([a.name,a.game,a.category,a.description,a.fragment].join(' ')).includes(norm(query.trim())));
 const order=$('order').value;
 if(order!=='original')visible.sort(order==='views'?byViews:rank);
 $('hint').textContent=order==='original'?'':order==='views'?'Vistas de la comunidad':'Por corazones y vistas';
 $('gallery').replaceChildren(...visible.map(card));
 $('result-count').textContent=visible.length+(visible.length===1?' obra':' obras');
 $('clear').hidden=category==='Todos'&&!query;

 $('empty').hidden=!!visible.length;
 $('empty-title').textContent='No se encontraron obras';$('empty-desc').textContent='Prueba con otro tema o término de búsqueda.';$('empty-action').textContent='Limpiar filtros';
}
function reset(){category='Todos';query='';$('search').value='';render()}
function show(){
 const a=items[index];visit(a);paint($('applaud'),a);
 $('modal-image').src=a.file;$('modal-image').alt=a.alt;
 rememberPlace(a);
 if(items.length>1)for(const offset of [1,-1]){
 const src=items[(index+offset+items.length)%items.length].file;
 if(!warm.has(src)){const img=new Image();img.src=src;warm.set(src,img);if(warm.size>4)warm.delete(warm.keys().next().value)}
 }
 if(!silentPreview&&!dialog.classList.contains('immersed'))chime('photo',a);
 $('brief').textContent='«'+(a.fragment||a.description)+'»';$('brief').hidden=false;
 $('whisper').textContent='«'+(a.fragment||a.description)+'»';
 if(dialog.classList.contains('immersed')){discover(a);wake();quietBed();clearTimeout(bedTimer);bedTimer=setTimeout(ambience,275)}
 $('modal-title').textContent=a.name;$('modal-category').textContent=a.game+' · '+origin(a);
 $('modal-category').hidden=category!=='Todos';$('modal-position').textContent=(index+1)+' de '+items.length;
 $('download').href=a.file;$('download').download='UMBRA-'+a.id+'.'+a.file.split('.').pop();
 $('previous').hidden=$('next').hidden=items.length<2;dialog.scrollTop=0
}
const warm=new Map();
let silentPreview=false;
let moving=get('motion7',!reduced.matches);
function displayMotion(){
 dialog.classList.toggle('moving',moving);
 $('motion').innerHTML=icon(moving?'pause':'play');
 $('motion').setAttribute('aria-label',moving?'Pausar movimiento':'Activar movimiento')
}
$('motion').onclick=()=>{moving=!moving;put('motion7',moving);displayMotion();wake()};
displayMotion();
dialog.addEventListener('selectstart',e=>e.preventDefault());
dialog.addEventListener('mousedown',e=>{if(e.detail>1)e.preventDefault()});
function openImage(a,all){
 silentPreview=mode==='fragmentos';items=all;index=items.indexOf(a);
 $('whisper').hidden=true;$('caption').setAttribute('aria-pressed','false');
 $('contemplate').hidden=silentPreview;show();dialog.showModal();document.body.style.overflow='hidden'
}
function step(n){if(items.length>1){index=(index+items.length+n)%items.length;show()}}
$('previous').onclick=()=>step(-1);$('next').onclick=()=>step(1);
$('close-modal').onclick=()=>{if(!silentPreview)chime('close');dialog.close()};
dialog.onclose=()=>{if(dialog.classList.contains('immersed'))immerse(false);document.body.style.overflow='';if(mode==='fragmentos')fragments();if(mode==='bitacora')journal()};
dialog.onclick=e=>{if(e.target===dialog&&!dialog.classList.contains('immersed'))$('close-modal').click()};
dialog.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}};
let touchX; $('modal-image').ontouchstart=e=>touchX=e.touches[0].clientX;
$('modal-image').ontouchend=e=>{const dx=e.changedTouches[0].clientX-touchX;if(Math.abs(dx)>55)step(dx<0?1:-1)};
$('featured').onclick=()=>openImage(featured,artworks);
const phrases=[
 'La primera vez que vi nevar fue en un reino que ya no existe.',
 'Desde el valle parecía una estrella. Hicieron falta tres días para llegar a aquella ventana.',
 'En la piedra más alta de la montaña alguien había tallado un pez.',
 'Antes de cruzar el puente, me detuve a escuchar el río por última vez.',
 'Cuando se disipó la niebla, descubrimos que caminábamos sobre los tejados.'
];






let verse=0;
let paused=false,clock;
function writeVerse(n=0){
 verse=(verse+n+phrases.length)%phrases.length;
 $('verse').textContent='«'+phrases[verse]+'»';
 if(n&&!reduced.matches)document.querySelector('.verse i').animate([{transform:'rotate(0)'},{transform:'rotate('+90*n+'deg) scale(1.55)',filter:'drop-shadow(0 0 9px #ffd078)',color:'#fff4c1',offset:.42},{transform:'rotate('+180*n+'deg)'}],{duration:1050,easing:'ease-in-out'});
 if(!reduced.matches)$('verse').animate([{opacity:.12,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:680,easing:'ease-out'})
}
function pauseLabel(){$('pauseVerse').innerHTML=icon(paused?'play':'pause');$('pauseVerse').setAttribute('aria-label',paused?'Reproducir frases':'Pausar frases')}
function schedule(){
 clearInterval(clock);pauseLabel();
 $('pauseVerse').title=$('pauseVerse').getAttribute('aria-label');
 if(!paused)clock=setInterval(()=>{if(mode==='inicio'&&!document.hidden&&!dialog.open&&!riddle.open)writeVerse(1)},7200)
}
writeVerse();schedule();
$('pauseVerse').onclick=()=>{paused=!paused;schedule()};
function manual(n){writeVerse(n);schedule()}
$('another').onclick=()=>manual(1);$('backVerse').onclick=()=>manual(-1);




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
$('clear').onclick=$('empty-action').onclick=reset;
$('search').oninput=e=>{query=e.target.value;render()};

function worlds(){
 special.innerHTML='<p class="section-kicker">ARCHIVO DE MUNDOS</p><h2>Mundos</h2><div class="worlds">'+games.map(g=>{
 const group=artworks.filter(a=>a.game===g);
 return '<a class="world" href="'+routeGame(g)+'"><img src="'+esc(group[0].file)+'" alt=""><span><small>'+origin(group[0])+'</small><h3>'+esc(g)+'</h3>'+group.length+(group.length===1?' obra':' obras')+'</span>'+icon('next')+'</a>'
 }).join('')+'</div>'
}
let theme='Todas';
const moods={'Exploración':['lotf-2','caballero'],'Misterio':['estatua','santuario'],'Memoria':['lotf-42','monasterio'],'Lo sagrado':['basilica','catedral']};
const matchesTheme=a=>theme==='Todas'||(Object.keys(moods).find(k=>moods[k].includes(a.id))||'Exploración')===theme;
function themes(){
 const last=stories.find(a=>a.id===get('lastStory',''));
 return (last?'<a class="reading resume" href="'+routeStory(last)+'">'+icon('book')+' Última lectura · '+esc(last.name)+'</a>':'')+
 '<div class="themes" role="group" aria-label="Temática de los relatos">'+['Todas',...Object.keys(moods)].map((k,i)=>'<button data-theme="'+k+'" data-tone="story" aria-pressed="'+(theme===k)+'">'+icon(['Todos','Paisajes','star','book','Arquitectura'][i])+k+'</button>').join('')+'</div>'
}
const fromId=id=>artworks.find(a=>a.id===id);
function heading(title,desc){
 special.innerHTML='<a href="#coleccion" class="reading">'+icon('prev')+' Colección</a><h2>'+title+'</h2><p class="progress">'+desc+'</p>'
}
function portrait(a,title,body,pool){
 const row=document.createElement('article');row.className='portrait frame';
 row.innerHTML='<button aria-label="Ver '+esc(title)+'"><img loading="lazy" alt="'+esc(a.alt)+'" src="'+esc(a.file)+'">'+icon('expand')+'</button><div><small>'+esc(a.game)+'</small><h3>'+esc(title)+'</h3><p>'+esc(body)+'</p></div>';
 row.querySelector('button').onclick=()=>openImage(a,pool);
 special.append(row)
}
const faces=[
 ['lotf-2','El cartógrafo de ceniza','Aprendió a dibujar montañas con el carbón de las hogueras. En sus mapas hay un punto blanco por cada sitio donde se detuvo a mirar el cielo.'],
 ['lotf-9','El guardián del paso','Se ganó la espada escoltando caravanas. Ahora espera junto al desfiladero para indicar a los recién llegados qué tablones del puente todavía aguantan.'],
 ['estatua','La guardiana de las raíces','Antes de que el bosque cubriera el altar, guardó bajo la lengua la última semilla del valle. La primera raíz le abrió una sonrisa.'],
 ['caballero','El último peregrino','Lleva una campana sin badajo entre sus pocas pertenencias. Al cruzar la frontera de cada reino, la llena de agua y se la ofrece al primer animal del camino.']
];
const zones=[
 ['Cumbres de Ceniza',23,26,'Los faros de la cordillera siguen encendidos, incluso bajo la nieve.', ['lotf-53','lotf-18','lotf-2','lotf-9']],
 ['Ciudad del Eclipse',51,39,'En los patios se recoge la lluvia que cae de una torre sin techo.', ['lotf-42','lotf-34','lotf-32','lotf-24']],
 ['Bosque de los Votos',79,31,'Cada promesa que se cumple deja una raíz al pie del altar.', ['estatua','lotf-47','lotf-20']],
 ['Criptas de Ámbar',23,70,'Sigue la cera de las lámparas hasta la última puerta bajo la roca.', ['lotf-7','lotf-49','lotf-12','lotf-28']],
 ['Tierras del Velo',72,71,'La niebla borra los caminos al amanecer. Los monasterios se encuentran de oído.', ['basilica','monasterio','santuario','caballero','catedral']]
];
const traveled=new Set(get('visited7',[]));
function rememberPlace(a){
 traveled.delete(a.id);traveled.add(a.id);put('visited7',[...traveled]);special.querySelectorAll('[data-place]').forEach(r=>{if(r.dataset.place===a.id)r.querySelector('em').textContent='✦'})
}
function people(key){
 const selection=games.find(g=>g===key);
 if(selection){
  heading(selection,'Retratos originales de UMBRA');
  const back=special.querySelector('a');back.href='#personajes';back.innerHTML=icon('prev')+' Todos los mundos';
  const group=faces.filter(([id])=>fromId(id)?.game===selection);
  for(const [id,title,text] of group)portrait(fromId(id),title,text,group.map(r=>fromId(r[0])));
  return
 }
 heading('Personajes','Elige un mundo para conocer a quienes lo habitan.');
 const gates=document.createElement('div');gates.className='gates';
 for(const g of games){
  const persons=faces.filter(([id])=>fromId(id)?.game===g);
  if(!persons.length)continue;
  const pool=persons.map(r=>fromId(r[0]));
  gates.insertAdjacentHTML('beforeend','<a class="gate frame" href="#personajes/'+encodeURIComponent(g)+'"><div>'+[pool.at(-1),pool[0],pool[1]||pool[0]].map(a=>'<img alt="" src="'+esc(a.file)+'">').join('')+'</div>'+icon('Personajes')+'<h3>'+esc(g)+'</h3><small>'+persons.length+(persons.length===1?' retrato':' retratos')+' · Entrar ›</small></a>')
 }
 special.append(gates)
}
function journal(){
 heading('Bitácora','Tu recorrido en este navegador. Abre un lugar para dejar aquí su huella.');
 const pool=Array.from(traveled).reverse().map(fromId).filter(Boolean);
 const grid=document.createElement('div');grid.className='gallery';
 special.insertAdjacentHTML('beforeend','<div class="logbar"><span>'+pool.length+' / '+artworks.length+' lugares · '+seen.size+' relatos leídos</span><a class="reading" href="#mapa">Abrir mapa '+icon('globe')+'</a></div><progress aria-label="Lugares explorados" max="'+artworks.length+'" value="'+pool.length+'"></progress>');
 if(pool.length){
 special.insertAdjacentHTML('beforeend','<h3 class="group">Últimos lugares visitados</h3>');
 pool.forEach(a=>{const el=card(a);el.querySelectorAll('.art-image,h3 button').forEach(b=>b.onclick=()=>openImage(a,pool));grid.append(el)});special.append(grid)
 }
 special.insertAdjacentHTML('beforeend','<a class="reading resume" href="#ecos">Frases de la portada '+icon('book')+'</a>')
}
function atlas(key){
 const zone=zones.find(z=>z[0]===key);
 heading('Mapa de los mundos','Geografía imaginada por UMBRA · Selecciona una región y descubre sus lugares.');
 const board=document.createElement('div');board.className='atlas frame';
 board.innerHTML='<div class="terrain"><div class="paper"></div><div class="marks"></div><div class="mapTools"><button aria-label="Alejar mapa">−</button><button aria-label="Centrar mapa">'+icon('globe')+'</button><button aria-label="Acercar mapa">+</button></div></div><div class="ledger"></div>';
 special.append(board);
 const paper=board.querySelector('.paper'),marks=board.querySelector('.marks'),terrain=board.querySelector('.terrain'),side=board.querySelector('.ledger');
 let zoom=1,x=50,y=50,drag;
 const anchors=[[0,0],[-10,-10],[10,-9],[-9,10],[10,10]];
 const list=zone?zone[4].map(fromId):zones;
 const dots=[];
 function position(){
  const clamp=n=>Math.max(50/zoom,Math.min(100-50/zoom,n));
  x=clamp(x);y=clamp(y);
  paper.style.transform='translate('+(50-x*zoom)+'%,'+(50-y*zoom)+'%) scale('+zoom+')';
  dots.forEach(([node,u,v])=>{node.style.left=(50+(u-x)*zoom)+'%';node.style.top=(50+(v-y)*zoom)+'%'})
 }
 function center(){
  zoom=zone?2.32:1;x=zone?zone[1]:50;y=zone?zone[2]:50;position()
 }
 function adjust(n){zoom=Math.max(1,Math.min(3.4,zoom+n));position()}
 const controls=board.querySelectorAll('.mapTools button');
 controls[0].onclick=()=>adjust(-.4);controls[1].onclick=center;controls[2].onclick=()=>adjust(.4);
 terrain.onpointerdown=e=>{
  if(e.target.closest('button,a')||zoom===1)return;
  terrain.setPointerCapture(e.pointerId);drag=[x,y,e.clientX,e.clientY];board.classList.add('dragging')
 };
 terrain.onpointermove=e=>{if(!drag)return;x=drag[0]+100*(drag[2]-e.clientX)/terrain.clientWidth/zoom;y=drag[1]+100*(drag[3]-e.clientY)/terrain.clientHeight/zoom;position()};
 terrain.onlostpointercapture=()=>{drag=null;board.classList.remove('dragging')};
 side.innerHTML=zone?'<a class="reading" href="#mapa">'+icon('prev')+' Regiones</a><h3>'+zone[0]+'</h3><p>'+zone[3]+'</p>':'<small>ATLAS · I</small><h3>Cinco regiones</h3>';
 const detail=document.createElement('div');detail.className='siteNote';
 function focusSite(i){
  const a=list[i];
  board.querySelectorAll('[data-pin]').forEach(el=>el.classList.toggle('chosen',el.dataset.pin==i));
  detail.innerHTML='<button class="openSite" aria-label="Ver '+esc(a.name)+'"><img alt="" src="'+esc(a.file)+'"><span>Ver imagen '+icon('expand')+'</span></button><p>«'+esc(a.fragment)+'»</p>'+(a.story?'<a class="reading" href="'+routeStory(a)+'">Leer historia '+icon('book')+'</a>':'');
  detail.querySelector('button').onclick=()=>openImage(a,list)
 }
 list.forEach((obj,i)=>{
  const tag=zone?'button':'a',title=zone?obj.name:obj[0],num='0'+(i+1);
  const point=document.createElement(tag),row=document.createElement(tag);
  if(!zone){row.href=point.href='#mapa/'+encodeURIComponent(title)}
  else{point.onclick=row.onclick=()=>{focusSite(i);chime('world')}}
  point.className='pin';row.className='loc';point.dataset.pin=row.dataset.pin=i;
  point.setAttribute('aria-label',title);point.title=title;
  point.innerHTML='<b>'+num+'</b><span>'+esc(title)+'</span>';
  if(zone)row.dataset.place=obj.id;row.innerHTML='<small>'+num+'</small>'+esc(title)+'<em>'+(zone?(traveled.has(obj.id)?'✦':'◇'):obj[4].length+' ›')+'</em>';
  marks.append(point);side.append(row);
  dots.push([point,zone?zone[1]+anchors[i][0]:obj[1],zone?zone[2]+anchors[i][1]:obj[2]])
 });
 if(zone){side.append(detail);focusSite(0)}
 else side.insertAdjacentHTML('beforeend','<p>Acerca el mapa y arrastra para explorar. La brújula central restablece la vista.</p>');
 center()
}

function relics(){
 heading('Reliquias','Pequeñas leyendas originales sobre objetos que sobrevivieron a sus dueños.');
 const relic=[['lotf-24','La fuente de las manos','El agua dejó de correr hace siglos. Al amanecer todavía se forman gotas en la punta de los dedos.'],['lotf-28','El disco del custodio','Los mineros aprendían a distinguir el mediodía por la sombra que la llama trazaba en su relieve.'],['lotf-12','La vela del fondo','Cada viajero enciende una vela con la llama de la anterior. Nadie recuerda quién bajó primero.']];
 for(const [id,name,text] of relic)portrait(fromId(id),name,text,relic.map(r=>fromId(r[0])))
}

function echoes(){
 heading('Ecos','Frases de la portada para llevar contigo. Elige una para copiarla.');
 const grid=document.createElement('div');grid.className='souls';
 for(const t of phrases){
 const b=document.createElement('button');b.className='soul frame';b.dataset.tone='copy';
 b.innerHTML=icon('star')+'<blockquote>«'+esc(t)+'»</blockquote><small>Copiar frase</small>';
 b.onclick=async()=>{try{await navigator.clipboard.writeText(t);b.querySelector('small').textContent='Copiada ✓';setTimeout(()=>b.querySelector('small').textContent='Copiar frase',2000)}catch{prompt('Copia la frase',t)}};
 grid.append(b)
 }special.append(grid)
}
const extras={personajes:people,reliquias:relics,mapa:atlas,bitacora:journal,ecos:echoes};

function library(){
 special.innerHTML='<p class="section-kicker">RELATOS ORIGINALES · UMBRA</p><h2>Historias del archivo</h2><p class="progress">'+stories.filter(a=>seen.has(a.id)).length+' de '+stories.length+' leídas en este navegador</p>'+themes()+games.map(g=>{
 const group=stories.filter(a=>a.game===g&&matchesTheme(a));
 return group.length?'<h3 class="group"><a href="'+routeGame(g)+'">'+esc(g)+icon('next')+'</a></h3>'+group.map(a=>'<a class="tale" href="'+routeStory(a)+'"><img alt="" src="'+esc(a.file)+'"><div><h3>'+esc(a.name)+'</h3><p>'+esc(a.description)+'</p><small>'+(seen.has(a.id)?'Leída':'Leer historia')+'</small></div>'+icon('next')+'</a>').join(''):''
 }).join('')
 special.querySelectorAll('[data-theme]').forEach(b=>b.onclick=()=>{theme=b.dataset.theme;library();special.querySelector('[aria-pressed=true]').focus({preventScroll:true})})
}
function reader(a){
 const pool=stories.filter(matchesTheme),seq=pool.includes(a)?pool:stories,next=seq[(seq.indexOf(a)+1)%seq.length];put('lastStory',a.id);
 special.innerHTML='<div class="reader"><a class="reading" href="#historias">'+icon('prev')+' Volver a Historias</a><button class="panorama" aria-label="Ampliar imagen"><img src="'+esc(a.file)+'" alt="'+esc(a.alt)+'">'+icon('expand')+'</button><div class="prose frame"><a class="section-kicker" href="'+routeGame(a.game)+'">'+esc(a.game)+'</a><h2>'+esc(a.name)+'</h2><div class="byline">Relato original de UMBRA · '+origin(a)+'</div><div tabindex="0" role="region" aria-label="Texto del relato" id="scrollStory">'+a.story.split(/\n+/).map(p=>'<p>'+esc(p)+'</p>').join('')+'</div><div id="endStar">'+icon('star')+'<span></span></div><div class="tail"><button class="text-button" id="share">'+icon('link')+' Copiar enlace</button><button class="secondary" id="done"></button></div><a class="more" href="'+routeStory(next)+'"><small>SIGUIENTE HISTORIA</small><h3>'+esc(next.name)+' '+icon('next')+'</h3></a></div></div>';
 special.querySelector('.panorama').onclick=()=>openImage(a,[a]);
 const pane=$('scrollStory'),star=$('endStar');
 function progress(){
  const range=pane.scrollHeight-pane.clientHeight,ratio=range?Math.min(1,pane.scrollTop/range):1;
  star.style.setProperty('--read',ratio*100+'%');
  if(ratio>.985&&!star.classList.contains('lit')){
   star.classList.add('lit');discover(a);star.querySelector('span').textContent='«'+(a.fragment||a.name)+'»';chime('read')
  }
 }
 pane.onscroll=progress;requestAnimationFrame(progress);
 const label=()=>{$('done').textContent=seen.has(a.id)?'Marcar como pendiente':'Marcar como leída'};label();
 $('done').onclick=()=>{if(seen.has(a.id))seen.delete(a.id);else seen.add(a.id);put('read',[...seen]);label()};
 $('share').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);toast('Enlace copiado')}catch{prompt('Copia el enlace de la historia',location.href)}}
}
function route(first=false){
 if(dialog.open)dialog.close();if(riddle.open)riddle.close();category='Todos';
 let [page,key]=location.hash.slice(1).split('/');try{key=decodeURIComponent(key||'')}catch{key=''}
 if(page==='rutas')page='mapa';if(page==='favoritos')page='coleccion';mode=page||'inicio';game=mode==='mundo'&&games.includes(key)?key:'';
 const a=stories.find(a=>a.id===key);
 const standalone=Object.hasOwn(extras,mode)||mode==='fragmentos'||mode==='mundos'||mode==='historias'||(mode==='historia'&&a);
 $('letter').hidden=$('inicio').hidden=mode!=='inicio';special.hidden=!standalone;
 $('coleccion').hidden=!!standalone||mode==='inicio';
 fragmentsNav(); if(!['historia','historias'].includes(mode))theme='Todas';
 document.querySelectorAll('nav a').forEach(b=>b.classList.toggle('selected',b.hash==='#'+(game?'mundos':mode==='historia'?'historias':mode)));
 if(Object.hasOwn(extras,mode))extras[mode](key);else if(mode==='fragmentos')fragments();else if(mode==='mundos')worlds();else if(mode==='historias')library();else if(mode==='historia'&&a)reader(a);
 else{
 $('section-title').textContent=game||'La colección';
 $('kicker').innerHTML=game?'<a href="#mundos">‹ TODOS LOS MUNDOS</a>':'EXPLORA EL ARCHIVO';
 reset()
 }
 document.title='UMBRA · '+(standalone?special.querySelector('h2').textContent:game||'Archivo de mundos');
 if(!first)window.scrollTo({top:0,behavior:'instant'})
}
function navigate(){
 if(document.startViewTransition&&!reduced.matches&&!dialog.open)document.startViewTransition(()=>route());
 else{route();if(!reduced.matches)document.querySelector('main').animate([{opacity:.3,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:500})}
}
window.onhashchange=navigate;
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.hash===location.hash){e.preventDefault();navigate()}});
$('ambient').innerHTML=icon(sound?'sound':'mute');
route(true);refresh(true);
window.addEventListener('focus',()=>refresh());
setInterval(()=>refresh(),30000);
document.addEventListener('visibilitychange',()=>{if(document.hidden)quietBed();else{refresh();ambience()}});