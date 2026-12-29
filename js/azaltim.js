/* Bölüm 5: Azaltım maliyeti. E0 = 90 ton/yıl, MZ = 4E, mam_j = (60/j) a_j, her santral en çok 18 ton (bin TL) */
(function(){
var G=Grafik,Fig=G.Fig,n=G.num,K=G.K,S=G.S;
var KY='#b3261e',YS='#2a8c82',MV='#2f5d8a',TU='#c4532f',KYS='#1f6b63';
function row(x){return '<div>'+x.map(function(a){return '<span>'+a+'</span>'}).join('')+'</div>'}
function n1(v){return n(v,1)}
function one(p){return function(m,s,z){var q={x:m?46:62,y:44,w:z[0]-(m?78:100),h:z[1]-(m?104:112)};for(var k in p)q[k]=p[k];q.ylx=m?38:48;return {a:q}}}
/* kasabanın eğrisi: ucuz santraller sırayla sınıra dayanır */
function MAM(A){return A<=54?4*A:A<=63?6*(A-18):A<=72?10*(A-36):A<=81?20*(A-54):60*(A-72)}
function TAM(A){var l=MAM(A),t=0;for(var j=1;j<=5;j++){var a=Math.min(18,l*j/60);t+=30/j*a*a}return t}
function alan(a,x0,x1,f,c,o){var P=[[x0,0]],i,N=60,y=a.p.ym;for(i=0;i<=N;i++){var x=x0+(x1-x0)*i/N;P.push([x,Math.min(y,f(x))])}P.push([x1,0]);return a.area(P,c,o)}
function egri(a,x0,x1,f,c,w){var P=[],i,N=180,y=a.p.ym;for(i=0;i<=N;i++){var x=x0+(x1-x0)*i/N,v=f(x);if(v<=y)P.push([x,v])}return a.path(P,c,w)}
var D={};

D.merdiven=function(id){var B=[['kömürü yıkamak',4,24,'#8fb8b3'],['iyi kömür',4,72,'#d9b75a'],['filtre',6,132,'#c98a4b'],['üretimi kısmak',4,192,'#a8493a']];
  function mal(q){var x=0,t=0;B.forEach(function(b){t+=Math.max(0,Math.min(q-x,b[1]))*b[2];x+=b[1]});return t}
  Fig(id,{alt:'5 numaralı santralin azaltım yolları ucuzdan pahalıya bir merdiven gibi diziliyor',state:{q:8},size:function(m){return m?[400,430]:[820,510]},panels:one({xm:19,ym:250,xt:[0,4,8,14,18],yt:[50,100,150,200],xl:'azaltım, ton/yıl',yl:'bin TL/ton'}),
  handles:[{k:'q',axis:'x',label:'Azaltım',step:.5,range:[0,18],pos:function(s,A){return [A.a.X(s.q),A.a.Y(0)]},get:function(p,A){return A.a.ix(p.x)},say:function(s){return n(s.q)+' ton'}}],
  draw:function(s,A){var a=A.a,h=a.frame(),x=0,f=A.m?12.5:16;
    B.forEach(function(b){var e=Math.max(0,Math.min(s.q-x,b[1]));h+='<rect x="'+a.X(x)+'" y="'+a.Y(b[2])+'" width="'+(a.X(b[1])-a.X(0))+'" height="'+(a.Y(0)-a.Y(b[2]))+'" fill="'+b[3]+'" fill-opacity=".16" stroke="'+b[3]+'"/>';
      if(e)h+='<rect x="'+a.X(x)+'" y="'+a.Y(b[2])+'" width="'+(a.X(e)-a.X(0))+'" height="'+(a.Y(0)-a.Y(b[2]))+'" fill="'+b[3]+'" fill-opacity=".8"/>';x+=b[1]});
    h+=a.line(0,0,18,216,K,2.2,'7 6')+a.at(18,216,'12a',{a:'middle',dy:-10,b:1});
    x=0;B.forEach(function(b){var t=A.m?b[0].split(' '):[b[0]];t.forEach(function(w,i){h+=a.at(x+b[1]/2,b[2],w,{a:'middle',dy:-(A.m?34:32)-(t.length-1-i)*15,s:f})});x+=b[1]});
    return h},
  read:function(s){var x=0,y='',q=s.q;B.forEach(function(b){if(q>=x&&q<x+b[1])y=b[0]+', '+b[2]+' bin TL';x+=b[1]});return row(['Azaltım: <b>'+n(q)+' ton</b>','Toplam maliyet: <b>'+n(mal(q),0)+' bin TL</b>'].concat(q?['Ortalama: '+n(mal(q)/q,0)+' bin TL/ton']:[]))+row([q<18?'Bir sonraki ton: <b>'+y+'</b>':'Azaltacak duman kalmadı.'])}})};

D.etkin=function(id){function f(s){return s.m==='h'?function(E){return MAM(90-E)}:function(E){return 12*(90-E)}}
  function mal(s,E){var A=90-E;return s.m==='h'?TAM(A):6*A*A}
  Fig(id,{alt:'Marjinal zarar ve marjinal azaltım maliyeti, etkin emisyon',state:{m:'h',e:75},size:function(m){return m?[400,440]:[820,540]},panels:one({xm:100,ym:520,xt:[0,20,45,67.5,90],yt:[100,200,300,400,500],xl:'emisyon, E (ton/yıl)',yl:'bin TL/ton'}),
  controls:[{k:'m',label:'Azaltım yolu',opts:[['h','Bütün yollarla'],['u','Yalnızca üretimi kısarak']]},{btn:'En iyisini bul',on:function(s,g){g.tween('e',s.m==='h'?45:67.5,800)}}],
  handles:[{k:'e',axis:'x',label:'Emisyon',step:.5,range:[0,90],pos:function(s,A){return [A.a.X(s.e),A.a.Y(0)]},get:function(p,A){return A.a.ix(p.x)},say:function(s){return n(s.e)+' ton'}}],
  draw:function(s,A){var a=A.a,h=a.frame(),g=f(s),o=s.m==='h'?45:67.5,z=function(E){return 4*E},sz=A.m?13.5:17;
    h+=alan(a,0,s.e,z,TU,.3)+alan(a,s.e,90,g,MV,.3);
    if(s.m==='u')h+=egri(a,0,90,function(E){return MAM(90-E)},'#b9c4d0',1.6);
    h+=a.line(0,0,100,400,KY,2.8)+egri(a,0,90,g,MV,2.8);
    h+=a.at(100,400,'MZ',{a:'end',dy:-12,c:KY,b:1})+(s.m==='h'?a.at(24,318,'MAM',{dx:14,dy:-4,c:MV,b:1}):a.at(52,456,'MAM = 12A',{dx:12,dy:2,c:MV,b:1,s:sz}));
    h+=a.line(o,0,o,z(o),YS,1.4,'4 5')+a.dot(o,z(o),YS,6.5)+a.at(o,z(o),'en iyi: '+n(o),{a:'middle',dy:-15,c:KYS,b:1,s:sz})+a.line(s.e,0,s.e,Math.min(520,Math.max(z(s.e),g(s.e))),K,1.3,'4 5');
    if(s.e>28)h+=a.at(s.e*.72,s.e*1.05,'zarar',{a:'middle',s:sz});if(s.e<72)h+=a.at(s.e+(90-s.e)*.3,Math.min(200,g(s.e+(90-s.e)*.3)*.42),'azaltım',{a:'middle',s:sz});return h},
  read:function(s){var E=s.e,Z=2*E*E,M=mal(s,E),b=s.m==='h'?8100:12150,d=Z+M-b;return row(['Zarar: <b>'+n(Z,0)+'</b>','Azaltım maliyeti: <b>'+n(M,0)+'</b>','Toplam: <b>'+n(Z+M,0)+'</b> bin TL'])+row([d<.5?'<b>Toplam maliyet burada en düşüktür.</b>':'En düşük toplam maliyetten '+n(d,0)+' bin TL fazla. '+(MAMs(s,E)<4*E?'Bir ton daha azaltmaya değer.':'Son ton, önlediği zarardan pahalıya geldi.')])}});
  function MAMs(s,E){return f(s)(E)}};

D.iki=function(id){Fig(id,{alt:'İki santral arasında 18 ton azaltımın paylaşımı',state:{q:9},size:function(m){return m?[400,430]:[820,520]},panels:one({xm:18,ym:640,xt:[],yt:[100,200,300,400,500,600],yl:'bin TL/ton'}),
  controls:[{btn:'Yarı yarıya',on:function(s,g){g.tween('q',9,600)}},{btn:'En ucuz paylaşım',on:function(s,g){g.tween('q',15,900)}}],
  handles:[{k:'q',axis:'x',label:'5 numaralı santralin azaltımı',step:.25,range:[8,18],pos:function(s,A){return [A.a.X(s.q),A.a.Y(0)]},get:function(p,A){return A.a.ix(p.x)},say:function(s){return '5 numara '+n(s.q)+', 1 numara '+n(18-s.q)+' ton'}}],
  draw:function(s,A){var a=A.a,h=a.frame(),q=s.q,b=function(x){return 12*x},c=function(x){return 60*(18-x)},p=a.p,f=A.m?13:16,y0=p.y+p.h;
    [0,3,6,9,12,15,18].forEach(function(v){h+=a.text(a.X(v),y0+22,v,{a:'middle',c:MV,s:f})+a.text(a.X(v),y0+41,18-v,{a:'middle',c:TU,s:f})});
    h+=a.text(p.x,y0+(A.m?58:62),A.m?'5 numara →':'5 numaranın azaltımı (ton) →',{c:MV,s:f,b:1})+a.text(p.x+p.w,y0+(A.m?58:62),A.m?'← 1 numara':'← 1 numaranın azaltımı (ton)',{a:'end',c:TU,s:f,b:1});
    h+=a.area([[0,0],[q,b(q)],[q,0]],MV,.28)+a.area([[q,0],[q,c(q)],[18,0]],TU,.28);
    if(Math.abs(q-15)>.01)h+=a.area([[q,b(q)],[q,c(q)],[15,180]],KY,.45);
    h+=a.line(0,0,18,216,MV,2.8)+a.line(18,0,8,600,TU,2.8)+a.dot(15,180,YS,6.5)+a.at(4.5,54,'5 numara: 12a₅',{a:'middle',dy:-30,c:MV,b:1,s:f})+a.at(8.2,588,'1 numara: 60a₁',{dx:14,dy:4,c:TU,b:1,s:f});
    h+=a.line(q,0,q,Math.max(b(q),c(q)),K,1.3,'4 5');return h},
  read:function(s){var q=s.q,r=18-q,m5=6*q*q,m1=30*r*r;return row(['Son tonun maliyeti: 5 numarada <b>'+n(12*q,0)+'</b>, 1 numarada <b>'+n(60*r,0)+'</b> bin TL'])+row(['Toplam maliyet: '+n(m5,0)+' + '+n(m1,0)+' = <b>'+n(m5+m1,0)+' bin TL</b>','Fazladan harcanan: <b>'+n(m5+m1-1620,0)+' bin TL</b>'])}})};

D.bes=function(id){var H=[],i;function top(s){var t=0;for(var j=1;j<=5;j++)t+=s['a'+j];return t}function mal(s){var t=0;for(var j=1;j<=5;j++)t+=30/j*s['a'+j]*s['a'+j];return t}
  function koy(v){return function(s,g){for(var j=1;j<=5;j++)s['a'+j]=v(j);g.go()}}
  function X(A,j){return A.a.p.x+A.a.p.w*(j-.5)/5}
  for(i=1;i<=5;i++)(function(j){H.push({k:'a'+j,axis:'y',label:j+' numaralı santralin azaltımı',step:.5,range:[0,18],pos:function(s,A){return [X(A,j),A.a.Y(s['a'+j])]},get:function(p,A){return A.a.iy(p.y)},say:function(s){return n(s['a'+j])+' ton'}})})(i);
  Fig(id,{alt:'Beş santralin azaltımı ve son tonlarının maliyeti',state:{a1:9,a2:9,a3:9,a4:9,a5:9},size:function(m){return m?[400,420]:[820,500]},panels:one({xm:5,ym:21,xt:[],yt:[3,6,9,12,15,18],yl:'azaltım, ton/yıl'}),
  controls:[{btn:'Herkes 9 ton',on:koy(function(){return 9})},{btn:'En ucuz paylaşım',on:koy(function(j){return 3*j})}],handles:H,
  draw:function(s,A){var a=A.a,h=a.frame(),w=a.p.w/5*(A.m?.6:.5),mx=0,mn=1e9,j,v=[];for(j=1;j<=5;j++){v[j]=60/j*s['a'+j];mx=Math.max(mx,v[j]);mn=Math.min(mn,v[j])}
    for(j=1;j<=5;j++){var q=s['a'+j],x=X(A,j),c=mx-mn<1?YS:v[j]===mx?KY:v[j]===mn?MV:'#8d8a83';
      h+='<rect x="'+(x-w/2)+'" y="'+a.Y(q)+'" width="'+w+'" height="'+(a.Y(0)-a.Y(q))+'" fill="'+c+'" fill-opacity=".78"/>'+a.text(x,a.Y(q)-24,n(v[j],0),{a:'middle',b:1,c:c})+a.text(x,a.Y(0)+(A.m?21:24),(A.m?'':'Santral ')+j,{a:'middle'})+a.text(x,a.Y(0)+(A.m?39:45),n(q)+(A.m?' t':' ton'),{a:'middle',c:S,s:A.m?13:16})}
    return h},
  read:function(s){var t=top(s),m=mal(s),b=TAM(t);return row(['Toplam azaltım: <b>'+n(t)+' ton</b>'+(t===45?'':' (hedef 45)'),'Maliyet: <b>'+n1(m)+' bin TL</b>'])+row([m-b<.05?'<b>Bu miktar daha ucuza azaltılamaz.</b>':'Aynı '+n(t)+' ton en az '+n1(b)+' bin TL’ye azaltılabilir. Fazlası: <b>'+n1(m-b)+' bin TL</b>'])}})};

D.denetim=function(id){Fig(id,{alt:'Marjinal azaltım maliyeti, denetim maliyeti eklenmiş hâli ve marjinal zarar',state:{d:1},size:function(m){return m?[400,450]:[820,540]},panels:one({xm:100,ym:400,xt:[0,30,60,90],yt:[100,200,300,400],xl:'emisyon, E (ton/yıl)',yl:'bin TL/ton'}),
  controls:[{k:'d',label:'Denetimin pahalılığı:',min:0,max:2,step:.25,f:function(v){return v?'MDM = '+(v===1?'':n(v))+'A':'bedava'}}],
  draw:function(s,A){var a=A.a,h=a.frame(),d=s.d,E=90*(4+d)/(8+d),y=4*E,m=4*(90-E),f=A.m?13:16;
    if(d)h+=a.area([[90,0],[36,216],[36,54*(4+d)]],'#d19a1c',.35);
    h+=a.line(0,0,100,400,KY,2.8)+a.line(90,0,36,216,MV,2,d?'7 6':'')+(d?a.line(90,0,36,54*(4+d),MV,2.8):'');
    h+=a.at(97,388,'MZ',{a:'end',dx:-8,dy:-6,c:KY,b:1})+a.at(36,216,'MAM',{a:'end',dx:-8,dy:6,c:MV,b:1,s:f})+(d?a.at(36,54*(4+d),A.m?'MAM + MDM':'MAM + MDM',{a:'middle',dy:-11,c:MV,b:1,s:f}):'');
    if(d)h+=a.dot(45,180,S,4.5)+a.line(45,0,45,180,S,1.1,'3 5');
    h+=a.line(E,0,E,y,YS,1.5,'4 5')+(d?a.line(E,m,E,y,'#a87708',5):'')+a.dot(E,y,YS,6.5)+a.at(E,y,'etkin: '+n1(E),{a:'start',dx:16,dy:5,c:KYS,b:1,s:f});return h},
  read:function(s){var d=s.d,E=90*(4+d)/(8+d),B=90-E,T=2*E*E+(2+d/2)*B*B;return row(['Etkin emisyon: <b>'+n1(E)+' ton</b>','MAM + MDM = '+n(4*B,0)+' + '+n(d*B,0)+' = <b>'+n(4*E,0)+'</b> = MZ'])+row(['Denetim masrafı: '+n(d*B*B/2,0)+' bin TL','Toplam maliyet: <b>'+n(T,0)+' bin TL</b>'])}})};

D.yenilik=function(id){Fig(id,{alt:'Azaltım maliyeti düşünce etkin emisyon azalıyor',state:{f:80},size:function(m){return m?[400,430]:[820,520]},panels:one({xm:100,ym:400,xt:[0,30,60,90],yt:[100,200,300,400],xl:'emisyon, E (ton/yıl)',yl:'bin TL/ton'}),
  controls:[{k:'f',label:'Azaltım maliyeti, eskisinin yüzdesi:',min:70,max:100,step:5,f:function(v){return '%'+v}}],
  draw:function(s,A){var a=A.a,h=a.frame(),f=s.f/100,E=90*f/(1+f),y=4*E;
    if(f<1)h+=a.area([[90,0],[45,180],[E,y]],YS,.35);
    h+=a.line(0,0,100,400,KY,2.6)+a.line(90,0,36,216,'#a9b4c0',2.4,'7 6')+a.line(90,0,36,216*f,MV,2.8);
    h+=a.at(97,388,'MZ',{a:'end',dx:-8,dy:-6,c:KY,b:1})+a.at(36,216,f<1?'eski MAM':'MAM',{a:'middle',dy:-10,c:S,b:1})+(f<1?a.at(36,216*f,'yeni MAM',{a:'end',dx:-8,dy:12,c:MV,b:1}):'');
    h+=a.dot(45,180,S,5)+a.line(E,0,E,y,YS,1.4,'4 5')+a.dot(E,y,YS,6.5);return h},
  read:function(s){var f=s.f/100,E=90*f/(1+f),A=90-E,T=2*E*E+2*f*A*A;return row(['Etkin emisyon: <b>'+n1(E)+' ton</b>','Toplam maliyet: '+n(T,0)+' bin TL'])+row(['Hedef 45’te kalırsa kazanç: '+n(4050*(1-f),0)+' bin TL','Hedef güncellenirse: <b>'+n(8100-T,0)+' bin TL</b>'])}})};
window.Azaltim=D;
})();
