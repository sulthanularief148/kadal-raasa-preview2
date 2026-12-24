(function(){
'use strict';
var D=document,$=function(s,r){return(r||D).querySelector(s)},$$=function(s,r){return[].slice.call((r||D).querySelectorAll(s))};
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,clamp=function(x,a,b){return Math.max(a,Math.min(b,x))},ta=false;

/* ---------- menu, copied from the restaurant's printed card (names cleaned up) ---------- */
var MENU=[
 ['Seafood','கடல் உணவு','prawnthokku',1,[['Prawn Masala',200],['Prawn Pepper',220],['Squid Masala',170],['Squid Pepper',190],['Crab Masala',250],['Vanjaram Fry',200],['Fish 65',180],['Nethili Fry',150]]],
 ['Meals and biryani','சாப்பாடு, பிரியாணி','biryani',0,[['Non-Veg Meals',130],['Fish Meals',230],['Chicken Meals',200],['Mutton Meals',250],['Mappillai Virunthu',600],['Chicken Biriyani, seeraga samba',200],['Plain Biriyani, seeraga samba',150]]],
 ['Chicken and mutton','சிக்கன், மட்டன்','thali',0,[['Mutton Masala',250],['Mutton Pepper',260],['Chicken Masala',180],['Chicken Pepper',190],['Chicken 65, boneless',200],['Mutton Kola Urundai',200],['Chicken Kola Urundai',200],['Double Omelette',50]]],
 ['Dosa and idly','தோசை, இட்லி','karidosa',0,[['Idly',15],['Plain Dosa',60],['Egg Dosa','80 / 100'],['Onion Dosa',80],['Ghee Dosa',90],['Uttappam',50],['Egg Uttappam',80],['Onion Uttappam',80],['Chicken Kari Dosa',190],['Chilli Chicken Dosa',160],['Madurai Mutton Kari Dosa',240],['Squid Dosa',150],['Prawn Dosa',180],['Plain Roast',90],['Ghee Roast',110]]],
 ['Parotta','பரோட்டா','bunparotta',1,[['Parotta',20],['Bun Parotta',30],['Nool Parotta',30],['Nei Parotta',30],['Ezhai Parotta',200],['Dum Parotta',200],['Egg Kothu Parotta',160],['Chicken Kothu Parotta',210],['Prawn Kothu Parotta',240],['Mutton Kothu Parotta',250],['Chapathi',60],['Egg Lappa',150],['Chicken Lappa',200]]],
 ['Rice and noodles','ரைஸ், நூடுல்ஸ்','thali',0,[['Egg Rice or Noodles',160],['Chicken Rice or Noodles',175],['Chicken Schezwan Rice',185],['Chicken Schezwan Noodles',185],['Prawn Rice or Noodles',210],['Chilli Chicken Rice',160],['Chilli Chicken Noodles',160],['Chilli Schezwan Chicken',170],['Mixed Rice or Noodles',230],['Veg Rice or Noodles',160],['Veg Schezwan',170],['Garlic Rice or Noodles',170]]],
 ['Chinese','சைனீஸ்','squidfry',0,[['Chilli Egg',160],['Chilli Chicken',190],['Chicken Manchurian',190],['Chicken Schezwan',195],['Garlic Chicken',195],['Ginger Chicken',195],['Pepper Chicken',200]]],
 ['Drinks','பானங்கள்','crabsoup',0,[['Karumbu Juice: lemon, mint or ginger',50],['Elaneer Payasam',80]]]];
var PIC=['m-prawn','m-leaf','thali','karidosa','m-parotta','biryani','squidfry','crabsoup'];

/* ---------- order list, sent as a WhatsApp message by the visitor ---------- */
var bag={},bagB=$('#bag'),dlg=$('#order');
function labels(){$$('.add').forEach(function(b){var q=bag[b.dataset.add]?bag[b.dataset.add].q:0;b.textContent=q?q+(ta?' சேர்த்தது':' added'):(ta?'சேர்':'Add');b.classList.toggle('on',!!q);b.setAttribute('aria-label',(q?q+' added, add another ':'Add ')+b.dataset.add)})}
D.addEventListener('click',function(e){var b=e.target.closest('.add');if(!b)return;var n=b.dataset.add;bag[n]=bag[n]||{q:0,p:b.dataset.p};bag[n].q++;up(1)});
function up(pop){var q=0,s=0,a=[];Object.keys(bag).forEach(function(k){if(bag[k].q<1){delete bag[k];return}q+=bag[k].q;s+=bag[k].q*parseInt(bag[k].p,10);a.push(bag[k].q+' x '+k)});bagB.hidden=!q;D.body.classList.toggle('bagged',!!q);$('b',bagB).textContent=q;if(pop&&!calm){bagB.classList.remove('pop');void bagB.offsetWidth;bagB.classList.add('pop')}
 var u=$('ul',dlg);u.innerHTML='';Object.keys(bag).forEach(function(k){var l=D.createElement('li');l.innerHTML='<span></span><span class="qty"><button type="button" aria-label="One less">−</button><span></span><button type="button" aria-label="One more">+</button></span><b></b>';l.firstChild.textContent=k;$('.qty span',l).textContent=bag[k].q;l.lastChild.textContent='₹'+bag[k].q*parseInt(bag[k].p,10);var b=$$('button',l);b[0].onclick=function(){bag[k].q--;up()};b[1].onclick=function(){bag[k].q++;up()};u.appendChild(l)});
 $('.sum',dlg).textContent=(ta?'சுமார் ₹':'Total about ₹')+s;$('#wa').href='https://wa.me/919677989602?text='+encodeURIComponent('Hello Kadal Raasa, I would like to order:\n'+a.join('\n')+'\nTotal about ₹'+s);labels();if(!q&&dlg.open)dlg.close()}
bagB.onclick=function(){dlg.showModal()};dlg.onclick=function(e){if(e.target===dlg)dlg.close()};

/* ---------- menu page ---------- */
var chips=$('.chips'),groups=$('#groups');
MENU.forEach(function(m,i){var a=D.createElement('a');a.href='#g'+i;a.textContent=m[0];chips.appendChild(a);
 var g=D.createElement('section');g.className='grp';g.id='g'+i;g.innerHTML='<div class="gh"><h3><span lang="ta"></span></h3><img alt="" loading="lazy"></div><div></div>';$('h3 span',g).textContent=m[1];$('h3',g).appendChild(D.createTextNode(m[0]));$('img',g).src='img/'+PIC[i]+'.webp';
 m[4].forEach(function(r){var d=D.createElement('div');d.className='it';d.innerHTML='<strong></strong><span class="p"></span><button type="button" class="add"></button>';$('strong',d).textContent=r[0];$('.p',d).textContent='₹'+r[1];var b=$('button',d);b.dataset.add=r[0];b.dataset.p=r[1];g.lastChild.appendChild(d)});groups.appendChild(g)});
labels();
var chip=$$('a',chips),grp=$$('.grp'),onG=-1;

/* ---------- Tamil / English ---------- */
$$('[data-ta]').forEach(function(e){e.dataset.en=e.textContent});
$('#lang').onclick=function(){ta=!ta;this.textContent=ta?'English':'தமிழ்';this.lang=ta?'en':'ta';this.setAttribute('aria-label',ta?'Show the page in English':'Show the page in Tamil');$$('[data-ta]').forEach(function(e){e.textContent=ta?e.dataset.ta:e.dataset.en;e.lang=ta?'ta':'en'});chip.forEach(function(c,i){c.textContent=MENU[i][ta?1:0];c.lang=ta?'ta':'en'});up();status()};

/* ---------- open now, from the usual hours, in India time ---------- */
function clock(m){var h=Math.floor(m/60),n=m%60,p=h<12?'am':'pm';h=h%12||12;return h+(n?':'+('0'+n).slice(-2):'')+' '+p}
function status(){var t=new Date(Date.now()+330*6e4),m=t.getUTCHours()*60+t.getUTCMinutes(),mon=t.getUTCDay()===1;$$('.br').forEach(function(b){var h=JSON.parse(b.dataset.h),o=h.o.map(function(x){return x.slice()}),e=$('.st',b),s='';if(mon&&h.mon)o[0][0]=h.mon;var on=o.filter(function(x){return m>=x[0]&&m<x[1]})[0],nx=o.filter(function(x){return m<x[0]})[0];
 e.className='st'+(on?' yes':'');if(on)s=ta?'இப்போது திறந்துள்ளது, '+clock(on[1])+' வரை':'Open now, until '+clock(on[1]);else if(nx)s=ta?'மூடியுள்ளது, '+clock(nx[0])+'க்கு திறக்கும்':'Closed now, opens at '+clock(nx[0]);else s=ta?'இன்று மூடியுள்ளது':'Closed for today';e.textContent=s})}
status();setInterval(status,60000);

/* ---------- the long table ---------- */
var feast=$('#feast'),cam=$('.cam'),film=KRFilm($('#film'),{base:'film/table',n:{l:97,p:97}}),dish=$$('.dish'),opener=$('.open'),end=$('.end'),jump=$('.jump'),last=8,pos=0,H=innerHeight,ly=-1,touch=matchMedia('(pointer: coarse)').matches,vw=innerWidth,F={top:0,run:1,end:0},shade=$('.shade');
var names=dish.map(function(d,i){var b=D.createElement('button');b.type='button';b.textContent=$('h2 b',d).textContent;b.onclick=function(){to(i+1)};jump.appendChild(b);return b});
function measure(){H=innerHeight;F.top=feast.offsetTop;F.end=F.top+feast.offsetHeight;F.run=feast.offsetHeight-cam.offsetHeight}
function goal(){return clamp((scrollY-F.top)/F.run,0,1)*last}
function to(i){scrollTo({top:F.top+i/last*F.run,behavior:calm?'auto':'smooth'})}
function show(e,o,y){if(o<.02&&e._h)return;e._h=o<.02;e.style.opacity=o.toFixed(3);e.style.visibility=o<.02?'hidden':'visible';e.style.translate='0 '+(calm?0:y).toFixed(1)+'px'}
function paint(){var u=pos;film.at(KRGlide(u)/last);var o0=1-clamp((u-.12)/.3,0,1);show(opener,o0,-u*120);
 dish.forEach(function(d,i){var a=u-(i+1),o=1-clamp((Math.abs(a)-.28)/.18,0,1);show(d,o,-a*110);if(!touch)names[i].style.setProperty('--f',clamp(u-i-.5,0,1).toFixed(3))});
 show(end,clamp((u-7.6)/.3,0,1),(8-u)*90);shade.style.opacity=(Math.min(clamp((u-.4)/.4,0,1),clamp((7.75-u)/.3,0,1))).toFixed(3);var j=u>.65&&u<7.5?1:0;if(j!==jump._on){jump._on=j;jump.style.opacity=j}}

/* ---------- per-frame page motion ---------- */
var par=$$('.sun,#say figure,.pic'),seas=$$('.sea'),bar=$('#bar'),plates=$$('.gh img');
var lt=0,barOff=null;
function frame(now){requestAnimationFrame(frame);var dt=Math.min(.05,((now||0)-lt)/1000||.016);lt=now||0;var y=scrollY,g=goal();if(Math.abs(g-pos)<.0004&&y===ly)return;ly=y;
 pos+=(g-pos)*(calm?1:1-Math.exp(-dt*11));if(Math.abs(g-pos)<.0004)pos=g;var inFeast=y<F.end;if(inFeast)paint();
 var away=y>F.end-70;if(away!==barOff){barOff=away;bar.style.transform=away?'translateY(-110%)':''}if(y<F.end-H*1.5)return;/* nothing below is on screen yet */
 if(calm){}else{par.forEach(function(f){var r=f.getBoundingClientRect();if(r.bottom>0&&r.top<H)f.style.setProperty('--py',((clamp((H-r.top)/(H+r.height),0,1)-.5)*13).toFixed(2)+'%')});
 seas.forEach(function(f,i){var r=f.getBoundingClientRect();if(r.bottom>-200&&r.top<H+200)f.style.setProperty('--px',((clamp((H-r.top)/(H+r.height),0,1)-.5)*(i%2?-13:13)).toFixed(2)+'%')});
 plates.forEach(function(f){var r=f.getBoundingClientRect();if(r.bottom>0&&r.top<H)f.style.setProperty('--rot',((H-f.parentNode.parentNode.getBoundingClientRect().top)*.035).toFixed(2)+'deg')})}
 var k=-1;grp.forEach(function(e,i){if(e.getBoundingClientRect().top<H*.4)k=i});if(k!==onG){if(chip[onG])chip[onG].classList.remove('on');onG=k;if(chip[k]){chip[k].classList.add('on');chips.scrollTo({left:chip[k].offsetLeft-40,behavior:calm?'auto':'smooth'})}}}
/* the address bar of a phone changes the height while scrolling: nothing needs to be rebuilt for that */
addEventListener('resize',function(){if(touch&&innerWidth===vw)return;vw=innerWidth;measure();ly=-1});addEventListener('load',measure);measure();paint();frame();
})();
