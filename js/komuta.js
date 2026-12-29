/* Bölüm 6: Komuta ve kontrol. mam_j = c_j a_j, c = 60,30,20,15,12; MZ = 4E; E0 = 90 (bin TL) */
(function(){
var G=Grafik,Fig=G.Fig,n=G.num,K=G.K,S=G.S;
var KY='#b3261e',YS='#2a8c82',MV='#2f5d8a',TU='#c4532f',KYS='#1f6b63',C=[60,30,20,15,12];
function row(x){return '<div>'+x.map(function(a){return '<span>'+a+'</span>'}).join('')+'</div>'}
function n1(v){return n(v,1)}
function one(p){return function(m,s,z){var q={x:m?46:62,y:44,w:z[0]-(m?78:100),h:z[1]-(m?104:112)};for(var k in p)q[k]=p[k];q.ylx=m?38:48;return {a:q}}}
function MAM(A){return A<=54?4*A:A<=63?6*(A-18):A<=72?10*(A-36):A<=81?20*(A-54):60*(A-72)}
function TAM(A){var l=MAM(A),t=0;for(var j=1;j<=5;j++){var a=Math.min(18,l*j/60);t+=30/j*a*a}return t}
function isim(a,x,j,A){return a.text(x,a.Y(0)+(A.m?21:24),(A.m?'':'Santral ')+(j+1),{a:'middle'})}
var D={};

D.fark=function(id){
  /* 1/c_j toplamı 1/4 kalır; h = 0 hepsi aynı, h = 1 kasaba */
  function egim(h){var t=0,w=[],j;for(j=1;j<=5;j++){w.push(Math.pow(j,h));t+=w[j-1]}return w.map(function(v){return 4*t/v})}
  Fig(id,{alt:'Herkes 9 ton azaltırken her santralin son tonunun maliyeti',state:{h:1},size:function(m){return m?[400,400]:[820,470]},panels:one({xm:5,ym:900,xt:[],yt:[180,360,540,720,900],yl:'son tonun maliyeti, bin TL'}),
  controls:[{k:'h',label:'Santraller ne kadar farklı?',min:0,max:1.3,step:.05,f:function(v){return v===0?'hepsi aynı':v===1?'kasabamız':v<1?'daha az farklı':'daha çok farklı'}},{btn:'Kasabamız',on:function(s,g){g.tween('h',1,600)}},{btn:'Hepsi aynı olsun',on:function(s,g){g.tween('h',0,900)}}],
  draw:function(s,A){var a=A.a,h=a.frame(),c=egim(s.h),w=a.p.w/5*.52;
    c.forEach(function(v,j){var x=a.p.x+a.p.w*(j+.5)/5,y=Math.min(900,9*v),k=Math.abs(9*v-180)<1?YS:9*v>180?KY:MV;
      h+='<rect x="'+(x-w/2)+'" y="'+a.Y(y)+'" width="'+w+'" height="'+(a.Y(0)-a.Y(y))+'" fill="'+k+'" fill-opacity=".78"/>'+(y<179?'<text x="'+x+'" y="'+(a.Y(y)+(A.m?17:20))+'" font-size="'+(A.m?14:17)+'" font-weight="700" fill="#fff" text-anchor="middle">'+n(9*v,0)+'</text>':a.text(x,a.Y(y)-9,n(9*v,0),{a:'middle',b:1,c:k}))+isim(a,x,j,A)});
    return h+a.line(0,180,5,180,K,1.5,'6 5')},
  read:function(s){var c=egim(s.h),t=c.reduce(function(a,b){return a+b},0),R=t/100;return row(['Eşit kural: <b>'+n1(40.5*t)+' bin TL</b>','En ucuz yol: 4050 bin TL'])+row(['Eşitliğin faturası, R: <b>'+n(R)+'</b>',R<1.005?'<b>Hepsi aynıysa eşit kural da en ucuzdur.</b>':'%'+n((R-1)*100,0)+' daha pahalı'])}})};

D.hedef=function(id){Fig(id,{alt:'En ucuz yolun ve eşit kuralın marjinal maliyeti, marjinal zarar',state:{e:45},size:function(m){return m?[400,450]:[820,540]},panels:one({xm:100,ym:480,xt:[0,30,45,60,90],yt:[100,200,300,400],xl:'emisyon, E (ton/yıl)',yl:'bin TL/ton'}),
  controls:[{btn:'En ucuz yolla en iyi hedef',on:function(s,g){g.tween('e',45,600)}},{btn:'Eşit kuralla en iyi hedef',on:function(s,g){g.tween('e',52.0253,600)}}],
  handles:[{k:'e',axis:'x',label:'Emisyon hedefi',step:.5,range:[10,90],pos:function(s,A){return [A.a.X(s.e),A.a.Y(0)]},get:function(p,A){return A.a.ix(p.x)},say:function(s){return n(s.e)+' ton'}}],
  draw:function(s,A){var a=A.a,h=a.frame(),e=s.e,f=A.m?13:16,P=[],x;for(x=10;x<=90;x++){if(MAM(90-x)<=480)P.push([x,MAM(90-x)])}
    h+=a.line(0,0,100,400,KY,2.8)+a.path(P,MV,2.8)+a.line(90,0,4,5.48*86,TU,2.8);
    h+=a.at(100,400,'MZ',{a:'end',dy:-12,c:KY,b:1})+a.at(16,405.5,'eşit kural: 5,48A',{dx:12,dy:-4,c:TU,b:1,s:f})+a.at(32,232,'en ucuz: 4A',{a:'end',dx:-10,dy:24,c:MV,b:1,s:f});
    h+=a.line(45,0,45,180,MV,1.3,'4 5')+a.dot(45,180,MV,6)+a.line(52.03,0,52.03,208.1,TU,1.3,'4 5')+a.dot(52.03,208.1,TU,6)+a.line(e,0,e,Math.max(4*e,Math.min(480,5.48*(90-e))),K,1.6);return h},
  read:function(s){var e=s.e,A=90-e,z=2*e*e,b=TAM(A),q=2.74*A*A;return row(['Emisyon: <b>'+n1(e)+' ton</b>','Zarar: '+n(z,0)+' bin TL'])+row(['Eşit kuralla toplam maliyet: <b>'+n(z+q,0)+'</b>','En ucuz yolla: <b>'+n(z+b,0)+'</b> bin TL'])}})};

D.omega=function(id){
  function hedef(w){var lo=0,hi=90,i,m;for(i=0;i<50;i++){m=(lo+hi)/2;if(w*MAM(m)<4*(90-m))lo=m;else hi=m}return 90-(lo+hi)/2}
  function top(E){return 2*E*E+TAM(90-E)}
  Fig(id,{alt:'Düzenleyicinin firmaların maliyetine verdiği ağırlığa göre seçtiği hedef',state:{w:.25},size:function(m){return m?[400,450]:[820,540]},panels:one({xm:100,ym:480,xt:[0,30,45,60,90],yt:[100,200,300,400],xl:'emisyon, E (ton/yıl)',yl:'bin TL/ton'}),
  controls:[{k:'w',label:'Maliyetin ağırlığı, ω:',min:0,max:2,step:.05,f:function(v){return n(v)}},{btn:'Yalnızca zararı görüyor',on:function(s,g){g.tween('w',0,700)}},{btn:'İkisine eşit bakıyor',on:function(s,g){g.tween('w',1,700)}},{btn:'Firmaları kayırıyor',on:function(s,g){g.tween('w',1.8,700)}}],
  draw:function(s,A){var a=A.a,h=a.frame(),E=hedef(s.w),f=A.m?13:16,P=[],Q=[],x,g=function(x){return Math.min(480,MAM(90-x))},x0=Math.min(E,45),x1=Math.max(E,45),U=[],V=[];
    for(x=0;x<=90;x+=.5){if(MAM(90-x)<=480)P.push([x,MAM(90-x)]);if(s.w*MAM(90-x)<=480)Q.push([x,s.w*MAM(90-x)])}
    for(var i=0;i<=40;i++){x=x0+(x1-x0)*i/40;U.push([x,g(x)]);V.unshift([x,4*x])}
    if(x1-x0>.3)h+=a.area(U.concat(V),KY,.35);
    h+=a.line(0,0,100,400,KY,2.8)+a.path(P,MV,2.8);if(Math.abs(s.w-1)>.02)h+=a.path(Q,MV,2).replace('fill="none"','fill="none" stroke-dasharray="7 6"');
    h+=a.at(100,400,'MZ',{a:'end',dy:-12,c:KY,b:1})+a.at(20,350,'MAM',{dx:10,dy:-4,c:MV,b:1});
    h+=a.dot(45,180,S,5)+a.line(45,0,45,180,S,1.1,'3 5')+a.line(E,0,E,4*E,K,1.6)+a.dot(E,4*E,YS,7);
    h+=a.at(Math.max(E,7),0,'hedef: '+n1(E),{a:'middle',dy:-10,b:1,s:f});return h},
  read:function(s){var E=hedef(s.w),T=top(E),d=T-8100;return row(['Düzenleyicinin hedefi: <b>'+n1(E)+' ton</b>','Toplam maliyet: <b>'+n(T,0)+' bin TL</b>'])+row([d<1?'<b>Etkin hedef.</b>':(s.w<1?'Hedef fazla sıkı. ':'Hedef fazla gevşek. ')+'Kayıp: <b>'+n(d,0)+' bin TL</b>'+(T>16200?', hiçbir şey yapmamaktan bile pahalı.':'.')])}})};

D.bolge=function(id){var B=[['Sahil',8,4,KY],['Kasaba',4,4,MV],['Yayla',4,8,'#a87708'],['Bozkır',1,4,YS]];
  function yildiz(b){return 90*b[2]/(b[1]+b[2])}function kayip(b,e){var d=e-yildiz(b);return (b[1]+b[2])/2*d*d}
  Fig(id,{alt:'Dört bölgenin kaybı, ulusal sınıra göre',state:{e:45,g:'d'},size:function(m){return m?[400,470]:[820,540]},panels:function(m,s,z){return one(s.g==='d'?{xm:95,ym:420,xt:[0,15,30,45,60,72,90],yt:[100,200,300,400],xl:'emisyon, E (ton/yıl)',yl:'bin TL/ton'}:{xm:95,ym:5200,xt:[0,15,30,45,60,72,90],yt:[1000,2000,3000,4000,5000],xl:'ulusal sınır (ton/yıl)',yl:'bölgenin kaybı, bin TL/yıl'})(m,s,z)},
  controls:[{k:'g',label:'Görünüm',opts:[['d','Dört denge'],['k','Bölgelerin kaybı']]},{btn:'Kasabanın sayısı: 45',on:function(s,g){g.tween('e',45,500)}},{btn:'En az kayıplı tek sınır',on:function(s,g){g.tween('e',48.6486,500)}}],
  handles:[{k:'e',axis:'x',label:'Ulusal sınır',step:.5,range:[5,90],pos:function(s,A){return [A.a.X(s.e),A.a.Y(0)]},get:function(p,A){return A.a.ix(p.x)},say:function(s){return n1(s.e)+' ton'}}],
  draw:function(s,A){var a=A.a,h=a.frame(),f=A.m?13:16;
    if(s.g==='d'){
      h+=a.line(0,0,52,416,KY,2.4)+a.line(0,0,95,380,KY,2.4)+a.line(0,0,95,95,KY,2.4)+a.line(90,0,0,360,MV,2.4)+a.line(90,0,38,416,MV,2.4);
      h+=a.at(52,416,'8E',{dx:6,dy:4,c:KY,b:1,s:f})+a.at(95,380,'4E',{a:'end',dy:-10,c:KY,b:1,s:f})+a.at(95,95,'E',{a:'end',dy:-9,c:KY,b:1,s:f})+a.at(3,348,'4A',{dx:8,dy:-6,c:MV,b:1,s:f})+a.at(38,416,'8A',{a:'end',dx:-7,dy:4,c:MV,b:1,s:f});
      h+=a.line(s.e,0,s.e,412,K,1.6,'6 5');
      B.forEach(function(b,i){var q=yildiz(b),y=b[1]*q;h+=a.dot(q,y,b[3],7.5)+a.at(q,y,b[0]+' '+n(q,0),[{a:'end',dx:-13,dy:6},{a:'middle',dy:31},{dx:14,dy:9},{dx:8,dy:-14}][i].a||0?Object.assign({c:b[3],b:1,s:f},[{a:'end',dx:-13,dy:6},{a:'middle',dy:31},{},{}][i]):Object.assign({c:b[3],b:1,s:f},[{},{},{dx:14,dy:9},{dx:8,dy:-14}][i]))});
      return h}
    B.forEach(function(b,i){var P=[],x,y;for(x=0;x<=95;x+=.5){y=kayip(b,x);if(y<=5200)P.push([x,y])}h+=a.path(P,b[3],2.6);
      var q=yildiz(b);h+=a.dot(q,0,b[3],5)+a.at(q,0,b[0],{a:'middle',dy:-12-(i%2)*0,c:b[3],b:1,s:f})});
    h+=a.line(s.e,0,s.e,5000,K,1.4,'4 5');B.forEach(function(b){var y=kayip(b,s.e);if(y<=5200)h+=a.dot(s.e,y,b[3],6)});return h},
  read:function(s){var t=0;var L=B.map(function(b){var k=kayip(b,s.e),q=yildiz(b);t+=k;return '<b style="color:'+b[3]+'">'+b[0]+':</b> '+(Math.abs(q-s.e)<.3?'doğru':s.e>q?'fazla gevşek':'fazla sıkı')+', '+n(k,0)});return row(L.slice(0,2))+row(L.slice(2))+row(['Toplam kayıp: <b>'+n(t,0)+' bin TL/yıl</b>'])}})};

D.ceza=function(id){Fig(id,{alt:'Beklenen cezaya göre santrallerin gerçek azaltımı',state:{s:9,p:25,f:720},size:function(m){return m?[400,410]:[820,490]},panels:one({xm:5,ym:21,xt:[],yt:[3,6,9,12,15,18],yl:'azaltım, ton/yıl'}),
  controls:[{k:'s',label:'Standart',opts:[[9,'Standart 9 ton'],[18,'Standart 18 ton']]},{k:'p',label:'Denetlenme olasılığı:',min:0,max:100,step:5,f:function(v){return '%'+v}},{k:'f',label:'Ceza, bin TL/ton:',min:0,max:2160,step:40,f:function(v){return n(v,0)}}],
  draw:function(s,A){var a=A.a,h=a.frame(),w=a.p.w/5*.52,t=s.p/100*s.f;
    C.forEach(function(c,j){var x=a.p.x+a.p.w*(j+.5)/5,q=Math.min(+s.s,t/c),ok=q>=s.s-1e-9,k=ok?YS:KY;
      h+='<rect x="'+(x-w/2)+'" y="'+a.Y(s.s)+'" width="'+w+'" height="'+(a.Y(0)-a.Y(s.s))+'" fill="'+KY+'" fill-opacity=".08"/><rect x="'+(x-w/2)+'" y="'+a.Y(q)+'" width="'+w+'" height="'+(a.Y(0)-a.Y(q))+'" fill="'+k+'" fill-opacity=".78"/>'+a.text(x,a.Y(q)-9,n1(q),{a:'middle',b:1,c:k})+isim(a,x,j,A)});
    return h+a.line(0,s.s,5,s.s,K,1.6,'6 5')},
  read:function(s){var t=s.p/100*s.f,q=C.map(function(c){return Math.min(+s.s,t/c)}),T=0,M=0,u=0;q.forEach(function(v,j){T+=v;M+=C[j]*v*v/2;if(v>=s.s-1e-9)u++});var b=TAM(T);
    return row(['Beklenen ceza: <b>'+n(t,0)+' bin TL/ton</b>','Kurala uyan: <b>'+u+' santral</b>'])+row(['Gerçek azaltım: <b>'+n1(T)+' ton</b> (kural '+n(5*s.s,0)+')','Maliyet: '+n1(M)+' bin TL'])+row([T<.01?'Beklenen ceza yoksa kimse azaltmaz.':M-b<.5?'<b>Bu '+n1(T)+' ton en ucuz yoldan azaltılıyor.</b>':'Aynı '+n1(T)+' ton en az '+n1(b)+' bin TL’ye azaltılabilirdi.'])}})};

D.yontem=function(id){Fig(id,{alt:'4 numaralı santralin yeni yöntemden kazancı',state:{m:'k'},size:function(m){return m?[400,430]:[820,510]},panels:one({xm:19,ym:260,xt:[0,3,6,9,12,15,18],yt:[60,120,180,240],xl:'4 numaranın azaltımı, ton/yıl',yl:'bin TL/ton'}),
  controls:[{k:'m',label:'Kural',opts:[['k','Kural 9 tonda sabit'],['f','Ton başına 180 fiyat'],['s','Kural 12 tona çıkıyor']]}],
  draw:function(s,A){var a=A.a,h=a.frame(),f=A.m?13:16;
    if(s.m==='k')h+=a.area([[0,0],[9,135],[9,108]],YS,.45)+a.line(9,0,9,235,K,1.8,'6 5')+a.at(9,235,'kural: 9 ton',{a:'middle',dy:-8,b:1,s:f});
    if(s.m==='f')h+=a.area([[0,0],[12,180],[15,180]],YS,.45)+a.line(0,180,19,180,K,1.8,'6 5')+a.at(.4,180,'fiyat: 180',{dy:-9,b:1,s:f})+a.dot(12,180,S,5)+a.dot(15,180,YS,6);
    if(s.m==='s')h+=a.area([[0,0],[9,135],[9,108]],YS,.45)+a.area([[9,0],[9,108],[12,144],[12,0]],KY,.35)+a.line(9,0,9,215,S,1.4,'4 5')+a.line(12,0,12,235,K,1.8,'6 5')+a.at(12,235,A.m?'12 ton':'yeni kural: 12 ton',{a:'middle',dy:-8,b:1,s:f});
    h+=a.line(0,0,17,255,S,2.4,'7 6')+a.line(0,0,18.5,222,MV,2.8)+a.at(16.2,243,'eski',{a:'end',dx:-8,dy:2,c:S,b:1,s:f})+a.at(18.5,222,'yeni',{a:'end',dx:4,dy:26,c:MV,b:1,s:f});return h},
  read:function(s){return row([s.m==='k'?'Aynı 9 ton ucuzluyor: 607,5 yerine 486 bin TL.':s.m==='f'?'Santral daha çok azaltıyor: 12 yerine 15 ton.':'Santral daha çok azaltmak zorunda: 607,5 yerine 864 bin TL.'])+row(['Yöntemin santrale yıllık değeri: <b'+(s.m==='s'?' style="color:'+KY+'"':'')+'>'+(s.m==='k'?'121,5':s.m==='f'?'270':'−256,5')+' bin TL</b>'])}})};
window.Komuta=D;
})();
