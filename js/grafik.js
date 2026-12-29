/* Sürüklenebilir ders grafikleri için küçük bir motor.
   Fig(id, {state, size, panels, draw, handles, controls, read}) */
(function(){
var K='#1a1a1a',S='#6a6a6a';
function num(v,d){v=+v.toFixed(d==null?2:d);if(Object.is(v,-0))v=0;return v.toLocaleString('tr-TR',{maximumFractionDigits:d==null?2:d,useGrouping:Math.abs(v)>=10000}).replace('-','−')}
/* formül içinde sayı: ondalık virgül, dar binlik boşluğu */
function t(v,d){v=+v.toFixed(d==null?2:d);if(Object.is(v,-0))v=0;var s=Math.abs(v).toLocaleString('tr-TR',{maximumFractionDigits:d==null?2:d,useGrouping:Math.abs(v)>=10000}).replace(/\./g,'{.}').replace(',','{,}');return (v<0?'-':'')+s}
function tex(s){return window.katex?katex.renderToString(s,{throwOnError:false,strict:false}):s}
function mob(){return innerWidth<700}
function Axis(p,fs){
  var a={p:p,X:function(v){return p.x+v/p.xm*p.w},Y:function(v){return p.y+p.h-(v-(p.y0||0))/(p.ym-(p.y0||0))*p.h},ix:function(px){return (px-p.x)/p.w*p.xm},iy:function(py){return (p.y+p.h-py)/p.h*(p.ym-(p.y0||0))+(p.y0||0)}};
  a.text=function(x,y,s,o){o=o||{};return '<text x="'+x+'" y="'+y+'" font-size="'+(o.s||fs)+'" fill="'+(o.c||K)+'" text-anchor="'+(o.a||'start')+'"'+(o.i?' font-style="italic"':'')+(o.b?' font-weight="700"':'')+' class="halo">'+s+'</text>'};
  a.at=function(x,y,s,o){o=o||{};return a.text(a.X(x)+(o.dx||0),a.Y(y)+(o.dy||0),s,o)};
  a.line=function(x1,y1,x2,y2,c,w,d){return '<line x1="'+a.X(x1)+'" y1="'+a.Y(y1)+'" x2="'+a.X(x2)+'" y2="'+a.Y(y2)+'" stroke="'+(c||K)+'" stroke-width="'+(w||2)+'"'+(d?' stroke-dasharray="'+d+'"':'')+' stroke-linecap="round"/>'};
  a.path=function(pts,c,w){return '<polyline points="'+pts.map(function(q){return a.X(q[0])+','+a.Y(q[1])}).join(' ')+'" fill="none" stroke="'+(c||K)+'" stroke-width="'+(w||2.4)+'" stroke-linejoin="round" stroke-linecap="round"/>'};
  a.area=function(pts,c,o){return '<polygon points="'+pts.map(function(q){return a.X(q[0])+','+a.Y(q[1])}).join(' ')+'" fill="'+c+'" fill-opacity="'+(o||.22)+'"/>'};
  a.dot=function(x,y,c,r){return '<circle cx="'+a.X(x)+'" cy="'+a.Y(y)+'" r="'+(r||5)+'" fill="'+(c||K)+'"/>'};
  a.frame=function(){
    var h='',x0=p.x,y0=p.y+p.h;
    (p.yt||[]).forEach(function(v){h+='<line x1="'+x0+'" x2="'+(x0+p.w)+'" y1="'+a.Y(v)+'" y2="'+a.Y(v)+'" stroke="#e9e9e6"/>'+a.text(x0-8,a.Y(v)+fs*.34,num(v),{a:'end',c:S,s:fs*.88})});
    (p.xt||[]).forEach(function(v){h+='<line x1="'+a.X(v)+'" x2="'+a.X(v)+'" y1="'+y0+'" y2="'+(y0+5)+'" stroke="'+K+'"/>'+a.text(a.X(v),y0+fs*1.25+2,num(v),{a:'middle',c:S,s:fs*.88})});
    h+='<path d="M'+x0+' '+(p.y-12)+'V'+y0+'H'+(x0+p.w+12)+'" fill="none" stroke="'+K+'" stroke-width="1.3"/>';
    h+='<path d="M'+(x0-4)+' '+(p.y-10)+'L'+x0+' '+(p.y-19)+'L'+(x0+4)+' '+(p.y-10)+'Z M'+(x0+p.w+10)+' '+(y0-4)+'L'+(x0+p.w+19)+' '+y0+'L'+(x0+p.w+10)+' '+(y0+4)+'Z" fill="'+K+'"/>';
    if(p.yl)h+=a.text(x0-(p.ylx||0),p.y-26,p.yl,{});
    if(p.xl)h+=a.text(x0+p.w+18,y0+fs*2.5+6,p.xl,{a:'end'});
    if(p.title)h+=a.text(x0+p.w/2,p.y-26,p.title,{a:'middle',b:1});
    return h};
  return a}
var uid=0;
function Fig(id,o){
  var el=document.getElementById(id),s=o.state,ax,drag=null,raf,svg,dyn,hs=[],ctl,out,rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.className='grafik';
  el.innerHTML='<div class="kumanda"></div><svg role="group" aria-label="'+o.alt+'"><g class="dyn"></g></svg><div class="okuma"></div>';
  ctl=el.firstChild;svg=el.children[1];dyn=svg.firstChild;out=el.lastChild;
  if(!o.controls)ctl.remove();
  function api(){return api}
  api.s=s;api.go=go;
  api.tween=function(k,to,ms,done){cancelAnimationFrame(raf);var from=s[k],t0;if(rm){s[k]=to;go();done&&done();return}
    raf=requestAnimationFrame(function f(n){t0=t0||n;var u=Math.min((n-t0)/ms,1),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;s[k]=from+(to-from)*e;go();if(u<1)raf=requestAnimationFrame(f);else done&&done()})};
  api.stop=function(){cancelAnimationFrame(raf)};
  function layout(){var m=mob(),z=o.size(m,s);svg.setAttribute('viewBox','0 0 '+z[0]+' '+z[1]);ax={};var P=o.panels(m,s,z);for(var k in P)ax[k]=Axis(P[k],m?14.5:17);ax.m=m}
  function go(){layout();dyn.innerHTML=o.draw(s,ax);
    hs.forEach(function(h){var c=h.d.pos(s,ax);h.g.style.display=c?'':'none';if(!c)return;h.g.setAttribute('transform','translate('+c[0]+' '+c[1]+')');h.g.setAttribute('aria-valuenow',+(+s[h.d.k]).toFixed(2));h.g.setAttribute('aria-valuetext',h.d.say?h.d.say(s):num(s[h.d.k]))});
    if(o.read)out.innerHTML=o.read(s);
    ctl.querySelectorAll('[data-k]').forEach(function(b){var k=b.dataset.k;if(b.type==='range'){b.value=s[k];var q=b.parentNode.querySelector('output');if(q)q.innerHTML=b._f?b._f(s[k],s):num(s[k])}else b.setAttribute('aria-pressed',String(s[k])===b.dataset.v);});
    ctl.querySelectorAll('[data-t]').forEach(function(b){b.setAttribute('aria-pressed',!!s[b.dataset.t])});
    ctl.querySelectorAll('[data-show]').forEach(function(b){b.hidden=!b._show(s)})}
  (o.handles||[]).forEach(function(d){
    var g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','tut '+d.axis);g.setAttribute('tabindex','0');g.setAttribute('role','slider');g.setAttribute('aria-label',d.label);
    g.setAttribute('aria-orientation',d.axis==='y'?'vertical':'horizontal');
    var A=d.axis==='y'?'M-4 -4L0 -8L4 -4M-4 4L0 8L4 4':'M-4 -4L-8 0L-4 4M4 -4L8 0L4 4';
    g.innerHTML='<circle r="26" fill="transparent"/><circle class="top" r="13"/><path d="'+A+'"/>';svg.appendChild(g);
    var h={g:g,d:d};hs.push(h);
    g.addEventListener('pointerdown',function(e){api.stop();drag=h;g.setPointerCapture(e.pointerId);e.preventDefault();g.focus({preventScroll:true})});
    g.addEventListener('pointermove',function(e){if(drag!==h)return;var p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;p=p.matrixTransform(svg.getScreenCTM().inverse());set(h,d.get(p,ax,s))});
    ['pointerup','pointercancel'].forEach(function(n){g.addEventListener(n,function(){drag=null})});
    g.addEventListener('keydown',function(e){var k={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1,PageUp:5,PageDown:-5}[e.key];if(!k)return;e.preventDefault();api.stop();set(h,s[d.k]+k*d.step)});
  });
  function set(h,v){var d=h.d,r=typeof d.range==='function'?d.range(s):d.range;v=Math.round(v/d.step)*d.step;s[d.k]=Math.min(r[1],Math.max(r[0],+v.toFixed(4)));if(d.on)d.on(s);go()}
  (o.controls||[]).forEach(function(c){var w=document.createElement('div');w.className='grup';if(c.show){w.dataset.show='1';w._show=c.show}
    if(c.opts){w.setAttribute('role','group');w.setAttribute('aria-label',c.label);w.innerHTML=c.opts.map(function(q){return '<button type="button" data-k="'+c.k+'" data-v="'+q[0]+'">'+q[1]+'</button>'}).join('');w.querySelectorAll('button').forEach(function(b){b.onclick=function(){api.stop();var v=b.dataset.v;s[c.k]=isNaN(v)?v:+v;if(c.on)c.on(s,api);go()}})}
    else if(c.tog){w.setAttribute('role','group');w.setAttribute('aria-label',c.label);w.innerHTML=c.tog.map(function(q){return '<button type="button" data-t="'+q[0]+'">'+q[1]+'</button>'}).join('');w.querySelectorAll('button').forEach(function(b){b.onclick=function(){api.stop();s[b.dataset.t]=!s[b.dataset.t];if(c.on)c.on(s,api);go()}})}
    else if(c.btn){w.innerHTML='<button type="button" class="is">'+c.btn+'</button>';w.firstChild.onclick=function(){c.on(s,api)}}
    else{var i='r'+(++uid);w.innerHTML='<label for="'+i+'">'+c.label+' <output></output></label><input id="'+i+'" type="range" data-k="'+c.k+'" min="'+c.min+'" max="'+c.max+'" step="'+(c.step||1)+'">';var n=w.querySelector('input');w.replaceChildren(w.querySelector('label'),n);n._f=c.f;n.oninput=function(){api.stop();s[c.k]=+n.value;if(c.on)c.on(s,api);go()};}
    ctl.appendChild(w)});
  var wasM=mob();addEventListener('resize',function(){if(mob()!==wasM){wasM=mob();go()}});
  go();return api}
window.Grafik={Fig:Fig,num:num,t:t,tex:tex,K:K,S:S};
})();
