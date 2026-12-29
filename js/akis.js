/* Ana sayfadaki makale şeridi: kendiliğinden, yavaşça akar. Üzerine gelince, dokununca ya da Pause ile durur. */
(function(){
var s=document.querySelector('.serit'),b=document.querySelector('.dur');if(!s)return;
var asil=[].slice.call(s.children),HIZ=34,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
var x=0,son=0,uzer=false,bekle=0,gorunur=true,dur=still,boy=0;
function kur(){
  s.querySelectorAll('[data-kopya]').forEach(function(k){k.remove()});
  var k=Math.ceil(s.clientWidth/(asil.length*300))+1;
  for(var i=0;i<k;i++)asil.forEach(function(a){var c=a.cloneNode(true);c.dataset.kopya='1';c.setAttribute('aria-hidden','true');c.querySelectorAll('a').forEach(function(l){l.tabIndex=-1});s.appendChild(c)});
  boy=s.querySelector('[data-kopya]').offsetLeft-asil[0].offsetLeft}
function yaz(){b.textContent=dur?'Play':'Pause'}
b.hidden=false;yaz();b.onclick=function(){dur=!dur;bekle=0;yaz()};
kur();addEventListener('resize',kur);
new IntersectionObserver(function(e){gorunur=e[0].isIntersecting}).observe(s);
s.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')uzer=true});
s.addEventListener('pointerleave',function(){uzer=false});
function ara(){bekle=performance.now()+2500}
['wheel','touchstart','touchmove','touchend','keydown'].forEach(function(n){s.addEventListener(n,ara,{passive:true})});
/* fareyle sürükleme */
var tut=null,cekti=false;
s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button)return;tut={x:e.clientX,l:s.scrollLeft};cekti=false});
addEventListener('pointermove',function(e){if(!tut)return;var d=e.clientX-tut.x;if(Math.abs(d)>5){cekti=true;s.classList.add('cek')}if(cekti){var l=tut.l-d;if(l<0){l+=boy;tut.l+=boy}s.scrollLeft=l}});
addEventListener('pointerup',function(){tut=null;s.classList.remove('cek');ara()});
s.addEventListener('click',function(e){if(cekti){e.preventDefault();cekti=false}},true);
(function adim(t){
  var dt=Math.min(t-son,60)||0;son=t;
  var odak=s.contains(document.activeElement)&&document.activeElement.matches(':focus-visible');
  if(Math.abs(s.scrollLeft-x)>2)x=s.scrollLeft;
  if(!dur&&gorunur&&!uzer&&!tut&&!odak&&t>bekle){x+=HIZ*dt/1000;if(x>=boy)x-=boy;s.scrollLeft=x}
  else if(!tut&&t>bekle&&x>=boy){x-=boy;s.scrollLeft=x}
  requestAnimationFrame(adim)})(performance.now());
})();
