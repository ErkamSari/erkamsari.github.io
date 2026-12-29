(function(){
var I='#14161c',S='#555b69',B='#2438d6',R='#d7301a';
var $=function(i){return document.getElementById(i)};
var narrow=function(){return innerWidth<700};
var f=function(v){return Math.round(Math.abs(v)).toLocaleString('en')};
function tx(x,y,s,c,a,z,w){return '<text x="'+x+'" y="'+y+'" fill="'+(c||I)+'" font-size="'+(z||17)+'" font-weight="'+(w||600)+'" text-anchor="'+(a||'start')+'">'+s+'</text>'}
function redraw(fn){var w=narrow();fn();addEventListener('resize',function(){if(narrow()!==w){w=narrow();fn()}})}

/* Turkey: groups of provinces */
var NAME={FI:'Access to finance',TPE:'Total spending',EDU:'Education',HEA:'Health',DEF:'Defence',POS:'Public order and safety',EA:'Economic affairs',GPS:'General public services',RCR:'Recreation, culture and religion',SP:'Social protection'};
var BLUE=['#0d1a8a','#3b50e6','#8f9ef5','#cdd5fb'],REDS=['#7a1405','#c9301a','#f2674f','#f9a898','#fdd9d1','#ffeee9'];
window.turkey=function(id,cats){
  var el=$(id),P=TR.p,ks=Object.keys(P).sort(function(a,b){return P[a].n.localeCompare(P[b].n,'tr')}),cat=cats[0],on='';
  var h='<div class="ctl">';
  if(cats.length>1)h+='<label>Type of spending<select id="cat">'+cats.map(function(c){return '<option value="'+c+'">'+NAME[c]+'</option>'}).join('')+'</select></label>';
  h+='<label>Province<select id="prov"><option value="">Choose, or tap the map</option>'+ks.map(function(k){return '<option value="'+k+'">'+P[k].n+'</option>'}).join('')+'</select></label></div>';
  h+='<svg class="map" viewBox="10 52 1032 548" role="img" aria-label="Map of the 81 provinces, coloured by group">'+ks.map(function(k){return '<path data-k="'+k+'" d="'+P[k].d+'"/>'}).join('')+'<path id="ring" fill="none" stroke="#ffcc12" stroke-width="5" pointer-events="none"/></svg><div class="key" id="key"></div><p class="say" id="say" aria-live="polite"></p>';
  el.innerHTML=h;
  function val(k){return cat==='SP'?1:TR.c[cat][k]}
  function count(){return cat==='SP'?1:Math.max.apply(null,ks.map(function(k){return val(k)||0}))}
  function draw(){
    var n=count(),C=cat==='FI'?BLUE:n===1?['#c9301a']:n===3?[REDS[0],REDS[2],REDS[4]]:n===4?[REDS[0],REDS[1],REDS[2],REDS[4]]:REDS,num={};
    el.querySelectorAll('.map path[data-k]').forEach(function(p){var v=val(p.dataset.k);num[v]=(num[v]||0)+1;p.setAttribute('fill',v===undefined?'#e3e6ec':v===0?I:C[v-1])});
    var K='';for(var i=1;i<=n;i++)K+='<span><i style="background:'+C[i-1]+'"></i>'+(n===1?'One group, all 81':'Group '+i+(i===1?(cat==='FI'?', best access':', most per person'):i===n?(cat==='FI'?', least':', least'):''))+'</span>';
    if(num[0])K+='<span><i style="background:'+I+'"></i>In no group</span>';if(num[undefined])K+='<span><i style="background:#e3e6ec"></i>No data</span>';
    $('key').innerHTML=K;$('ring').setAttribute('d',on?P[on].d:'');
    var s='';
    if(on){var v=val(on),nm=P[on].n;
      s=v===undefined?nm+' has incomplete data for this type of spending.':v===0?nm+' is in no group. It follows a path of its own.':n===1?nm+' is heading to the same level as every other province.':nm+' is in group '+v+' of '+n+', with '+(num[v]-1)+' other '+(num[v]===2?'province':'provinces')+'.'}
    else s=n===1?'All 81 provinces are heading to one level.':NAME[cat]+': '+n+' groups.';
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
    o+=tx(X(m?9.4:9.5),Y(1120),'Material footprint',R,'start',z)+tx(X(m?0.5:1),Y(-420),'Used at home',I,'start',z);
    el.querySelector('svg').setAttribute('viewBox','0 0 '+W+' '+H);el.querySelector('svg').innerHTML=o;
    var a=MAT.dmc[yr],b=MAT.mf[yr],w=function(v){return f(v)+' million tonnes '+(v<0?'less':'more')};
    $('yo').value=2000+yr;$('ysay').textContent=yr===0?'Both start from zero in 2000.':'Compared with 2000, Europe used '+w(a)+' at home.'+(b===undefined?' The footprint data end in 2017.':' With imports counted, '+w(b)+'.');
  }
  $('yr').addEventListener('input',function(){yr=+this.value;draw()});redraw(draw);
};
/* Europe: what drove the change */
window.drivers=function(id){
  var el=$(id),D=[['Income',1556.216,2099.127],['Population',364.135,515.252],['Share of industry',-744.991,-1088.16],['Material per unit of industry',-1610.81,624.141]];
  el.innerHTML='<p class="gt">What added to material use and what cut it, 2000 to 2017–18, million tonnes</p><svg role="img" aria-label="Four drivers of the change, for use at home and for the footprint"></svg>';
  function draw(){
    var m=narrow(),W=m?400:760,z=m?15:17,rh=m?96:92,H=rh*4+34,mid=W*.47,k=(W-mid-(m?58:80))/2100,o='';
    D.forEach(function(d,i){var y=34+i*rh;o+=tx(0,y+12,d[0],I,'start',z);
      [[d[1],I],[d[2],R]].forEach(function(b,j){var yy=y+22+j*27,w=Math.abs(b[0])*k,x=b[0]<0?mid-w:mid;o+='<rect x="'+x+'" y="'+yy+'" width="'+w+'" height="22" fill="'+b[1]+'"/>'+tx(b[0]<0?x-6:x+w+6,yy+17,(b[0]<0?'−':'+')+f(b[0]),b[1],b[0]<0?'end':'start',z-1)})});
    o+='<line x1="'+mid+'" x2="'+mid+'" y1="30" y2="'+H+'" stroke="'+I+'" stroke-width="2"/>'+tx(0,14,'Used at home',I,'start',z,750)+tx(m?120:140,14,'Material footprint',R,'start',z,750);
    el.querySelector('svg').setAttribute('viewBox','0 0 '+W+' '+(H+6));el.querySelector('svg').innerHTML=o;
  }
  redraw(draw);
};
/* Europe: energy against materials */
window.grid=function(id){
  var el=$(id),cs=Object.keys(EU),on='CZ';
  el.innerHTML='<div class="ctl"><label>Country<select id="cty">'+cs.map(function(c){return '<option value="'+c+'">'+EU[c][0]+'</option>'}).join('')+'</select></label></div><div class="gridwrap"><p class="gt">Materials (rows) and energy (columns). Group 1 is best</p><table class="cg"></table></div><p class="say" id="gsay" aria-live="polite"></p>';
  $('cty').value=on;
  function cell(e,m){return cs.filter(function(c){return EU[c][1]===e&&EU[c][2]===m}).map(function(c){return '<button type="button" data-c="'+c+'" title="'+EU[c][0]+'" aria-pressed="'+(c===on)+'">'+c+'</button>'}).join('')}
  function draw(){
    var E=[1,2,3,4,5,6,0],M=[1,2,3,4,5,0],h='<tr><td></td>'+E.map(function(e){return '<th scope="col">'+(e||'None')+'</th>'}).join('')+'</tr>';
    M.forEach(function(m){h+='<tr><th scope="row">'+(m||'None')+'</th>'+E.map(function(e){return '<td>'+cell(e,m)+'</td>'}).join('')+'</tr>'});
    el.querySelector('table').innerHTML=h;var a=EU[on],g=function(v,n){return v?'in group '+v+' of '+n:'in no group'};
    $('gsay').textContent=a[0]+' is '+g(a[1],6)+' for energy and '+g(a[2],5)+' for materials.';
  }
  function pick(c){on=c;$('cty').value=c;draw()}
  $('cty').addEventListener('change',function(){pick(this.value)});
  el.addEventListener('click',function(e){if(e.target.dataset.c){var c=e.target.dataset.c;pick(c);el.querySelector('[data-c='+c+']').focus()}});
  draw();
};
})();
