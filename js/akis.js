/* Ana sayfadaki makale çerçevesi: yavaşça yukarı akar. Üzerine gelince, odaklanınca ya da Pause ile durur. */
(function(){
var k=document.querySelector('.kol'),b=document.querySelector('.dur');if(!k)return;
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
[].slice.call(k.children).forEach(function(a){var c=a.cloneNode(true);c.setAttribute('aria-hidden','true');c.querySelectorAll('a').forEach(function(l){l.tabIndex=-1});k.appendChild(c)});
k.classList.add('akar');b.hidden=false;
b.onclick=function(){var d=k.classList.toggle('durdu');b.textContent=d?'Play':'Pause'};
})();
