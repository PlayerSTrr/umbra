// Atlas de UMBRA · coordenadas en porcentajes del lienzo
const planos=[
 [[24,32],[71,27],[30,62],[70,68]],
 [[28,25],[60,45],[79,69],[23,71]],
 [[51,26],[23,53],[76,55],[48,76]],
 [[25,38],[74,28],[53,68]],
 [[30,24],[71,39],[25,61],[62,78]]
];
function grabado(n){
 const [sky,stone,lit,light]=[
 ['#3f485e','#36465a','#9fbab1','#eab36c'],
 ['#675462','#505269','#dbd5cd','#ff7349'],
 ['#503441','#35394a','#bc8879','#ff6b44'],
 ['#144548','#243838','#77bca0','#91ffcb'],
 ['#462a36','#3e303b','#b27754','#ff9936']][n];
 let seed=978+n,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),f=Math.round;
 let s='<svg viewBox="0 0 1000 850" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" stroke-linejoin="round"><defs>';
 const gradient=(id,a,b,rad=false)=>{const g=rad?'radialGradient':'linearGradient';s+='<'+g+' id="'+id+'" '+(rad?'':'x2="0" y2="100%"')+'><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'" '+(rad?'stop-opacity="0"':'')+'/></'+g+'>'};
 gradient('aSky',sky,'#0b101e');gradient('aCliff',stone,'#0a0d18');gradient('aGlow',light,light,true);gradient('aMist',lit,lit,true);
 s+='</defs>';
 const ink='#0a121d',gold='#e5c48a',path=(d,c='none',l=ink,w=2,o=1)=>s+='<path d="'+d+'" fill="'+c+'" stroke="'+l+'" stroke-width="'+w+'" opacity="'+o+'"/>',dot=(x,y,r,c,o=1,h=r)=>s+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+h+'" fill="'+c+'" opacity="'+o+'"/>',group=(x,y,k,attr='')=>s+='<g transform="translate('+x+' '+y+') scale('+k+')" '+attr+'>',end=()=>s+='</g>';
 path('M0 0H1000V850H0Z','url(#aSky)');
 s+='<g class="sky8">';
 const moon=[650,780,500,720,422][n];
 dot(moon,126,231,'url(#aGlow)',.69);dot(moon,126,69,light);dot(moon-4,123,68,'#161521');
 for(let i=0;i<155;i++)dot(f(rand()*1000),f(rand()*362),rand()*1.4,gold,rand());
 if(n===1||n===2)s+='<path class="bolt8" d="M353 0L391 69 357 58 432 168 398 89 420 96Z" fill="#f7d9be"/>';
 end();
 function peak(x,y,k){
 group(x,y,k);
 path('M-143 23L-84 -53 -69 -51 -27 -121 -12 -115 7 -162 28 -96 43 -85 76 -27 87 -33 138 29Z',stone);
 path('M7 -161L2 -63 32 -13 25 -44 79 11 129 25 89 -31 75 -24 44 -84 28 -95Z',ink,ink,1,.82);
 path('M-81 -53L-68 -52 -27 -121 -12 -115 7 -162 -6 -72 -15 -95 -33 -61 -29 -85 -60 -22 -55 -47 -104 -12Z',lit,'none',0,.82);
 for(let i=0;i<19;i++){let a=rand()*65;path('M'+f(-a)+' '+f(-99+a*1.15)+'l-19 35','none',ink,1,.55)}
 end()}
 for(let i=-1;i<12;i++)peak(i*101,285+f(rand()*40),.6+rand()*.74+(n===1?.45:0));
 function tree(x,y,k,dead=false){
 group(x,y,k);path('M-12 3Q-1 -5 -4 -33L-23 -52 -6 -41 -9 -60 -4 -53 0 -86 3 -47 18 -68 13 -43 29 -54 17 -36 4 -26Q1 -6 13 2Z',ink);
 if(!dead)for(const [a,b,r] of [[-22,-53,21],[22,-57,21],[-7,-71,25],[6,-84,17]]){
 let d='';for(let i=0;i<22;i++){let t=i*.286,u=r*(.76+rand()*.38);d+=(i?'L':'M')+f(a+u*Math.cos(t))+' '+f(b+u*Math.sin(t)*.86)}
 path(d+'Z','#13282b');path(d.slice(0,d.indexOf('L',d.indexOf('L')+1)),'none',lit,2);dot(a-4,b-6,r*.78,'url(#aMist)',.72,r*.52)
 }end()}
 function spire(x,y,k){
 group(x,y,k);path('M-26 0V-76H-33L-18 -89 0 -149 18 -89 33 -76H25V0Z',ink);
 path('M-25 0V-76H4V0M-26 -80L0 -149 -9 -80Z',stone);
 path('M-23 -78H28M-24 -69H22M-18 -81L0 -148M-21 0V-66','none',lit,2);
 for(let i=-1;i<=1;i++){group(i*13,-53,1);path('M-3 28V0L0 -8 3 0V28Z',light,ink,1);end()}
 path('M0 -146V-168M-7 -160H7','none',gold,2);end()}
 function abbey(x,y,k){
 group(x,y,k);
 for(let i=-2;i<=2;i++)spire(i*37,0,i?Math.abs(i)===1?.65:.84:1.15);
 path('M-46 0V-45L0 -91 46 -45V0Z',stone);
 path('M-50 -42L0 -94 50 -42M-47 -39L0 -87 47 -39','none',lit,2);
 dot(0,-53,16,ink);dot(0,-53,12,light);
 for(let i=0;i<8;i++)path('M0 -53l'+f(14*Math.cos(i*.785))+' '+f(14*Math.sin(i*.785)),'none',ink,2);
 path('M-13 0V-19Q-12 -26 0 -34Q12 -26 13 -19V0Z',ink);end()}
 function ledge(x,y,k){
 group(x,y,k);let ridge='M-172 0',base='';
 for(let i=0;i<=20;i++){let a=-168+i*17,b=f(rand()*13);ridge+='L'+a+' '+b;base='L'+f(a*.75)+' '+f(62+rand()*85)+base}
 path(ridge+base+'Z','url(#aCliff)');
 for(let i=0;i<38;i++){let a=f(rand()*300-150);path('M'+a+' 10l'+f(-a*.16)+' '+f(14+rand()*54),'none',i%3?ink:lit,rand()*4,.48)}
 path(ridge+'L135 -15 63 -21 26 -18 -8 -29 -91 -14 -128 -16Z',stone);
 path(ridge,'none',lit,3,.8);
 end()}
 function arch(x,y,k){
 group(x,y,k);path('M-70 0V-52Q-63 -100 0 -135Q63 -100 70 -52V0Z',stone);
 path('M-48 0V-50Q-46 -86 0 -111Q46 -86 48 -50V0Z',ink,lit,3);
 for(let i of [-1,1]){spire(i*62,0,.49);path('M'+i*35+' -4v-45','none',light,3);dot(i*35,-49,21,'url(#aGlow)')}
 end()}
 function bridge(x,y,w){
 group(x,y,w/300);path('M0 0Q150 54 300 0V19Q150 73 0 19Z',ink);
 for(let i=0;i<=30;i++){let b=f(i*(30-i)*.12);path('M'+i*10+' '+b+'v17','none',lit,3,.79)}
 path('M0 -24Q150 36 300 -24M0 -19Q150 41 300 -19','none',gold,2);end()}
 for(let l=0;l<3;l++){
 let y=295+l*188;
 path('M0 '+y+'q140 -65 264 0t254 8t264 -5t222 -7V850H0Z','url(#aCliff)');
 for(let i=0;i<32;i++){let x=i*33;tree(x,y+f(Math.sin(x*.012-1)*32),.24+rand()*.47,n===4||rand()<.28)}
 }
 if(n===4||n===0){for(let a of [-1,1]){s+='<g transform="translate('+(a===1?0:1000)+' 0) scale('+a+' 1)">';path('M0 0H320L288 50 238 52 197 113 157 96 150 185 110 216 80 321 47 366 92 493 23 575 74 610 108 738 221 850H0Z',ink);end()}}
 const line=['M243 259Q430 456 710 230Q897 442 700 578Q450 694 300 527','M280 212Q357 397 600 382T790 586Q409 772 230 603','M510 221Q313 240 230 450T480 646Q853 730 760 468T510 221','M250 323Q573 479 740 238Q916 459 530 578T250 323','M300 204Q818 125 710 331T250 518Q230 749 620 663'][n];
 path(line,'none',ink,15);path(line,'none','#8d7861',7);
 s+='<path d="'+line+'" stroke="#eed699" fill="none" stroke-width="3" stroke-dasharray="4 10"/>';
 if(n===2||n===0)bridge(321,329,330);
 if(n===1)bridge(260,351,286);
 if(n===3)for(let j=0;j<19;j++)tree(f(rand()*1000),380+f(rand()*190),.51+rand()*.58);
 const types=[['peak','city','oak','crypt'],['peak','bridge','peak','gate'],['tower','gate','city','eye'],['oak','oak','gate'],['city','gate','crypt','eye']][n];
 planos[n].forEach(([x,y],i)=>{
 x*=10;y*=8.5;const kind=types[i];ledge(x,y,1);
 if(kind==='peak'){peak(x,y,1.12);spire(x-39,y,.52)}
 if(kind==='city')abbey(x,y,1);
 if(kind==='tower'){abbey(x,y,.88);spire(x,y,1.23);path('M'+x+' '+(y-172)+'V0','none','#f65348',5)}
 if(kind==='bridge'){bridge(x-126,y-35,252);spire(x+105,y,.61)}
 if(kind==='oak'){tree(x-63,y,1.43);tree(x+68,y,1.63,true);arch(x,y,.63)}
 if(kind==='crypt'||kind==='gate')arch(x,y,.98);
 if(kind==='eye'){arch(x,y,.98);group(x,y-57,1);path('M-42 0Q0 -36 42 0Q0 36 -42 0Z',gold);dot(0,0,15,ink);dot(0,0,7,light);end()}
 dot(x,y-43,104,'url(#aGlow)',.44);
 if(n===3||n===0||n===2){group(x-98,y+6,1);path('M0 0L-18 172 9 162 16 0Z','#579293','none',0,.52);s+='<path class="fall8" d="M1 0L-10 164M8 0L3 160M12 3L8 161" stroke="#a4e2d5" stroke-width="3" stroke-dasharray="19 26" opacity=".57"/>';end()}
 });
 for(let j=0;j<16;j++){let x=f(rand()*1000);tree(x,860+f(rand()*38),.75+rand()*1.12,true)}
 for(let i=0;i<3;i++){group(220+240*i,300+170*i,1,'class="mist8"');dot(0,0,344,'url(#aMist)',.25,41);end()}
 for(let i=0;i<53;i++)dot(f(rand()*1000),f(rand()*850),rand()*2.3,light,.67);
 if(n!==4)s+='<g class="birds8" stroke="#12101c" fill="none" stroke-width="3"><path d="M316 126q8 -4 15 6q1 -9 12 -11M352 109q10 -3 12 5q2 -8 11 -9M368 137q9 0 14 6q4 -10 11 -9"/></g>';
 for(let i=0;i<4;i++){s+='<g transform="translate('+(i%2?1000:0)+' '+(i>1?850:0)+') scale('+(i%2?-1:1)+' '+(i>1?-1:1)+')">';path('M12 260V12H300M23 148V65L65 23H148M15 97Q75 86 97 15M25 25Q98 38 25 88Q38 15 88 25','none',gold,2);path('M43 24L49 37 62 43 49 49 43 62 37 49 24 43 37 37Z',gold);end()}
 return s+'</svg>'
}
