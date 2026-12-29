/* Bölüm 4: Coase pazarlığı. MF = 10 - Q/150, MM = 1 + Q/300, MZ = Q/300 (Q bin kWh, para bin TL) */
(function(){
var G=Grafik,Fig=G.Fig,n=G.num,K=G.K,S=G.S;
var KY='#b3261e',YS='#2a8c82',MV='#2f5d8a',TU='#c4532f',KYS='#1f6b63';
function row(x){return '<div>'+x.map(function(a){return '<span>'+a+'</span>'}).join('')+'</div>'}
function n1(v){return n(v,1)}
function one(p){return function(m,s,z){var q={x:m?46:62,y:44,w:z[0]-(m?78:100),h:z[1]-(m?104:112)};for(var k in p)q[k]=p[k];q.ylx=m?38:48;return {a:q}}}
function MF(q){return 10-q/150}function MM(q){return 1+q/300}function MSM(q){return 1+q/150}
function KZ(q){return 9*q-q*q/200}function Z(q){return q*q/600}
function ara(a,x0,x1,f,g,c,o){return a.area([[x0,f(x0)],[x1,f(x1)],[x1,g(x1)],[x0,g(x0)]],c,o)}
function harf(a,x,y,s,m){return a.at(x,y,s,{a:'middle',dy:6,b:1,i:1,s:m?19:24})}
var EKS={xm:1200,ym:11,xt:[0,300,675,900,1200],yt:[2,4,6,8,10],xl:'bin kWh/ay, Q',yl:'TL/kWh'};
function tut(r){return {k:'q',axis:'x',label:'Üretim',step:5,range:r,pos:function(s,A){return [A.a.X(s.q),A.a.Y(0)]},get:function(p,A){return A.a.ix(p.x)},say:function(s){return n(s.q,0)+' bin kWh'}}}
function egri(a,m){return a.line(0,10,1200,2,MV,2.8)+a.line(0,1,1200,5,K,2.5)+a.line(0,1,1200,9,KY,2.8)+a.at(1200,2,'MF',{a:'end',dy:22,c:MV,b:1})+a.at(1200,5,'MM',{a:'end',dy:m?33:36,b:1})+a.at(1200,9,'MSM',{a:'end',dy:-10,dx:-6,c:KY,b:1})}
var D={};

D.santral=function(id){Fig(id,{alt:'Hak santrallerdeyken üretim 900’den 675’e inerken a ve b alanları',state:{q:675},size:function(m){return m?[400,450]:[820,560]},panels:one(EKS),
  controls:[{btn:'Pazarlık başlamadan',on:function(s,g){g.tween('q',900,700)}},{btn:'Pazarlığı baştan izle',on:function(s,g){s.q=900;g.go();g.tween('q',675,2200)}}],handles:[tut([300,900])],
  draw:function(s,A){var a=A.a,h=a.frame(),q=s.q,e=Math.max(q,675);
    if(q<900){h+=ara(a,q,900,MF,MM,YS,.3);h+=ara(a,e,900,MSM,MF,'#d19a1c',.42);if(q<675)h+=ara(a,q,675,MF,MSM,KY,.4)}
    h+=egri(a,A.m)+a.line(q,0,q,Math.max(MF(q),MSM(q)),K,1.3,'4 5')+a.dot(900,4,K,5)+a.dot(675,5.5,YS,6);
    if(q<790)h+=harf(a,e+(900-e)*.32,(2*MF(e)+MM(e)*1.6+4*1.1)/4.7,'a',A.m)+harf(a,e+(900-e)*.68,(MSM(e+(900-e)*.68)+MF(e+(900-e)*.68))/2,'b',A.m);return h},
  read:function(s){var q=s.q,a=KZ(900)-KZ(q),x=Z(900)-Z(q),b=x-a;return row(['Santrallerin kaybı: <b>'+n1(a)+'</b>','Kurtulunan zarar: <b>'+n1(x)+'</b>','Toplam kazanç: <b>'+n1(b)+'</b> bin TL'])+row([q===900?'Pazarlık daha başlamadı.':q>675?'Son kWh: mahalleler en çok '+n(q/300)+' TL verir, santraller en az '+n(9-q/100)+' TL ister. Devam ederler.':q===675?'<b>Son kWh’te iki taraf da 2,25 TL diyor. Pazarlık burada biter.</b>':b<0?'Bu anlaşma iki tarafa toplamda zarar ettirir.':'Fazla ileri gidildi. Kırmızı alan, bu yüzden kaybedilen kazançtır.'])}})};

D.kasaba=function(id){Fig(id,{alt:'Hak mahallelerdeyken üretim 0’dan 675’e çıkarken c ve d alanları',state:{q:675},size:function(m){return m?[400,450]:[820,560]},panels:one(EKS),
  controls:[{btn:'Pazarlık başlamadan',on:function(s,g){g.tween('q',0,700)}},{btn:'Pazarlığı baştan izle',on:function(s,g){s.q=0;g.go();g.tween('q',675,2600)}}],handles:[tut([0,900])],
  draw:function(s,A){var a=A.a,h=a.frame(),q=s.q,e=Math.min(q,675);
    if(q>0)h+=ara(a,0,q,MSM,MM,TU,.32)+ara(a,0,e,MF,MSM,YS,.28);if(q>675)h+=ara(a,675,q,MSM,MF,KY,.4);
    h+=egri(a,A.m)+a.line(q,0,q,Math.max(MF(q),MSM(q)),K,1.3,'4 5')+a.dot(675,5.5,YS,6);
    if(q>330)h+=harf(a,e*.8,(MSM(e*.8)+MM(e*.8))/2,'c',A.m)+harf(a,e*.33,(MF(e*.33)+MSM(e*.33))/2,'d',A.m);return h},
  read:function(s){var q=s.q,k=KZ(q),z=Z(q);return row(['Santrallerin kazancı: <b>'+n1(k)+'</b>','Mahallelerin zararı: <b>'+n1(z)+'</b>','Toplam kazanç: <b>'+n1(k-z)+'</b> bin TL'])+row([q===0?'Pazarlık daha başlamadı.':q<675?'Son kWh: santraller en çok '+n(9-q/100)+' TL verir, mahalleler en az '+n(q/300)+' TL ister. Devam ederler.':q===675?'<b>Son kWh’te iki taraf da 2,25 TL diyor. Pazarlık burada biter.</b>':'Fazla ileri gidildi. Santraller bu kWh’lerin zararını karşılayamaz.'])}})};

D.odeme=function(id){var L={s:[253.125,590.625],m:[759.375,3796.875]};
  function sonuc(s){var t=s.t;return s.h==='s'?{S:t-253.125,M:590.625-t,ds:3796.875+t,dm:-759.375-t}:{S:3796.875-t,M:t-759.375,ds:3796.875-t,dm:t-759.375}}
  Fig(id,{alt:'Ödeme iki sınır arasında değişirken tarafların kazancı',state:{h:'s',t:420},size:function(m){return m?[400,250]:[820,270]},
  panels:function(m,s,z){var u=s.h==='s'?700:4200;return {a:{x:m?20:40,y:44,w:z[0]-(m?52:84),h:z[1]-(m?104:112),xm:u,ym:1,xt:s.h==='s'?[0,200,400,600]:[0,1000,2000,3000,4000],yt:[],xl:'ödeme, bin TL/ay'}}},
  controls:[{k:'h',label:'Hak kimde?',opts:[['s','Hak santrallerde'],['m','Hak mahallelerde']],on:function(s){s.t=s.h==='s'?420:2280}}],
  handles:[{k:'t',axis:'x',label:'Ödeme',step:5,range:function(s){return s.h==='s'?[255,590]:[760,3795]},pos:function(s,A){return [A.a.X(s.t),A.a.Y(0)]},get:function(p,A){return A.a.ix(p.x)},say:function(s){return n(s.t,0)+' bin TL'}}],
  draw:function(s,A){var a=A.a,p=a.p,l=L[s.h],y=p.y+p.h*.3,H=p.h*.42,X=a.X,sant=s.h==='s',c1=sant?MV:TU,c2=sant?TU:MV;
    var h='<path d="M'+p.x+' '+(p.y+p.h)+'H'+(p.x+p.w+12)+'" stroke="'+K+'" stroke-width="1.3"/>';
    p.xt.forEach(function(v){h+='<line x1="'+X(v)+'" x2="'+X(v)+'" y1="'+(p.y+p.h)+'" y2="'+(p.y+p.h+5)+'" stroke="'+K+'"/>'+a.text(X(v),p.y+p.h+(A.m?20:23),n(v,0),{a:'middle',c:S,s:A.m?13:15})});
    h+=a.text(p.x+p.w+12,p.y+p.h+(A.m?41:48),p.xl,{a:'end'});
    h+='<rect x="'+X(l[0])+'" y="'+y+'" width="'+(X(s.t)-X(l[0]))+'" height="'+H+'" fill="'+c1+'" fill-opacity=".75"/><rect x="'+X(s.t)+'" y="'+y+'" width="'+(X(l[1])-X(s.t))+'" height="'+H+'" fill="'+c2+'" fill-opacity=".75"/>';
    h+='<line x1="'+X(s.t)+'" x2="'+X(s.t)+'" y1="'+(y-8)+'" y2="'+(p.y+p.h)+'" stroke="'+K+'" stroke-width="1.6"/>';
    h+=a.text(X(l[0]),y-12,(A.m?'en düşük ':'en düşük teklif: ')+n1(l[0]),{a:sant&&A.m?'middle':sant?'end':'start',s:A.m?13.5:16})+a.text(X(l[1]),y-12,(A.m?'en yüksek ':'en yüksek teklif: ')+n1(l[1]),{a:A.m?'end':'middle',dx:0,s:A.m?13.5:16});return h},
  read:function(s){var r=sonuc(s);return row(['<i style="display:inline-block;width:.8em;height:.8em;background:'+MV+';margin-right:.4em"></i>Santrallerin kazancı: <b>'+n1(r.S)+'</b>','<i style="display:inline-block;width:.8em;height:.8em;background:'+TU+';margin-right:.4em"></i>Mahallelerin kazancı: <b>'+n1(r.M)+'</b> bin TL'])+row(['Ay sonunda santraller: <b>'+n1(r.ds)+'</b>','mahalleler: <b>'+n1(r.dm)+'</b>','üretim: <b>675</b>'])}})};

D.bilgi=function(id){function e(t,r){return t<253.1?0:t<450?r*(590.625-t):590.625-t}
  Fig(id,{alt:'Mahallelerin ortalama kazancı, teklife ve olasılığa göre',state:{t:200,r:.5},size:function(m){return m?[400,420]:[820,480]},panels:one({xm:650,ym:350,xt:[0,100,200,300,400,500,600],yt:[100,200,300],xl:'teklif, bin TL',yl:'ortalama kazanç, bin TL'}),
  controls:[{k:'r',label:'Kaybın düşük olma olasılığı, ρ:',min:0,max:1,step:.05,f:function(v){return n(v)}}],
  handles:[{k:'t',axis:'x',label:'Teklif',step:1,range:[0,590],pos:function(s,A){return [A.a.X(s.t),A.a.Y(0)]},get:function(p,A){var v=A.a.ix(p.x);return Math.abs(v-253.5)<7?254:Math.abs(v-450)<7?450:v},say:function(s){return n(s.t,0)+' bin TL'}}],
  draw:function(s,A){var a=A.a,h=a.frame(),r=s.r,p1=r*337.5,y=e(s.t,r),low=p1>140.625;
    h+=a.line(0,0,253.1,0,YS,3.4)+a.line(253.1,p1,450,r*140.625,YS,3.4)+a.line(450,140.625,590.6,0,YS,3.4)+a.line(253.1,0,253.1,p1,YS,1.2,'3 5')+a.line(450,r*140.625,450,140.625,YS,1.2,'3 5');
    h+=a.dot(253.1,p1,low?KY:S,low?7:5)+a.dot(450,140.625,low?S:KY,low?5:7);
    h+=a.at(253.1,p1,n1(p1),{a:'end',dx:-11,dy:p1<25?-10:5,b:low,c:low?KY:S})+a.at(450,140.625,'140,6',{dx:11,dy:-4,b:!low,c:low?S:KY});
    h+=a.line(s.t,0,s.t,y,K,1.3,'4 5')+'<circle cx="'+a.X(s.t)+'" cy="'+a.Y(y)+'" r="6" fill="#fff" stroke="'+K+'" stroke-width="2"/>';return h},
  read:function(s){var t=s.t,r=s.r,L=r*337.5>140.625;return row(['Teklif: <b>'+n(t,0)+' bin TL</b>','Ortalama kazanç: <b>'+n1(e(t,r))+' bin TL</b>'])+row([t<253.1?'Santraller bu teklifi her durumda reddeder.':t<450?'Santraller yalnızca kayıpları düşükse kabul eder: olasılık '+n(r)+'.':'Santraller her durumda kabul eder.'])+row(['En iyi teklif: <b>'+(L?'253,1</b>. Pazarlık '+n(1-r)+' olasılıkla başarısız olur.':'450</b>. Pazarlık her zaman başarılı olur.')])}})};

D.masraf=function(id){var V={k:{q:675,w:3037.5,p:2700},b:{q:300,w:1350,p:-4050}};
  Fig(id,{alt:'İşlem maliyeti arttıkça iki hak durumunda refah',state:{z:'k',m:1000},size:function(m){return m?[400,450]:[820,520]},
  panels:function(m,s,z){var b=s.z==='b';return one(b?{xm:6000,y0:-4500,ym:2000,xt:[0,2000,4000,6000],yt:[-4000,-2000,0,2000],xl:'işlem maliyeti, bin TL/ay',yl:'refah, bin TL/ay'}:{xm:4000,y0:-200,ym:3400,xt:[0,1000,2000,3000,4000],yt:[0,1000,2000,3000],xl:'işlem maliyeti, bin TL/ay',yl:'refah, bin TL/ay'})(m,s,z)},
  controls:[{k:'z',label:'Zarar',opts:[['k','Kasabanın dumanı (MZ = Q/300)'],['b','Daha zararlı duman (MZ = Q/50)']],on:function(s){s.m=s.z==='k'?1000:2000}}],
  handles:[{k:'m',axis:'x',label:'İşlem maliyeti',step:50,range:function(s){return [0,s.z==='k'?3900:5900]},pos:function(s,A){return [A.a.X(s.m),A.a.Y(A.a.p.y0)]},get:function(p,A){return A.a.ix(p.x)},say:function(s){return n(s.m,0)+' bin TL'}}],
  draw:function(s,A){var a=A.a,v=V[s.z],b=v.w-v.p,d=v.w,x=a.p.xm,h=a.frame(),k=s.z==='k',f=A.m?13.5:16;
    h+=a.line(0,0,x,0,K,1);
    h+=a.path([[0,v.w+(k?14:22)],[b,v.p+(k?14:22)],[x,v.p+(k?14:22)]],MV,3)+a.path([[0,v.w-(k?14:22)],[d,0],[x,0]],TU,3);
    h+=k?a.at(x,2700,'hak santrallerde',{a:'end',dy:-12,c:MV,b:1,s:f})+a.at(2000,1037,'hak mahallelerde',{dx:12,dy:-6,c:TU,b:1,s:f}):a.at(3200,-1850,'hak santrallerde',{dx:12,dy:-6,c:MV,b:1,s:f})+a.at(x,0,'hak mahallelerde',{a:'end',dy:-12,c:TU,b:1,s:f});
    var w1=Math.max(v.w-s.m,v.p),w2=Math.max(v.w-s.m,0);h+=a.line(s.m,a.p.y0,s.m,Math.max(w1,w2),K,1.3,'4 5')+a.dot(s.m,w1,MV,6)+a.dot(s.m,w2,TU,6);return h},
  read:function(s){var v=V[s.z],o=function(g,q0,w0){return s.m<g?'anlaşırlar, üretim '+v.q+', refah <b>'+n1(v.w-s.m)+'</b>':s.m===g?'anlaşmak ile anlaşmamak aynı, refah <b>'+n1(w0)+'</b>':'anlaşma yok, üretim '+q0+', refah <b>'+n1(w0)+'</b>'};
    return row(['İşlem maliyeti: <b>'+n(s.m,0)+' bin TL</b>'])+row(['<b style="color:'+MV+'">Hak santrallerde:</b> '+o(v.w-v.p,900,v.p)])+row(['<b style="color:'+TU+'">Hak mahallelerde:</b> '+o(v.w,0,0)])}})};

D.bes=function(id){var H=['Tepe','Çarşı','İstasyon','Okul','Aşağı Mahalle'];
  function pay(s){var t=0;for(var i=0;i<5;i++)if(s['m'+i])t+=(i+1)/15;return t}
  Fig(id,{alt:'Pazarlığa katılan mahallelerin toplam zararı ve anlaşılan üretim',state:{m0:false,m1:false,m2:false,m3:false,m4:true},size:function(m){return m?[400,420]:[820,500]},panels:one({xm:1000,ym:10,xt:[0,300,675,900],yt:[3,6,9],xl:'bin kWh/ay, Q',yl:'TL/kWh'}),
  controls:[{label:'Pazarlığa katılan mahalleler',tog:H.map(function(x,i){return ['m'+i,x]})},{btn:'Hepsi katılsın',on:function(s,g){for(var i=0;i<5;i++)s['m'+i]=true;g.go()}}],
  draw:function(s,A){var a=A.a,h=a.frame(),r=pay(s),q=2700/(3+r),f=function(x){return 9-x/100},z=function(x){return r*x/300},Zt=function(x){return x/300};
    if(q<900)h+=a.area([[q,f(q)],[900,z(900)],[900,0]],YS,.3);if(q>675)h+=a.area([[675,2.25],[q,Zt(q)],[q,f(q)]],KY,.4);
    h+=a.line(0,9,900,0,MV,2.8)+a.line(0,0,1000,Zt(1000),KY,2.4,'7 6')+(r?a.line(0,0,1000,z(1000),YS,3):'');
    h+=a.at(300,6,A.m?'santrallerin kaybı, MK':'santrallerin kaybı, MK',{dx:10,dy:-6,c:MV,b:1})+a.at(500,Zt(500),A.m?'bütün zarar':'bütün mahallelerin zararı, MZ',{a:'end',dx:-8,dy:-10,c:KY,b:1,s:A.m?13.5:16});
    if(r&&r<.99)h+=a.at(A.m?480:560,z(A.m?480:560),'katılanların zararı',{a:'middle',dy:r<.45?-8:22,c:KYS,b:1,s:A.m?13.5:16});
    h+=a.dot(675,2.25,K,4.5)+a.line(q,0,q,f(q),K,1.4,'4 5')+a.dot(q,f(q),YS,7)+a.at(q,f(q),n(q,0),{a:'middle',dy:-13,b:1});return h},
  read:function(s){var r=pay(s),q=2700/(3+r),W=9*q-q*q/150,hep=r>.99;return row(['Anlaşılan üretim: <b>'+n(q,0)+' bin kWh</b>','Kaybedilen kazanç: <b>'+n1(3037.5-W)+' bin TL</b>'])+row([!r?'Kimse katılmıyor, üretim piyasadaki gibi kalır.':hep?'<b>Bütün zarar masada. Üretim etkin.</b>':'Katılmayan mahalleler hiçbir şey ödemeden '+n1((1-r)*(Z(900)-Z(q)))+' bin TL’lik zarardan kurtulur.'])}})};
window.Coase=D;
})();
