/* Bölüm 2: Kamusal mallar. Sokaktaki beş hane: v_i(G) = i(12 - G) */
(function(){
var G=Grafik,Fig=G.Fig,n=G.num,t=G.t,tex=G.tex,K=G.K,S=G.S;
var C=['#2f5d8a','#2a8c82','#d19a1c','#c4532f','#74508f'],MA='#1a1a1a',KY='#b3261e',YS='#2a8c82';
var H=['Öğrenci evi','Emekli çift','Üç kişilik aile','Dört kişilik aile','Klimalı büyük ev'],KS=['Öğrenci','Emekli','3 kişilik','4 kişilik','Büyük ev'];
var LM=[60,'Eski lamba: 60 TL'],LD=[30,'LED lamba: 30 TL'];
function row(x){return '<div>'+x.map(function(a){return '<span>'+a+'</span>'}).join('')+'</div>'}
function f(b,g){return b*(12*g-g*g/2)}
function key(on){return '<ul class="anahtar">'+H.map(function(h,i){return on&&!on[i]?'':'<li><i style="background:'+C[i]+'"></i>'+h+'</li>'}).join('')+'</ul>'}
function one(p){return function(m,s,z){var q={x:m?44:58,y:44,w:z[0]-(m?74:94),h:z[1]-(m?104:112)};for(var k in p)q[k]=p[k];q.ylx=m?36:46;return {a:q}}}
var D={};

D.harita=function(id){
  var M=[['Ekmek',1,1,'Sizin yediğiniz ekmeği ben yiyemem. Parasını ödemeyen kişi ekmeği alamaz.'],['Sokak lambası',0,0,'Işıktan bir kişi daha yararlandığında diğerlerinin ışığı azalmaz. Sokaktan geçen birinin ışıktan yararlanması da engellenemez.'],['Şifreli maç yayını',0,1,'Bir kişi daha izlediğinde diğerlerinin yayını etkilenmez. Ama üye olmayanlar yayını izleyemez.'],['Açık denizdeki balık',1,0,'Sizin tuttuğunuz balığı ben tutamam. Ama açık denizde balık tutanları engellemek çok zordur.'],['Temiz hava',0,0,'Benim soluduğum hava size kalan havayı azaltmaz. Kimsenin temiz hava soluması da engellenemez.'],['Köyün ortak merası',1,0,'Bir hayvanın yediği otu diğeri yiyemez. Köyde yaşayanların merayı kullanması ise engellenemez.'],['Boş bir ücretli otoyol',0,1,'Yol boşken bir araç daha kimseyi yavaşlatmaz. Ücret ödemeyen araçlar ise yola giremez.'],['Kışlık mont',1,1,'Sizin giydiğiniz montu aynı anda ben giyemem. Parasını ödemeyen kişi montu alamaz.'],['Kararlı bir iklim',0,0,'Bir ülke yararlandığında diğerlerine daha az kalmaz. Hiçbir ülkenin yararlanması da engellenemez.']];
  var AD={11:'Özel mal',10:'Ortak kaynak','01':'Kulüp malı','00':'Kamusal mal'},k=0,r=null,d=null,el=document.getElementById(id),done={};
  el.className='grafik';
  function key2(a,b){return ''+a+b}
  function go(){var m=M[k],ok=r!==null&&d!==null,right=ok&&r===m[1]&&d===m[2];if(right)done[k]=1;
    var cell=function(a,b){var here=M.filter(function(x,i){return done[i]&&x[1]===a&&x[2]===b}).map(function(x){return x[0]}).join(', ');return '<td class="'+(ok&&r===a&&d===b?(right?'dogru':'yanlis'):'')+'"><b>'+AD[key2(a,b)]+'</b><small>'+(here||'&nbsp;')+'</small></td>'};
    var B=function(q,v,l,cur){return '<button type="button" data-q="'+q+'" data-v="'+v+'" aria-pressed="'+(cur===v)+'">'+l+'</button>'};
    el.innerHTML='<p class="mal">'+m[0]+'</p><div class="kumanda"><div class="grup"><span>Bir kişi kullandığında diğerlerine daha az kalır mı?</span>'+B('r',1,'Evet',r)+B('r',0,'Hayır',r)+'</div><div class="grup"><span>Ödemeyen kişinin yararlanması engellenebilir mi?</span>'+B('d',1,'Evet',d)+B('d',0,'Hayır',d)+'</div></div><table class="dort"><tr><td></td><th>Dışlanabilir</th><th>Dışlanamaz</th></tr><tr><th>Rekabet var</th>'+cell(1,1)+cell(1,0)+'</tr><tr><th>Rekabet yok</th>'+cell(0,1)+cell(0,0)+'</tr></table><div class="okuma" aria-live="polite"><div>'+(ok?(right?'<b>Doğru: '+AD[key2(m[1],m[2])].toLowerCase()+'.</b>&nbsp;'+m[3]:'Bu cevap doğru değil. '+(r!==m[1]?'Birinci soruyu yeniden düşünün.':'İkinci soruyu yeniden düşünün.')):'İki soruyu cevaplayın. Malın türü tabloda görünecek.')+'</div></div><div class="kumanda"><button type="button" data-n="1">Sıradaki mal ('+(k+1)+'/'+M.length+')</button></div>';
    el.querySelectorAll('[data-q]').forEach(function(b){b.onclick=function(){if(b.dataset.q==='r')r=+b.dataset.v;else d=+b.dataset.v;go();el.querySelector('[data-q="'+b.dataset.q+'"][data-v="'+b.dataset.v+'"]').focus()}});
    el.querySelector('[data-n]').onclick=function(){k=(k+1)%M.length;r=d=null;go();el.querySelector('[data-n]').focus()}}
  go()};

D.toplam=function(id){Fig(id,{alt:'Hanelerin değerleri dikey toplanıyor, marjinal maliyetle kesiştiği yer en iyi miktar',state:{g:4,c:60,h0:true,h1:true,h2:true,h3:true,h4:true},size:function(m){return m?[400,420]:[820,520]},
  panels:one({xm:13,ym:190,xt:[0,2,4,6,8,10,12],yt:[30,60,90,120,150,180],xl:'gecede yanan saat, G',yl:'TL/ay'}),
  controls:[{label:'Sokakta oturanlar',tog:H.map(function(h,i){return ['h'+i,h]})},{k:'c',label:'Lamba',opts:[LM,LD]}],
  handles:[{k:'g',axis:'x',label:'Yanan saat',step:.25,range:[0,12],pos:function(s,A){return [A.a.X(s.g),A.a.Y(0)]},get:function(p,A){return A.a.ix(p.x)},say:function(s){return n(s.g)+' saat'}}],
  draw:function(s,A){var a=A.a,h=a.frame(),b=0,y=0,i,B=sum(s),o=B?Math.max(0,12-s.c/B):0,v=B*(12-s.g),e=Math.min(s.g,o);
    if(B)h+=a.area([[0,12*B],[e,B*(12-e)],[e,s.c],[0,s.c]],YS,o>0?.2:0);
    if(s.g<o)h+=a.area([[s.g,v],[o,s.c],[s.g,s.c]],KY,.16);if(s.g>o)h+=a.area([[o,Math.min(s.c,12*B)],[s.g,s.c],[s.g,v],[o,B*(12-o)]],KY,.4);
    for(i=0;i<5;i++)if(s['h'+i]){b+=i+1;h+=a.line(0,12*b,12,0,C[i],1.2)}
    if(B)h+=a.line(0,12*B,12,0,K,3);h+=a.line(0,s.c,12.6,s.c,'#c4532f',2.6)+a.at(12.6,s.c,'MM = '+s.c,{a:'end',dy:-9,c:'#c4532f',b:1});
    for(i=0;i<5;i++)if(s['h'+i]){var w=(i+1)*(12-s.g);h+='<rect x="'+(a.X(s.g)-(A.m?13:16))+'" y="'+a.Y(y+w)+'" width="'+(A.m?26:32)+'" height="'+(a.Y(y)-a.Y(y+w))+'" fill="'+C[i]+'"/>';if(a.Y(y)-a.Y(y+w)>17)h+='<text x="'+a.X(s.g)+'" y="'+(a.Y(y+w/2)+5)+'" font-size="'+(A.m?12.5:14)+'" fill="#fff" text-anchor="middle">'+n(w,1)+'</text>';y+=w}
    if(o>0)h+=a.line(o,0,o,s.c,K,1.2,'4 5')+a.dot(o,s.c,K,6);
    if(B)h+=a.at(1.1,12*B-B*1.1,'V(G)',{dx:8,dy:-6,b:1});return h},
  read:function(s){var B=sum(s),v=B*(12-s.g),o=B?Math.max(0,12-s.c/B):0,W=f(B,s.g)-s.c*s.g;return key([s.h0,s.h1,s.h2,s.h3,s.h4])+row([tex('V('+t(s.g)+')='+t(v)),tex('MM='+s.c),tex('W='+t(W,0)+'\\ \\text{TL/ay}')])+row([Math.abs(s.g-o)<.13?'<b>Bu, en iyi süredir.</b> Son saatin sokağa değeri maliyetine eşit.':v>s.c?'Ek saatin değeri maliyetinden yüksek. Lamba daha uzun yanmalı.':B?'Son saatin maliyeti değerinden yüksek. Lamba daha kısa yanmalı.':'Sokakta kimse yok.'])}});
  function sum(s){var b=0,i;for(i=0;i<5;i++)if(s['h'+i])b+=i+1;return b}};

D.katki=function(id){var run;Fig(id,{alt:'Her hanenin gönüllü katkısı ve net kazancı',state:{c:30,g0:0,g1:0,g2:0,g3:0,g4:0,i:-1},size:function(m){return m?[400,430]:[820,470]},
  panels:function(m){return {a:{x:m?20:58,y:44,w:m?356:724,h:m?46:52,xm:13,ym:1},b:{x:m?44:58,y:m?180:190,w:m?332:724,h:m?200:225,xm:5,ym:300,y0:-200,yt:[-200,-100,0,100,200,300],xt:[],yl:'aylık net kazanç (TL)',ylx:m?36:46}}},
  controls:[{k:'c',label:'Lamba',opts:[LD,LM],on:function(s){clearTimeout(run);zero(s)}}].concat(KS.map(function(h,i){return {k:'g'+i,label:h+':',min:0,max:12,step:.5,f:function(v){return n(v,1)+' saat'},on:function(s){clearTimeout(run);s.i=-1}}})).concat([{btn:'Herkes kendi hesabını yapsın',on:play},{btn:'Sıfırla',on:function(s,g){clearTimeout(run);zero(s);g.go()}}]),
  draw:function(s,A){var a=A.a,b=A.b,h='',x=0,i,T=tot(s),o=12-s.c/15,N=Math.max(0,12-s.c/5),w=b.p.w/5;
    h+='<rect x="'+a.X(0)+'" y="'+a.p.y+'" width="'+(a.X(12)-a.X(0))+'" height="'+a.p.h+'" fill="#24262b"/>';
    for(i=0;i<5;i++){var g=Math.min(s['g'+i],Math.max(0,12-x));if(g>0){h+='<rect x="'+a.X(x)+'" y="'+a.p.y+'" width="'+(a.X(g)-a.X(0))+'" height="'+a.p.h+'" fill="'+C[i]+'"/>';if(g>.9)h+='<text x="'+a.X(x+g/2)+'" y="'+(a.p.y+a.p.h/2+6)+'" font-size="'+(A.m?14:17)+'" fill="#fff" text-anchor="middle">'+n(g,1)+'</text>';x+=g}}
    h+=a.text(a.X(0),a.p.y-14,'Toplam ışık: '+n(Math.min(T,12),1)+' saat',{b:1});
    h+=a.line(o,-.12,o,1.12,'#d19a1c',3.5)+a.text(a.X(o),a.p.y+a.p.h+(A.m?22:25),'en iyi: '+n(o)+' saat',{a:'middle',c:'#8a6200',b:1});
    h+=b.frame().replace(/<path d="M[^"]*Z"[^>]*>/,'')+b.line(0,0,5,0,K,1.4);
    for(i=0;i<5;i++){var v=net(s,i),yy=Math.max(-200,v),X=b.p.x+w*i+w*.2,y1=b.Y(Math.max(yy,0)),y2=b.Y(Math.min(yy,0));h+='<rect x="'+X+'" y="'+y1+'" width="'+w*.6+'" height="'+Math.max(1,y2-y1)+'" fill="'+C[i]+'"'+(s.i===i?' stroke="#1a1a1a" stroke-width="3"':'')+'/>'+b.text(X+w*.3,v>=0?y1-7:Math.min(y2+18,b.p.y+b.p.h-6),n(v,0),{a:'middle',b:1})+b.text(X+w*.3,b.p.y+b.p.h+22,KS[i],{a:'middle',s:A.m?12.5:16})}
    return h},
  read:function(s){var T=Math.min(tot(s),12),W=f(15,T)-s.c*tot(s),o=12-s.c/15,b=f(15,o)-s.c*o;return row(['Sokağın toplam refahı: '+tex(t(W,0)+'\\ \\text{TL}'),'En iyisi: '+tex(t(b,0)+'\\ \\text{TL}')])+row([s.i>=0?'Sıra: <b>'+H[s.i]+'</b>. Bu hane, diğerlerinin katkısını görüyor ve kendisi için en kârlı katkıyı seçiyor.':eq(s)?'<b>Bu bir Nash dengesidir.</b> Hiçbir hane katkısını değiştirmek istemiyor.':'Bu bir denge değil. En az bir hane, katkısını değiştirerek kazancını artırabilir.'])}});
  function tot(s){return s.g0+s.g1+s.g2+s.g3+s.g4}function net(s,i){return f(i+1,Math.min(tot(s),12))-s.c*s['g'+i]}
  function br(s,i){return Math.max(0,12-s.c/(i+1)-(tot(s)-s['g'+i]))}
  function eq(s){for(var i=0;i<5;i++)if(Math.abs(br(s,i)-s['g'+i])>.02)return false;return true}
  function zero(s){for(var i=0;i<5;i++)s['g'+i]=0;s.i=-1}
  function play(s,g){clearTimeout(run);var k=0;(function step(){if(eq(s)&&k>4||k>40){s.i=-1;g.go();return}s.i=k%5;s['g'+s.i]=br(s,s.i);g.go();k++;run=setTimeout(step,k<6?650:380)})()}};

D.oyun=function(id){var el=document.getElementById(id),v=40,a=1,b=1,c=60;el.className='grafik';
  el.innerHTML='<div class="kumanda"><div class="grup"><label for="'+id+'v">Bir payın her birinize faydası: <output></output></label><input id="'+id+'v" type="range" min="10" max="90" step="5" value="40"></div></div><table class="matris"></table><div class="okuma" aria-live="polite"></div>';
  var T=el.querySelector('table'),R=el.querySelector('.okuma'),O=el.querySelector('output');
  function u(x,y){return v*(x+y)-c*x}
  function go(){O.textContent=v+' TL';var ne=function(x,y){return u(x,y)>=u(1-x,y)&&u(y,x)>=u(1-y,x)};
    var cell=function(x,y){return '<td><button type="button" data-x="'+x+'" data-y="'+y+'" aria-pressed="'+(a===x&&b===y)+'"'+(ne(x,y)?' class="nash"':'')+'><span class="siz">'+n(u(x,y))+'</span>, <span class="kom">'+n(u(y,x))+'</span>'+(ne(x,y)?'<small>Nash dengesi</small>':'<small>&nbsp;</small>')+'</button></td>'};
    T.innerHTML='<tr><td></td><th colspan="2" class="kom">Komşunuz</th></tr><tr><td></td><th>Öder</th><th>Ödemez</th></tr><tr><th><span class="siz">Siz:</span> öderseniz</th>'+cell(1,1)+cell(1,0)+'</tr><tr><th><span class="siz">Siz:</span> ödemezseniz</th>'+cell(0,1)+cell(0,0)+'</tr>';
    T.querySelectorAll('button').forEach(function(q){q.onclick=function(){a=+q.dataset.x;b=+q.dataset.y;go();T.querySelector('[data-x="'+a+'"][data-y="'+b+'"]').focus()}});
    var me=u(1-a,b)-u(a,b),txt=me>0?'Bu durumda yalnızca siz kararınızı değiştirirseniz kazancınız <b>'+n(me)+' TL artar.</b> Kararınızı değiştirirsiniz.':me<0?'Bu durumda yalnızca siz kararınızı değiştirirseniz kazancınız '+n(-me)+' TL azalır. <b>Kararınızı değiştirmezsiniz.</b>':'Kararınızı değiştirmek kazancınızı etkilemez.';
    R.innerHTML=row([txt])+row([v<c/2?'Bir payın ikinize toplam faydası '+2*v+' TL, maliyeti 60 TL. Bu payın ödenmemesi doğrudur.':v<c?'Bir payın ikinize toplam faydası '+2*v+' TL, maliyeti 60 TL. Ödenmesi ikiniz için de iyi olurdu, <b>ama kimse ödemez.</b>':v===c?'Bir payın size faydası maliyetine eşit. Ödemekle ödememek arasında fark yok.':'Bir payın yalnızca size faydası bile maliyetinden yüksek. <b>İkiniz de ödersiniz.</b>'])}
  el.querySelector('input').oninput=function(e){v=+e.target.value;go()};go()};

D.deney=function(id){var N=10;Fig(id,{alt:'On turluk kamusal mal deneyinde grubun ortalama katkısı',state:{m:10,h:[],e:0},size:function(m){return m?[400,350]:[820,430]},
  panels:one({xm:10.6,ym:21,xt:[1,2,3,4,5,6,7,8,9,10],yt:[5,10,15,20],xl:'tur',yl:'katkı (TL)'}),
  controls:[{k:'m',label:'Bu turda katkınız:',min:0,max:20,f:function(v){return v+' TL'}},{btn:'Turu oyna',on:function(s,g){if(s.h.length>=N)return;var L=s.h[s.h.length-1],o;
      if(!L)o=[0,10,14];else o=[0,Math.min(20,Math.round(.85*(L[0]+L[1]+L[3])/3)),Math.min(20,Math.round((L[0]+L[1]+L[2])/3))];
      var r=[s.m].concat(o),T=r[0]+r[1]+r[2]+r[3];s.h=s.h.concat([r]);s.e+=20-s.m+.4*T;g.go()}},{btn:'Baştan başla',on:function(s,g){s.h=[];s.e=0;g.go()}}],
  draw:function(s,A){var a=A.a,h=a.frame(),nm=['Siz','Bedavacı','Koşullu iş birlikçi 1','Koşullu iş birlikçi 2'],cc=['#1a1a1a','#c4532f','#2a8c82','#2f5d8a'];
    for(var j=3;j>=0;j--){var P=s.h.map(function(r,i){return [i+1,r[j]]});if(P.length>1)h+=a.path(P,cc[j],j?2:3.2);P.forEach(function(q){h+=a.dot(q[0],q[1],cc[j],j?4:6)})}
    if(!s.h.length)h+=a.at(5.3,10.5,'İlk turu oynayın',{a:'middle',c:S});return h},
  read:function(s){var L=s.h[s.h.length-1],k='<ul class="anahtar"><li><i style="background:#1a1a1a"></i>Siz</li><li><i style="background:#c4532f"></i>Bedavacı</li><li><i style="background:#2a8c82"></i>Koşullu 1</li><li><i style="background:#2f5d8a"></i>Koşullu 2</li></ul>';
    if(!L)return k+row(['Her turda 20 TL’niz var. Ortak hesaba konan her 1 TL, dört oyuncunun her birine 0,40 TL kazandırır.']);var T=L[0]+L[1]+L[2]+L[3];
    return k+row([tex('20-'+L[0]+'+0{,}4\\times '+T+'='+t(20-L[0]+.4*T)+'\\ \\text{TL}'),'Toplam kazancınız: <b>'+n(s.e)+' TL</b>'])+row([s.h.length<N?'Tur '+s.h.length+'/10':'Oyun bitti. Herkes her turda 20 TL katkı yapsaydı her oyuncu 320 TL kazanırdı. Hiç kimse katkı yapmasaydı her oyuncu 200 TL kazanırdı.'])}})};

D.kalabalik=function(id){Fig(id,{alt:'Kişi sayısı arttıkça en iyi miktar yükseliyor, gönüllü miktar yerinde kalıyor',state:{n:5},size:function(m){return m?[400,370]:[820,470]},
  panels:one({xm:31,ym:13,xt:[1,5,10,15,20,25,30],yt:[2,4,6,8,10,12],xl:'sokaktaki hane sayısı, n',yl:'yanan saat, G'}),
  handles:[{k:'n',axis:'x',label:'Hane sayısı',step:1,range:[1,30],pos:function(s,A){return [A.a.X(s.n),A.a.Y(12-10/s.n)]},get:function(p,A){return A.a.ix(p.x)},say:function(s){return s.n+' hane'}}],
  draw:function(s,A){var a=A.a,h=a.frame(),P=[],k;for(k=1;k<=30;k+=.25)P.push([k,12-10/k]);h+=a.area(P.concat([[30,2],[1,2]]),KY,.09)+a.path(P,YS,3)+a.line(1,2,30,2,'#c4532f',3);
    h+=a.line(s.n,2,s.n,12-10/s.n,KY,2.4,'5 5')+a.dot(s.n,2,'#c4532f',6)+a.at(30,12-10/30,'En iyi süre',{a:'end',dy:-12,c:'#1d6b63',b:1})+a.at(30,2,'Gönüllü katkıyla sağlanan süre',{a:'end',dy:24,c:'#c4532f',b:1});return h},
  read:function(s){var g=10*(1-1/s.n);return row([tex('G^*=12-\\tfrac{10}{'+s.n+'}='+t(12-10/s.n)),tex('G^N=2'),'Fark: '+tex(t(g)+'\\ \\text{saat}')])+row(['Hane başına kayıp: '+tex(t(1.5*g*g,0)+'\\ \\text{TL}'),'Sokağın toplam kaybı: '+tex(t(1.5*g*g*s.n,0)+'\\ \\text{TL}')])}})};

D.lindahl=function(id){Fig(id,{alt:'Değerini düşük bildiren büyük evin kazancı ve sokağın ışığı',state:{r:100,m:'tek'},size:function(m){return m?[400,680]:[820,420]},
  panels:function(m){var X={xm:104,xt:[0,25,50,75,100],xl:'bildirilen değer (%)'},a={x:m?44:52,y:44,w:m?326:320,h:m?230:290,ym:12.5,yt:[2,4,6,8,10,12],yl:'yanan saat, G',ylx:m?36:44},b={x:m?52:472,y:m?390:44,w:m?318:320,h:m?230:290,ym:300,yt:[60,120,180,240,300],yl:'büyük evin net kazancı (TL)',ylx:m?44:48};for(var k in X){a[k]=X[k];b[k]=X[k]}return {a:a,b:b}},
  controls:[{k:'m',label:'Kim yalan söylüyor?',opts:[['tek','Yalnız büyük ev'],['hep','Herkes aynı oranda']]}],
  handles:[{k:'r',axis:'x',label:'Bildirilen değer',step:5,range:[0,100],pos:function(s,A){return [A.b.X(s.r),A.b.Y(R(s.r,s.m)[1])]},get:function(p,A){return A.b.ix(p.x)},say:function(s){return 'yüzde '+n(s.r)}}],
  draw:function(s,A){var a=A.a,b=A.b,h=a.frame()+b.frame(),P=[],Q=[],r,z=R(s.r,s.m);for(r=0;r<=100;r+=1){var q=R(r,s.m);P.push([r,q[0]]);Q.push([r,q[1]])}
    h+=a.path(P,'#d19a1c',3)+b.path(Q,C[4],3)+a.line(0,8,100,8,K,1.2,'4 5')+a.at(3,8,'en iyi: 8 saat',{dy:-9})+b.line(0,160,100,160,K,1.2,'4 5')+b.at(3,160,'doğruyu söylerse: 160 TL',{dy:s.m==='tek'?20:-9});
    h+=a.line(s.r,0,s.r,z[0],K,1.2,'4 5')+a.dot(s.r,z[0],'#d19a1c',7);return h},
  read:function(s){var z=R(s.r,s.m);return row(['Işık: '+tex(t(z[0])+'\\ \\text{saat}'),'Büyük evin faturası: '+tex(t(z[2],0)+'\\ \\text{TL}'),'Net kazancı: '+tex(t(z[1],0)+'\\ \\text{TL}')])+row([s.r===100?'Bütün haneler gerçek değerini söylüyor. Lamba en iyi süre olan 8 saat yanıyor.':s.m==='tek'?'Büyük ev, yalan söyleyerek '+n(z[1]-160,0)+' TL daha fazla kazanıyor. Komşularının kazancı ise azalıyor.':z[0]===0?'Bütün haneler değerini çok düşük bildirdi. <b>Lamba hiç yanmıyor ve herkes zarar ediyor.</b>':z[1]>=160?'Bütün haneler değerini biraz düşük bildirdi. Lamba daha kısa yanıyor.':'Bütün haneler değerini düşük bildirdi. Büyük evin kazancı bile, herkesin doğruyu söylediği duruma göre daha düşük.'])}});
  function R(r,m){r/=100;var B=m==='tek'?10+5*r:15*r,g=B>5?12-60/B:0,p=B>5?60*5*r/B:0;return [g,f(5,g)-p*g,p*g]}};

D.oylama=function(id){var P={a:[1,2,3,4,5],b:[1,1,1,6,6],c:[1,1,4,4,5]};Fig(id,{alt:'Beş hanenin eşit pay ödediğinde net kazancı ve oylama',state:{d:'a',g:4},size:function(m){return m?[400,430]:[820,520]},
  panels:one({xm:12.8,ym:320,y0:-100,xt:[0,2,4,6,8,10,12],yt:[-100,0,100,200,300],xl:'önerilen saat, G',yl:'net kazanç (TL)'}),
  controls:[{k:'d',label:'Sokak',opts:[['a','Değerler: 1, 2, 3, 4, 5'],['b','Değerler: 1, 1, 1, 6, 6'],['c','Değerler: 1, 1, 4, 4, 5']],on:function(s,g){g.stop()}},{btn:'Oylamayı başlat',on:function(s,g){g.tween('g',ideal(P[s.d][2]),900)}}],
  handles:[{k:'g',axis:'x',label:'Öneri',step:.25,range:[0,12],pos:function(s,A){return [A.a.X(s.g),A.a.Y(-100)]},get:function(p,A){return A.a.ix(p.x)},say:function(s){return n(s.g)+' saat'}}],
  draw:function(s,A){var a=A.a,h=a.frame()+a.line(0,0,12.4,0,'#8a8a86',1.2),B=P[s.d];
    h+=a.line(8,-100,8,310,'#d19a1c',2,'6 6')+a.at(8,310,'en iyi: 8',{a:'middle',dy:-4,c:'#8a6200',b:1});
    B.forEach(function(b,i){var q=[],x;for(x=0;x<=12;x+=.2)q.push([x,f(b,x)-12*x]);if(i&&B[i-1]===b){q=q.map(function(z){return [z[0],z[1]+5]})}h+=a.path(q,C[i],i===2?3.6:2);var o=ideal(b);h+=a.dot(o,f(b,o)-12*o+(i&&B[i-1]===b?5:0),C[i],i===2?7:5)});
    h+=a.line(s.g,-100,s.g,300,K,1.8);return h},
  read:function(s){var B=P[s.d],u=0,d=0;B.forEach(function(b){var o=ideal(b);if(o>s.g+.05)u++;else if(o<s.g-.05)d++});var W=f(15,s.g)-60*s.g;
    return '<ul class="anahtar">'+B.map(function(b,i){return '<li><i style="background:'+C[i]+'"></i>'+(i+1)+'. hane'+(i===2?' (ortanca)':'')+'</li>'}).join('')+'</ul>'+row(['Süreyi artırmak isteyen: <b>'+u+'</b>','Azaltmak isteyen: <b>'+d+'</b>','Sokağın refahı: '+tex(t(W,0)+'\\ \\text{TL}')])+row([u>2?'Hanelerin çoğunluğu süreyi <b>artırmak</b> istiyor.':d>2?'Hanelerin çoğunluğu süreyi <b>azaltmak</b> istiyor.':'<b>Oylamanın sonucu bu süredir.</b> Başka hiçbir öneri çoğunluğun oyunu alamaz.'])}});
  function ideal(b){return Math.max(0,12-12/b)}};

D.iklim=function(id){var W=417,L=[['Hindistan',86],['ABD',48],['Suudi Arabistan',47],['Çin',24],['Brezilya',24],['Birleşik Arap Emirlikleri',24],['Türkiye',.9],['Diğer bütün ülkeler',163.1]];
  Fig(id,{alt:'Bir ton karbondioksitin dünyaya verdiği zararın ülkelere dağılımı',state:{i:6},size:function(m){return m?[400,490]:[820,540]},panels:function(m){return {a:{x:m?52:150,y:44,w:m?96:150,h:m?410:460,xm:1,ym:420,yt:[100,200,300,400],xt:[],yl:'dolar/ton',ylx:m?44:52}}},
  controls:[{k:'i',label:'Ülke',opts:[[6,'Türkiye']].concat(L.slice(0,6).map(function(l,i){return [i,l[0]]}))}],
  draw:function(s,A){var a=A.a,h=a.frame(),y=0,late='',xr=a.p.x+a.p.w;
    L.forEach(function(l,i){var on=i===s.i,Y=a.Y(y+l[1]),H=a.Y(y)-Y,ly=Y+H/2+6;
      if(i===6){late='<rect x="'+(a.p.x+8)+'" y="'+(Y-1.5)+'" width="'+(a.p.w-8)+'" height="4" fill="'+(on?'#c4532f':'#1a1a1a')+'"/><path d="M'+xr+' '+Y+'L'+(xr+12)+' '+(Y-9)+'" stroke="'+(on?'#c4532f':'#1a1a1a')+'" stroke-width="1.4" fill="none"/>'+a.text(xr+16,Y-5,'Türkiye: 0,9',{b:1,c:on?'#a53e1d':K,s:A.m?14:17})}
      else h+='<rect x="'+(a.p.x+8)+'" y="'+Y+'" width="'+(a.p.w-8)+'" height="'+H+'" fill="'+(on?'#c4532f':i===7?'#e4e1d8':'#c9c4b8')+'" stroke="#fff" stroke-width="1.5"/>'+a.text(xr+16,ly+(i===5?3:0),l[0]+': '+n(l[1],0),{b:on,c:on?'#a53e1d':K,s:A.m?14:17});y+=l[1]});
    return h+late},
  read:function(s){var l=L[s.i],p=100*l[1]/W,d=p<1?1:0;return row(['<b>'+l[0]+'</b> emisyonunu bir ton azaltırsa dünya 417 dolarlık zarardan kurtulur.'])+row(['Kendi payı: <b>'+n(l[1],1)+' dolar</b> (%'+n(p,d)+')','Diğer ülkelerin payı: <b>'+n(W-l[1],0)+' dolar</b> (%'+n(100-p,d)+')'])}})};
window.Kamusal=D;
})();
