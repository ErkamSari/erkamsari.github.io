(function(){
var I='#14161c',S='#555b69',B='#2438d6',R='#d7301a';
var $=function(i){return document.getElementById(i)};
var narrow=function(){return innerWidth<700};
var f=function(v){return Math.round(Math.abs(v)).toLocaleString('en')};
function tx(x,y,s,c,a,z,w){return '<text x="'+x+'" y="'+y+'" fill="'+(c||I)+'" font-size="'+(z||17)+'" font-weight="'+(w||600)+'" text-anchor="'+(a||'start')+'">'+s+'</text>'}
function redraw(fn){var w=narrow();fn();addEventListener('resize',function(){if(narrow()!==w){w=narrow();fn()}})}

/* Turkey: groups of provinces */
var NAME={FI:'Financial inclusion',TPE:'Total spending',EDU:'Education',HEA:'Health',DEF:'Defence',POS:'Public order and safety',EA:'Economic affairs',GPS:'General public services',RCR:'Recreation, culture and religion',SP:'Social protection'};
var BLUE=['#0d1a8a','#3b50e6','#8f9ef5','#cdd5fb'],REDS=['#7a1405','#c9301a','#f2674f','#f9a898','#fdd9d1','#ffeee9'];
window.turkey=function(id,cats){
  var el=$(id),P=TR.p,ks=Object.keys(P).sort(function(a,b){return P[a].n.localeCompare(P[b].n,'tr')}),cat=cats[0],on='';
  var h='<div class="ctl">';
  if(cats.length>1)h+='<label>Type of spending<select id="cat">'+cats.map(function(c){return '<option value="'+c+'">'+NAME[c]+'</option>'}).join('')+'</select></label>';
  h+='<label>Province<select id="prov"><option value="">Choose, or tap the map</option>'+ks.map(function(k){return '<option value="'+k+'">'+P[k].n+'</option>'}).join('')+'</select></label></div>';
  h+='<svg class="map" viewBox="10 52 1032 548" role="img" aria-label="Map of the 81 provinces, coloured by club">'+ks.map(function(k){return '<path data-k="'+k+'" d="'+P[k].d+'"/>'}).join('')+'<path id="ring" fill="none" stroke="#ffcc12" stroke-width="5" pointer-events="none"/></svg><div class="key" id="key"></div><p class="say" id="say" aria-live="polite"></p>';
  el.innerHTML=h;
  function val(k){return cat==='SP'?1:TR.c[cat][k]}
  function count(){return cat==='SP'?1:Math.max.apply(null,ks.map(function(k){return val(k)||0}))}
  function draw(){
    var n=count(),C=cat==='FI'?BLUE:n===1?['#c9301a']:n===3?[REDS[0],REDS[2],REDS[4]]:n===4?[REDS[0],REDS[1],REDS[2],REDS[4]]:REDS,num={};
    el.querySelectorAll('.map path[data-k]').forEach(function(p){var v=val(p.dataset.k);num[v]=(num[v]||0)+1;p.setAttribute('fill',v===undefined?'#e3e6ec':v===0?I:C[v-1])});
    var K='';for(var i=1;i<=n;i++)K+='<span><i style="background:'+C[i-1]+'"></i>'+(n===1?'One club, all 81':'Club '+i+(i===1?(cat==='FI'?', best access':', most per person'):i===n?(cat==='FI'?', least':', least'):''))+'</span>';
    if(num[0])K+='<span><i style="background:'+I+'"></i>In no club</span>';if(num[undefined])K+='<span><i style="background:#e3e6ec"></i>No data</span>';
    $('key').innerHTML=K;$('ring').setAttribute('d',on?P[on].d:'');
    var s='';
    if(on){var v=val(on),nm=P[on].n;
      s=v===undefined?nm+' has incomplete data for this type of spending.':v===0?nm+' is in no club. It follows a path of its own.':n===1?nm+' is heading to the same level as every other province.':nm+' is in club '+v+' of '+n+', with '+(num[v]-1)+' other '+(num[v]===2?'province':'provinces')+'.'}
    else s=n===1?'All 81 provinces are heading to one level.':NAME[cat]+': '+n+' clubs.';
    $('say').textContent=s;
  }
  function pick(k){on=k;$('prov').value=k;draw()}
  el.querySelector('.map').addEventListener('click',function(e){if(e.target.dataset.k)pick(e.target.dataset.k)});
  el.querySelector('.map').addEventListener('pointerover',function(e){if(e.pointerType==='mouse'&&e.target.dataset.k)pick(e.target.dataset.k)});
  $('prov').addEventListener('change',function(){pick(this.value)});
  if($('cat'))$('cat').addEventListener('change',function(){cat=this.value;draw()});
  draw();
};

/* Europe: two measures over time */
window.lines=function(id){
  var el=$(id),yr=17;
  el.innerHTML='<p class="gt">Change since 2000, million tonnes, 27 EU countries</p><svg role="img" aria-label="Cumulative change in domestic material consumption and material footprint since 2000"></svg><label class="one">Year: <output id="yo">2017</output><input id="yr" type="range" min="0" max="18" value="17"></label><p class="say" id="ysay" aria-live="polite"></p>';
  function draw(){
    var m=narrow(),W=m?400:760,H=m?360:430,z=m?15:17,L=m?52:64,X=function(i){return L+i*(W-L-20)/18},Y=function(v){return H-40-(v+700)*(H-70)/3700},o='';
    [0,1000,2000,3000].forEach(function(v){o+='<line x1="'+L+'" x2="'+(W-10)+'" y1="'+Y(v)+'" y2="'+Y(v)+'" stroke="'+(v?'#d5d9e1':I)+'" stroke-width="'+(v?1:2)+'"/>'+tx(L-8,Y(v)+5,(v?'+':'')+v.toLocaleString('en'),S,'end',z-2,500)});
    [0,5,10,15].forEach(function(i){o+=tx(X(i),H-10,2000+i,S,'middle',z-2,500)});
    [['mf',R],['dmc',I]].forEach(function(a){var d=MAT[a[0]];o+='<polyline fill="none" stroke="'+a[1]+'" stroke-width="4" stroke-linejoin="round" points="'+d.map(function(v,i){return X(i)+','+Y(v)}).join(' ')+'"/>';if(d[yr]!==undefined)o+='<circle cx="'+X(yr)+'" cy="'+Y(d[yr])+'" r="7" fill="'+a[1]+'"/>'});
    o+='<line x1="'+X(yr)+'" x2="'+X(yr)+'" y1="'+Y(2900)+'" y2="'+Y(-650)+'" stroke="'+S+'" stroke-dasharray="3 4"/>';
    o+=tx(X(m?9.4:9.5),Y(1120),'Material footprint',R,'start',z)+tx(X(m?0.5:1),Y(-420),m?'Domestic':'Domestic consumption',I,'start',z);
    el.querySelector('svg').setAttribute('viewBox','0 0 '+W+' '+H);el.querySelector('svg').innerHTML=o;
    var a=MAT.dmc[yr],b=MAT.mf[yr],w=function(v){return f(v)+' million tonnes '+(v<0?'less':'more')};
    $('yo').value=2000+yr;$('ysay').textContent=yr===0?'Both start from zero in 2000.':'Compared with 2000, domestic consumption was '+w(a).replace(' less',' lower').replace(' more',' higher')+'.'+(b===undefined?' The footprint data end in 2017.':' The material footprint was '+w(b).replace(' less',' lower').replace(' more',' higher')+'.');
  }
  $('yr').addEventListener('input',function(){yr=+this.value;draw()});redraw(draw);
};
/* Europe: what drove the change */
var DR={
 'EU, whole period':[[364.1,1556.2,-745.0,-1610.8,-435.4],[515.3,2099.1,-1088.2,624.1,2150.4]],
 'EU, before the crisis':[[213.5,1066.5,-369.8,-263.3,646.8],[298.0,1488.3,-516.1,1276.3,2546.5]],
 'EU, after the crisis':[[140.2,887.9,77.1,-1219.3,-114.0],[203.7,1226.5,134.5,-910.5,654.3]],
 'Club 1, whole period':[[-62.7,842.0,-34.7,-80.5,664.2],[67.6,394.9,-85.1,110.0,487.3]],
 'Club 2, whole period':[[64.4,657.2,-1.3,-805.2,-84.8],[436.2,1642.9,-990.9,480.1,1568.4]],
 'Club 3, whole period':[[91.1,182.6,-180.3,-249.8,-156.5],null],
 'Club 4, whole period':[[200.1,200.5,-456.0,-805.9,-861.3],null]};
window.drivers=function(id){
  var el=$(id),ks=Object.keys(DR),on=ks[0],N=['Population','Income','Structure (share of industry)','Material intensity','Total change'],O=[1,0,2,3,4];
  el.innerHTML='<div class="ctl"><label>Show<select id="drs">'+ks.map(function(k){return '<option>'+k+'</option>'}).join('')+'</select></label></div><div class="key dk"><span><i style="background:'+I+'"></i>Domestic consumption (DMC)</span><span class="mfk"><i style="background:'+R+'"></i>Material footprint (MF)</span></div><svg role="img" aria-label="Effects of population, income, structure and material intensity on material use"></svg>';
  function draw(){
    var m=narrow(),W=m?400:760,z=m?15:16,D=DR[on],two=!!D[1],rh=two?(m?88:58):(m?62:38),all=[].concat(D[0],D[1]||[]),hi=Math.max.apply(null,all.concat(0)),lo=Math.min.apply(null,all.concat(0)),L=m?4:236,pad=m?52:62,k=(W-L-pad*2)/(hi-lo),x0=L+pad-lo*k,H=rh*5+8,o='';
    O.forEach(function(q,i){var y=4+i*rh,b=q===4;if(b)o+='<line x1="0" x2="'+W+'" y1="'+(y-1)+'" y2="'+(y-1)+'" stroke="'+I+'"/>';
      o+=m?tx(0,y+17,N[q],I,'start',z,b?750:600):tx(0,y+(two?33:23),N[q],I,'start',z,b?750:550);
      [D[0],D[1]].forEach(function(d,j){if(!d)return;var v=d[q],yy=y+(m?25:two?6:7)+j*(m?28:23),w=Math.abs(v)*k,x=v<0?x0-w:x0,bh=m?22:20;o+='<rect x="'+x+'" y="'+yy+'" width="'+w+'" height="'+bh+'" fill="'+(j?R:I)+'"/>'+tx(v<0?x-6:x+w+6,yy+bh-5,(v<0?'−':'+')+f(v),j?R:I,v<0?'end':'start',z-1)})});
    o+='<line x1="'+x0+'" x2="'+x0+'" y1="4" y2="'+H+'" stroke="'+S+'"/>';
    el.querySelector('.mfk').style.display=two?'':'none';
    el.querySelector('svg').setAttribute('viewBox','0 0 '+W+' '+H);el.querySelector('svg').innerHTML=o;
  }
  $('drs').addEventListener('change',function(){on=this.value;draw()});redraw(draw);
};
/* Turkey: provinces per club, by function */
window.stack=function(id,D){
  var el=$(id),C=['#7a1405','#c9301a','#f2674f','#f9a898','#fdd9d1','#f6e6e1'];
  el.innerHTML='<div class="key dk">'+[1,2,3,4,5,6].map(function(i){return '<span><i style="background:'+C[i-1]+'"></i>Club '+i+'</span>'}).join('')+'<span><i style="background:'+I+'"></i>In no club</span></div><svg role="img" aria-label="Provinces per club for each type of spending"></svg>';
  function draw(){var m=narrow(),W=m?400:760,L=m?0:252,rh=m?56:38,k=(W-L)/81,o='';
    D.forEach(function(d,i){var x=L,y=i*rh,by=m?y+22:y+5,b=!i;o+=tx(0,m?y+16:y+24,d[0],I,'start',m?15:16,b?750:550);
      for(var j=1;j<8;j++)if(d[j]){var w=d[j]*k,c=j===7?I:C[j-1];o+='<rect x="'+x+'" y="'+by+'" width="'+w+'" height="27" fill="'+c+'" stroke="#fff" stroke-width="1"/>';if(w>17)o+=tx(x+w/2,by+19,d[j],j<4||j===7?'#fff':I,'middle',14);x+=w}});
    el.querySelector('svg').setAttribute('viewBox','0 0 '+W+' '+(D.length*rh));el.querySelector('svg').innerHTML=o}
  redraw(draw)};
/* Europe: energy against materials */
window.grid=function(id){
  var el=$(id),cs=Object.keys(EU),on='CZ';
  el.innerHTML='<div class="ctl"><label>Country<select id="cty">'+cs.map(function(c){return '<option value="'+c+'">'+EU[c][0]+'</option>'}).join('')+'</select></label></div><div class="gridwrap"><p class="gt">Materials (rows) and energy (columns), by club</p><table class="cg"></table></div><p class="say" id="gsay" aria-live="polite"></p>';
  $('cty').value=on;
  function cell(e,m){return cs.filter(function(c){return EU[c][1]===e&&EU[c][2]===m}).map(function(c){return '<button type="button" data-c="'+c+'" title="'+EU[c][0]+'" aria-pressed="'+(c===on)+'">'+c+'</button>'}).join('')}
  function draw(){
    var E=[1,2,3,4,5,6,0],M=[1,2,3,4,5,0],h='<tr><td></td>'+E.map(function(e){return '<th scope="col">'+(e||'None')+'</th>'}).join('')+'</tr>';
    M.forEach(function(m){h+='<tr><th scope="row">'+(m||'None')+'</th>'+E.map(function(e){return '<td>'+cell(e,m)+'</td>'}).join('')+'</tr>'});
    el.querySelector('table').innerHTML=h;var a=EU[on],g=function(v,n){return v?'in club '+v+' of '+n:'in no club'};
    $('gsay').textContent=a[0]+' is '+g(a[1],6)+' for energy and '+g(a[2],5)+' for materials.';
  }
  function pick(c){on=c;$('cty').value=c;draw()}
  $('cty').addEventListener('change',function(){pick(this.value)});
  el.addEventListener('click',function(e){if(e.target.dataset.c){var c=e.target.dataset.c;pick(c);el.querySelector('[data-c='+c+']').focus()}});
  draw();
};
})();
