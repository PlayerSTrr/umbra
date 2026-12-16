'use strict';
const artworks=[
  {id:'basilica',name:'Basílica del último amanecer',category:'Paisajes',file:'basilica.webp',alt:'Ruinas de una basílica gótica sobre un valle montañoso entre nubes',description:'El sol aún encuentra las piedras de un santuario que ya nadie recuerda. Más allá del último arco, el valle permanece en silencio.'},
  {id:'monasterio',name:'El monasterio de niebla',category:'Arquitectura',file:'scene-0.webp',alt:'Monasterio gótico al borde de acantilados envuelto en niebla',description:'En lo alto de los acantilados, una abadía resiste el paso de las estaciones. Sus torres contemplan un mundo que se desvanece.'},
  {id:'santuario',name:'El santuario olvidado',category:'Paisajes',file:'scene-1.webp',alt:'Ruinas de altar antiguo en un bosque cubierto de musgo y raíces',description:'La naturaleza ha reclamado lo que un día fue sagrado. Bajo el follaje, una tenue luz parece custodiar un secreto.'},
  {id:'caballero',name:'El último peregrino',category:'Personajes',file:'scene-2.webp',alt:'Caballero con armadura desgastada en un paisaje de montañas y tormenta',description:'Sin un reino al que regresar, el peregrino camina entre las cenizas de una era perdida. Su armadura guarda las cicatrices del camino.'},
  {id:'catedral',name:'La nave del silencio',category:'Arquitectura',file:'scene-3.webp',alt:'Interior abandonado de una catedral con columnas antiguas y tenue luz',description:'Las bóvedas escucharon miles de plegarias. Ahora solo queda el eco de los pasos sobre la piedra fría.'}
];
const $=id=>document.getElementById(id);
const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
let favorites=new Set();
try{const stored=JSON.parse(localStorage.getItem('umbra-favorites')||'[]');if(Array.isArray(stored))favorites=new Set(stored.filter(id=>artworks.some(a=>a.id===id)))}catch{}
let category='Todos',query='',favOnly=false,visible=[],viewItems=[],current=0,toastTimer,lastFocus=null;
const gallery=$('gallery'),dialog=$('lightbox');
function notify(message){$('toast').textContent=message;$('toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('visible'),2000)}
function save(){try{localStorage.setItem('umbra-favorites',JSON.stringify([...favorites]))}catch{notify('Favoritos guardados durante esta sesión.')}}
function toggleFavorite(id){const added=!favorites.has(id);if(added)favorites.add(id);else favorites.delete(id);save();render();if(dialog.open)updateModalFavorite();notify(added?'Añadido a favoritos':'Eliminado de favoritos')}
function makeButton(className,content,label,click){const b=document.createElement('button');b.type='button';b.className=className;b.textContent=content;if(label)b.setAttribute('aria-label',label);b.addEventListener('click',click);return b}
function createCard(a){
 const article=document.createElement('article');article.className='artwork';
 const open=()=>openModal(a,visible);
 const imgBtn=makeButton('art-image','', 'Ver '+a.name,open);
 const img=document.createElement('img');img.src=a.file;img.alt=a.alt;img.loading='lazy';img.decoding='async';
 const view=document.createElement('span');view.className='view-label';view.textContent='⤢  Ampliar';imgBtn.append(img,view);
 const saved=favorites.has(a.id),fav=makeButton('art-favorite'+(saved?' saved':''),saved?'♥':'♡',(saved?'Eliminar de favoritos: ':'Guardar en favoritos: ')+a.name,()=>toggleFavorite(a.id));fav.setAttribute('aria-pressed',String(saved));fav.title=saved?'Eliminar de favoritos':'Guardar en favoritos';
 const meta=document.createElement('div');meta.className='art-meta';
 const cat=document.createElement('p');cat.className='art-category';cat.textContent=a.category;
 const title=document.createElement('h3');title.append(makeButton('',a.name,null,open));
 const desc=document.createElement('p');desc.textContent=a.description.split('. ')[0]+'.';
 meta.append(cat,title,desc);article.append(imgBtn,fav,meta);return article;
}
function render(){
 visible=artworks.filter(a=>(!favOnly||favorites.has(a.id))&&(category==='Todos'||a.category===category)&&normalize(a.name+' '+a.category+' '+a.description).includes(normalize(query.trim())));
 gallery.replaceChildren(...visible.map(createCard));
 $('fav-count').textContent=favorites.size;
 $('nav-collection').classList.toggle('selected',!favOnly);
 $('nav-favorites').classList.toggle('selected',favOnly);
 $('section-title').textContent=favOnly?'Tus favoritos':'La colección';
 $('section-desc').textContent=favOnly?'Tu selección personal de mundos y momentos.':'Cada imagen, un fragmento de una historia que nunca fue contada.';
 $('result-count').textContent=visible.length+' '+(visible.length===1?'obra':'obras');
 $('clear').hidden=category==='Todos'&&!query;
 document.querySelectorAll('.filter').forEach(b=>{const selected=b.dataset.filter===category;b.classList.toggle('active',selected);b.setAttribute('aria-pressed',String(selected))});
 $('empty').hidden=visible.length!==0;
 $('empty-title').textContent=favOnly&&favorites.size===0?'Todavía no tienes favoritos':'No se encontraron obras';
 $('empty-desc').textContent=favOnly&&favorites.size===0?'Pulsa el corazón de una imagen para conservarla aquí.':'Prueba otro tema o modifica tu búsqueda.';
 $('empty-action').textContent=favOnly&&favorites.size===0?'Explorar colección':'Limpiar filtros';
}
function scrollCollection(){$('coleccion').scrollIntoView({behavior:'smooth',block:'start'})}
function resetFilters(){category='Todos';query='';$('search').value='';render()}
function setMode(only){favOnly=only;resetFilters();scrollCollection()}
function updateModalFavorite(){
 const a=viewItems[current];if(!a)return;
 const saved=favorites.has(a.id);
 $('modal-favorite').textContent=saved?'♥  En tus favoritos':'♡  Guardar favorito';
 $('modal-favorite').setAttribute('aria-pressed',String(saved));
}
function showModalItem(){
 const a=viewItems[current];if(!a)return;
 $('modal-image').src=a.file;$('modal-image').alt=a.alt;
 $('modal-category').textContent=a.category;$('modal-title').textContent=a.name;$('modal-description').textContent=a.description;
 $('modal-position').textContent=(current+1)+' de '+viewItems.length;
 $('download').href=a.file;$('download').download='UMBRA-'+a.id+'.webp';
 $('previous').disabled=viewItems.length<2;$('next').disabled=viewItems.length<2;
 updateModalFavorite();
}
function openModal(a,list){viewItems=list.length?list.slice():[a];current=Math.max(0,viewItems.findIndex(x=>x.id===a.id));lastFocus=document.activeElement;showModalItem();dialog.showModal();document.body.style.overflow='hidden';$('close-modal').focus()}
function step(by){if(viewItems.length>1){current=(current+by+viewItems.length)%viewItems.length;showModalItem()}}
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{category=b.dataset.filter;render()}));
$('search').addEventListener('input',e=>{query=e.target.value;render()});
$('nav-collection').addEventListener('click',()=>setMode(false));
$('nav-favorites').addEventListener('click',()=>setMode(true));
$('explore').addEventListener('click',()=>setMode(false));
$('surprise').addEventListener('click',()=>{const a=artworks[Math.floor(Math.random()*artworks.length)];openModal(a,artworks)});
$('featured').addEventListener('click',()=>openModal(artworks[0],artworks));
$('clear').addEventListener('click',resetFilters);
$('empty-action').addEventListener('click',()=>{if(favOnly&&favorites.size===0)setMode(false);else resetFilters()});
$('top').addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
$('close-modal').addEventListener('click',()=>dialog.close());
$('previous').addEventListener('click',()=>step(-1));$('next').addEventListener('click',()=>step(1));
$('modal-favorite').addEventListener('click',()=>toggleFavorite(viewItems[current].id));
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener('close',()=>{document.body.style.overflow='';if(lastFocus?.isConnected)lastFocus.focus();else $('nav-collection').focus()});
document.addEventListener('keydown',e=>{if(!dialog.open)return;if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}else if(e.key==='ArrowRight'){e.preventDefault();step(1)}});
render();
