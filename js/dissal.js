/* Bölüm 3: Dışsallıklar. MF = 10 - Q/150, MM = 1 + Q/300 (Q bin kWh) */
(function(){
var G=Grafik,Fig=G.Fig,n=G.num,t=G.t,tex=G.tex,K=G.K,S=G.S;
var KY='#b3261e',YS='#2a8c82',MV='#2f5d8a',TU='#c4532f';
function row(x){return '<div>'+x.map(function(a){return '<span>'+a+'</span>'}).join('')+'</div>'}
function one(p){return function(m,s,z){var q={x:m?46:62,y:44,w:z[0]-(m?78:100),h:z[1]-(m?104:112)};for(var k in p)q[k]=p[k];q.ylx=m?38:48;return {a:q}}}
function MF(q){return 10-q/150}function MM(q){return 1+q/300}
var EKS={xm:1500,ym:11,xt:[0,300,600,900,1200,1500],yt:[2,4,6,8,10],xl:'bin kWh/ay, Q',yl:'TL/kWh'};
function tutQ(k){return {k:'q',axis:'x',label:'Üretim',step:10,range:[0,k||1400],pos:function(s,A){return [A.a.X(s.q),A.a.Y(A.a.p.y0||0)]},get:function(p,A){return A.a.ix(p.x)},say:function(s){return n(s.q,0)+' bin kWh'}}}
/* iki eğri arasındaki alan: a'dan b'ye, f üstte, g altta */
function ara(a,x0,x1,f,g,c,o){var P=[],i,N=24;for(i=0;i<=N;i++){var x=x0+(x1-x0)*i/N;P.push([x,f(x)])}for(i=N;i>=0;i--){var y=x0+(x1-x0)*i/N;P.push([y,g(y)])}return a.area(P,c,o)}
var D={};

D.sinif=function(id){
  var M=[['Santralin dumanı mahalledeki çocukları öksürtüyor.',-1,'Santral bu zararı ödemez ve hesabına katmaz.'],
  ['Kasabaya yeni bir fabrika geldi. Elektriğe talep arttı ve faturanız yükseldi.',0,'Etki size fiyat yoluyla ulaşıyor. Sizin fazladan ödediğiniz parayı santral kazanıyor.'],
  ['Arıcının arıları komşu bahçedeki badem ağaçlarını tozlaştırıyor.',1,'Bahçe sahibi daha çok badem topluyor, ama arıcıya bunun için para ödemiyor.'],
  ['Üst kat komşunuz gece yarısı matkap çalıştırıyor.',-1,'Uykunuz bozuluyor ve komşunuz bunun için size bir şey ödemiyor.'],
  ['Karşıya yeni bir bakkal açıldı. Eski bakkalın müşterisi azaldı.',0,'Eski bakkal zarar ediyor, ama bu zarar rekabetle ve fiyatla ortaya çıkıyor. Müşteriler ise kazanıyor.'],
  ['İş arkadaşınız grip aşısı oldu. Size hastalık bulaştırma olasılığı azaldı.',1,'Arkadaşınız aşıya karar verirken sizin kazancınızı büyük olasılıkla hesaba katmadı.'],
  ['Bayram günü yola çıkan her araç, arkasındaki araçları yavaşlatıyor.',-1,'Sürücü kendi kaybettiği zamanı düşünür, diğerlerine kaybettirdiği zamanı düşünmez.'],
  ['Santral, ürünü zarar gören çiftçiye anlaştıkları gibi zararının tamamını ödüyor.',0,'Çiftçi yine zarar görüyor, ama santral bu zararı artık kendi maliyeti olarak hesaba katıyor.']];
  var L={'-1':'Negatif dışsallık','0':'Dışsallık değil','1':'Pozitif dışsallık'},k=0,c=null,el=document.getElementById(id);el.className='grafik';
  function go(){var m=M[k],ok=c===m[1];
    el.innerHTML='<p class="mal">'+m[0]+'</p><div class="kumanda"><div class="grup" role="group" aria-label="Cevabınız">'+[-1,0,1].map(function(v){return '<button type="button" data-v="'+v+'" aria-pressed="'+(c===v)+'">'+L[v]+'</button>'}).join('')+'</div></div><div class="okuma" aria-live="polite"><div>'+(c===null?'Bir cevap seçin.':ok?'<b>Doğru.</b>&nbsp;'+m[2]:'Bu cevap doğru değil. Şunu sorun: bu etki, kararı veren kişinin hesabına giriyor mu?')+'</div></div><div class="kumanda"><button type="button" data-n="1">Sıradaki durum ('+(k+1)+'/'+M.length+')</button></div>';
    el.querySelectorAll('[data-v]').forEach(function(b){b.onclick=function(){c=+b.dataset.v;go();el.querySelector('[data-v="'+c+'"]').focus()}});
    el.querySelector('[data-n]').onclick=function(){k=(k+1)%M.length;c=null;go();el.querySelector('[data-n]').focus()}}
  go()};

D.mahalle=function(id){var C=['#d9d3c3','#c9b98f','#d19a1c','#c4532f','#7d2f1c'],H=['Tepe','Çarşı','İstasyon','Okul','Aşağı Mahalle'],TX=[K,K,K,'#fff','#fff'];
  Fig(id,{alt:'Beş mahallenin kWh başına zararı üst üste toplanıyor',state:{q:900},size:function(m){return m?[400,400]:[820,480]},
  panels:one({xm:1500,ym:1.75,xt:[0,300,600,900,1200,1500],yt:[.5,1,1.5],xl:'bin kWh/ay, Q',yl:'TL/kWh'}),handles:[tutQ()],
  draw:function(s,A){var a=A.a,h=a.frame(),y=0,i;for(i=0;i<5;i++){var z=(i+1)/10,Y=a.Y(y+z),B=a.Y(y)-Y,w=a.X(s.q)-a.X(0);
      h+='<rect x="'+a.X(0)+'" y="'+Y+'" width="'+w+'" height="'+B+'" fill="'+C[i]+'" stroke="#fff" stroke-width="1"/>';
      if(w>(A.m?150:260)&&B>17)h+='<text x="'+(a.X(0)+10)+'" y="'+(Y+B/2+5)+'" font-size="'+(A.m?13:16)+'" fill="'+TX[i]+'">'+H[i]+(A.m?': ':' mahallesi: ').replace(' mahallesi',i>3?'':' mahallesi')+n(z*s.q,0)+' bin TL</text>';y+=z}
    return h+a.line(0,1.5,1500,1.5,KY,2.6)+a.at(1500,1.5,'MZ = 1,5',{a:'end',dy:-9,c:KY,b:1})},
  read:function(s){return row([tex('Z='+t(1.5)+'\\times '+t(s.q,0)+'='+t(1.5*s.q,0)+'\\ \\text{bin TL/ay}')])+row(['Boyalı alanın tamamı, beş mahallenin bir ayda gördüğü toplam zarardır.'])}})};

D.sosyal=function(id){function o(s){return Math.max(0,900-100*s.z)}
  Fig(id,{alt:'Özel ve sosyal marjinal maliyet, piyasa üretimi, en iyi üretim ve refah kaybı',state:{z:1.5,q:900},size:function(m){return m?[400,430]:[820,540]},panels:one(EKS),
  controls:[{btn:'Piyasanın seçimi',on:function(s,g){g.tween('q',900,600)}},{btn:'En iyi üretim',on:function(s,g){g.tween('q',o(s),600)}},{btn:'Santralleri kapat',on:function(s,g){g.tween('q',0,600)}}],
  handles:[tutQ(),{k:'z',axis:'y',label:'kWh başına zarar',step:.1,range:[0,4],pos:function(s,A){return [A.a.X(150),A.a.Y(1.5+s.z)]},get:function(p,A){return A.a.iy(p.y)-1.5},say:function(s){return n(s.z)+' TL'}}],
  draw:function(s,A){var a=A.a,h=a.frame(),q=o(s),so=function(x){return MM(x)+s.z},e=Math.min(s.q,q);
    h+=ara(a,0,e,MF,so,YS,.18);
    if(s.q>q)h+=ara(a,q,s.q,so,MF,KY,.42);else if(s.q<q)h+=ara(a,s.q,q,MF,so,KY,.42);
    h+=a.line(0,10,1500,0,MV,2.8)+a.line(0,1,1500,6,K,2.6)+(s.z?a.line(0,1+s.z,1500,6+s.z,KY,2.8):'');
    h+=a.at(1500,1.25,'MF',{a:'end',c:MV,b:1})+a.at(1500,6,'MM',{a:'end',dy:34,b:1})+(s.z>.4?a.at(1500,6+s.z,'MSM',{a:'end',dy:-10,c:KY,b:1}):'');
    h+=a.line(900,0,900,4,K,1.2,'4 5')+a.dot(900,4,K,5)+a.at(900,4,'piyasa',{dx:9,dy:5,s:A.m?13:16});
    if(s.z)h+=a.line(q,0,q,MF(q),YS,1.4,'4 5')+a.dot(q,MF(q),YS,6)+a.at(q,MF(q),'en iyi',{a:'middle',dy:-14,c:'#1f6b63',b:1,s:A.m?13:16});return h},
  read:function(s){var q=o(s),L=(s.q-q)*(s.q-q)/200;return row(['kWh başına zarar: <b>'+n(s.z)+' TL</b>','En iyi üretim: <b>'+n(q,0)+' bin kWh</b>'])+row(['Şimdiki üretim: '+n(s.q,0)+' bin kWh','Refah kaybı: <b>'+n(L,1)+' bin TL</b>'])}})};

D.refah=function(id){function W(q,z){return (9-z)*q-q*q/200}
  Fig(id,{alt:'Kasabanın toplam refahı üretime göre',state:{z:1.5,q:900},size:function(m){return m?[400,420]:[820,500]},panels:one({xm:1300,y0:-2000,ym:4500,xt:[0,300,600,900,1200],yt:[-2000,0,2000,4000],xl:'bin kWh/ay, Q',yl:'refah, bin TL/ay'}),
  controls:[{k:'z',label:'kWh başına zarar:',min:0,max:10,step:.5,f:function(v){return n(v)+' TL'}}],handles:[tutQ(1200)],
  draw:function(s,A){var a=A.a,h=a.frame(),P=[],R=[],q,b=Math.max(0,900-100*s.z);for(q=0;q<=1300;q+=10){if(W(q,s.z)>=-2000)P.push([q,W(q,s.z)]);R.push([q,W(q,0)])}
    h+=a.line(0,0,1300,0,K,1)+a.path(R,'#c9c4b8',2)+a.at(450,W(450,0),'zarar olmasaydı',{a:'end',dx:-10,dy:-10,c:S,s:A.m?13:16})+(s.z?a.path(P,KY,3):'');
    if(W(900,s.z)>=-2000)h+=a.dot(900,W(900,s.z),K,5)+a.at(900,W(900,s.z),'piyasa',{dx:9,dy:-7,s:A.m?13:16});
    h+=a.dot(b,W(b,s.z),YS,7)+a.at(b,W(b,s.z),'en iyi',{a:b<100?'start':'middle',dy:-14,dx:b<100?10:0,c:'#1f6b63',b:1,s:A.m?13:16});
    if(W(s.q,s.z)>=-2000)h+=a.line(s.q,-2000,s.q,W(s.q,s.z),K,1.2,'4 5')+'<circle cx="'+a.X(s.q)+'" cy="'+a.Y(W(s.q,s.z))+'" r="6" fill="#fff" stroke="'+K+'" stroke-width="2"/>';return h},
  read:function(s){var w=W(900,s.z),b=Math.max(0,900-100*s.z);return row(['Seçtiğiniz üretimde refah: <b>'+n(W(s.q,s.z),0)+' bin TL</b>','En iyi üretimde: <b>'+n(W(b,s.z),0)+' bin TL</b>'])+row([b===0?'<b>Bu zararda santralleri kapatmak en iyisidir.</b>':w<0?'Hiçbir şey yapmamak kapatmaktan kötü. Ama en iyisi üretimi '+n(b,0)+' bin kWh’e indirmek.':w===0?'Hiçbir şey yapmamak ile kapatmak aynı refahı verir. En iyisi üretimi '+n(b,0)+' bin kWh’e indirmek.':'Santralleri kapatmak, hiçbir şey yapmamaktan daha kötü.'])}})};

D.artan=function(id){Fig(id,{alt:'Sabit ve artan marjinal zarar',state:{m:'a',q:900},size:function(m){return m?[400,430]:[820,540]},panels:one(EKS),
  controls:[{k:'m',label:'Zararın türü',opts:[['s','Sabit zarar'],['a','Artan zarar']]}],handles:[tutQ()],
  draw:function(s,A){var a=A.a,h=a.frame(),r=s.m==='a',z=function(x){return r?x/300:1.5},so=function(x){return MM(x)+z(x)},q=r?675:750;
    if(s.q>q)h+=ara(a,q,s.q,so,MF,KY,.42);else h+=ara(a,s.q,q,MF,so,KY,.42);
    h+=ara(a,0,s.q,z,function(){return 0},TU,.16)+a.line(0,10,1500,0,MV,2.8)+a.line(0,1,1500,6,K,2.4)+a.line(0,z(0),1500,z(1500),TU,2)+(r?a.line(0,1,1500,11,KY,2.8):a.line(0,2.5,1500,7.5,KY,2.8));
    h+=a.at(1500,1.05,'MF',{a:'end',dy:r?0:-10,c:MV,b:1})+a.at(1500,6,'MM',{a:'end',dy:r?-10:24,b:1})+a.at(1380,so(1380),'MSM',{a:'end',dx:-6,dy:-10,c:KY,b:1})+a.at(1250,z(1250),'MZ',{a:'end',dy:r?22:-8,c:TU,b:1});
    h+=a.dot(900,4,K,5)+a.line(q,0,q,MF(q),YS,1.4,'4 5')+a.dot(q,MF(q),YS,6)+a.at(q,MF(q),'en iyi: '+q,{a:'middle',dy:-14,c:'#1f6b63',b:1,s:A.m?13:16});return h},
  read:function(s){var r=s.m==='a',z=r?s.q/300:1.5,Z=r?s.q*s.q/600:1.5*s.q,L=r?(s.q-675)*(s.q-675)/150:(s.q-750)*(s.q-750)/200;return row(['Son kWh’in zararı: <b>'+n(z)+' TL</b>','Toplam zarar: '+n(Z,0)+' bin TL'])+row(['Refah kaybı: <b>'+n(L,1)+' bin TL</b>'])}})};

D.kirli=function(id){var d=[20,40,60,80,100];
  function hes(s){var T=s.kt,R=s.kd,Q=T+R,tf=10*Q-Q*Q/300,tm=T+T*T/240+R+R*R/360;return {Q:Q,Z:2.5*R,W:tf-tm-2.5*R}}
  function ayar(a,b){return function(s,g){s.kd=a;s.kt=b;g.go()}}
  Fig(id,{alt:'Üç temiz ve iki kirli santralin üretimi',state:{kd:540,kt:360},size:function(m){return m?[400,360]:[820,430]},panels:one({xm:5,ym:330,xt:[],yt:[100,200,300],yl:'üretim, bin kWh/ay'}),
  controls:[{btn:'Piyasanın seçimi',on:ayar(540,360)},{btn:'Herkes aynı oranda azaltsın',on:ayar(450,300)},{btn:'En iyi üretim',on:ayar(270,480)},{k:'kd',label:'Kirli iki santral:',min:0,max:600,step:10,f:function(v){return n(v,0)}},{k:'kt',label:'Temiz üç santral:',min:0,max:600,step:10,f:function(v){return n(v,0)}}],
  draw:function(s,A){var a=A.a,h=a.frame(),w=a.p.w/5;d.forEach(function(v,i){var r=i>2,q=r?s.kd*v/180:s.kt*v/120,x=a.p.x+w*i+w*.18,y=a.Y(Math.min(330,q)),m=a.Y(3*v);
      h+='<rect x="'+x+'" y="'+y+'" width="'+w*.64+'" height="'+(a.Y(0)-y)+'" fill="'+(r?'#7a6a60':YS)+'"/><line x1="'+(x-5)+'" x2="'+(x+w*.64+5)+'" y1="'+m+'" y2="'+m+'" stroke="'+K+'" stroke-width="1.8" stroke-dasharray="5 4"/>'+a.text(x+w*.32,Math.min(y,m)-8,n(q,0),{a:'middle',b:1})+a.text(x+w*.32,a.Y(0)+(A.m?20:23),(A.m?'':'Santral ')+(i+1),{a:'middle'})+a.text(x+w*.32,a.Y(0)+(A.m?37:43),r?'kirli':'temiz',{a:'middle',c:r?'#6b4a3a':'#1f6b63',s:A.m?13:16})});return h},
  read:function(s){var r=hes(s);return row(['Toplam üretim: '+n(r.Q,0)+' bin kWh','Toplam zarar: <b>'+n(r.Z,0)+' bin TL</b>'])+row(['Refah: '+n(r.W,1)+' bin TL','Refah kaybı: <b>'+n(3037.5-r.W,1)+' bin TL</b>'])+row(['Kesikli çizgiler piyasanın seçtiği üretimi gösterir.'])}})};

D.ari=function(id){Fig(id,{alt:'Arıcının kovan sayısı, özel ve sosyal marjinal fayda',state:{q:150},size:function(m){return m?[400,420]:[820,500]},panels:one({xm:300,ym:7000,xt:[0,50,100,150,200,250,300],yt:[1000,2000,3000,4000,5000,6000,7000],xl:'kovan sayısı, K',yl:'TL/kovan'}),
  handles:[{k:'q',axis:'x',label:'Kovan sayısı',step:5,range:[0,260],pos:function(s,A){return [A.a.X(s.q),A.a.Y(0)]},get:function(p,A){return A.a.ix(p.x)},say:function(s){return n(s.q,0)+' kovan'}}],
  draw:function(s,A){var a=A.a,h=a.frame(),mm=function(x){return 1500+20*x},u=function(){return 5500};
    h+=ara(a,0,Math.min(s.q,200),u,mm,YS,.16);h+=s.q<200?ara(a,s.q,200,u,mm,KY,.42):ara(a,200,s.q,mm,u,KY,.42);
    h+=a.line(0,1500,270,6900,K,2.6)+a.line(0,4500,300,4500,MV,2.8)+a.line(0,5500,300,5500,YS,2.8);
    h+=a.at(300,4500,A.m?'özel fayda':'özel marjinal fayda',{a:'end',dy:20,c:MV,b:1})+a.at(4,5500,A.m?'sosyal fayda':'sosyal marjinal fayda',{dy:-9,c:'#1f6b63',b:1})+a.at(A.m?100:55,2600,'marjinal maliyet',{dx:12,dy:A.m?22:14,b:1});
    h+=a.line(150,0,150,4500,K,1.2,'4 5')+a.dot(150,4500,K,5)+a.line(200,0,200,5500,YS,1.3,'4 5')+a.dot(200,5500,YS,6);return h},
  read:function(s){return row(['Kovan sayısı: <b>'+n(s.q,0)+'</b>','Bahçenin kazancı: '+n(1000*s.q,0)+' TL','Refah kaybı: <b>'+n(10*(s.q-200)*(s.q-200),0)+' TL</b>'])+row([s.q===150?'Arıcının kendi hesabına göre en iyisi budur.':s.q===200?'<b>İki tarafın toplam kazancı burada en yüksektir.</b>':'Arıcı 150 kovan seçer. En iyi sayı 200 kovandır.'])}})};

D.trafik=function(id){Fig(id,{alt:'Kısa yoldaki araç sayısı arttıkça yolculuk süresi',state:{q:4000},size:function(m){return m?[400,430]:[820,520]},panels:one({xm:5000,ym:115,xt:[0,1000,2000,3000,4000,5000],yt:[20,40,60,80,100],xl:'kısa yoldaki araç, N',yl:'dakika'}),
  controls:[{btn:'Herkes kendi hesabını yapsın',on:function(s,g){g.tween('q',4000,600)}},{btn:'Toplam süre en az olsun',on:function(s,g){g.tween('q',2000,600)}}],
  handles:[{k:'q',axis:'x',label:'Kısa yoldaki araç sayısı',step:50,range:[0,4600],pos:function(s,A){return [A.a.X(s.q),A.a.Y(0)]},get:function(p,A){return A.a.ix(p.x)},say:function(s){return n(s.q,0)+' araç'}}],
  draw:function(s,A){var a=A.a,h=a.frame(),q=s.q,o=20+q/100,m=20+q/50,w=A.m?15:20;
    h+=a.line(0,60,5000,60,YS,2.6)+a.line(0,20,5000,70,K,2.6)+a.line(0,20,4700,114,KY,2.8);
    h+=a.at(60,60,'uzun yol: 60 dk',{dy:-9,c:'#1f6b63',b:1})+a.at(A.m?2900:5000,A.m?40:56,'kendi süresi',{a:'end',dy:A.m?18:22,b:1})+a.at(3600,92,A.m?'gerçek süre':'diğerlerine kaybettirdiği dâhil',{a:'end',dx:-14,dy:-6,c:KY,b:1});
    h+='<rect x="'+(a.X(q)-w/2)+'" y="'+a.Y(o)+'" width="'+w+'" height="'+(a.Y(0)-a.Y(o))+'" fill="'+K+'" fill-opacity=".75"/><rect x="'+(a.X(q)-w/2)+'" y="'+a.Y(m)+'" width="'+w+'" height="'+(a.Y(o)-a.Y(m))+'" fill="'+KY+'" fill-opacity=".8"/>';return h},
  read:function(s){var q=s.q,T=q*(20+q/100)+(5000-q)*60;return row(['Son sürücünün kendi süresi: <b>'+n(20+q/100,0)+' dk</b>','Diğerlerine kaybettirdiği: <b>'+n(q/100,0)+' dk</b>'])+row(['5000 sürücünün toplam süresi: <b>'+n(T,0)+' dk</b>'])}})};

D.komur=function(id){Fig(id,{alt:'2019 yılında elektriğin toptan fiyatı ve kömürün kWh başına sağlık zararı',state:{h:0},size:function(m){return m?[400,400]:[820,460]},panels:one({xm:2,ym:.8,xt:[],yt:[.2,.4,.6,.8],yl:'TL/kWh, 2019'}),
  controls:[{k:'h',label:'Tahmin',opts:[[0,'Düşük tahmin'],[1,'Yüksek tahmin']]}],
  draw:function(s,A){var a=A.a,h=a.frame(),z=s.h?.475:.231,w=a.p.w,b=w*.26,x1=a.p.x+w*.12,x2=a.p.x+w*.6,r=function(x,y0,y1,c){return '<rect x="'+x+'" y="'+a.Y(y1)+'" width="'+b+'" height="'+(a.Y(y0)-a.Y(y1))+'" fill="'+c+'"/>'};
    h+=r(x1,0,.26,MV)+r(x2,0,z,KY);
    h+=a.text(x1+b/2,a.Y(.26)-9,'0,26',{a:'middle',b:1})+a.text(x2+b/2,a.Y(z)-9,n(z),{a:'middle',b:1,c:KY});
    h+=a.text(x1+b/2,a.Y(0)+22,A.m?'toptan fiyat':'elektriğin toptan fiyatı',{a:'middle'})+a.text(x2+b/2,a.Y(0)+22,A.m?'sağlık zararı':'kömürün sağlık zararı',{a:'middle'});return h},
  read:function(s){return row([s.h?'Yüksek tahmine göre zarar, elektriğin fiyatının yaklaşık <b>1,8 katıdır.</b>':'Düşük tahmine göre zarar, elektriğin fiyatının yaklaşık <b>%89’u</b> kadardır.'])}})};
window.Dissal=D;
})();
