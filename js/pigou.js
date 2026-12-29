/* Bölüm 7: Pigou vergisi. MF = 10 - Q/150, MM = 1 + Q/300, MZ = Q/300 (TL/kWh); Q bin kWh/ay */
(function(){
var G=Grafik,Fig=G.Fig,n=G.num,K=G.K,S=G.S,KY='#b3261e',YS='#2a8c82',MV='#2f5d8a',TU='#c4532f',SA='#a87708';
var MMT='MM<tspan dy="5" font-size="72%">t</tspan>';
function row(x){return '<div>'+x.map(function(a){return '<span>'+a+'</span>'}).join('')+'</div>'}
function one(p){return function(m,s,z){var q={x:m?46:62,y:44,w:z[0]-(m?84:122),h:z[1]-(m?104:112)};for(var k in p)q[k]=p[k];q.ylx=m?38:48;return {a:q}}}
function sz(m){return m?[400,440]:[820,540]}
var PZ={xm:1000,ym:10.5,xt:[0,300,675,900],yt:[2,4,6,8,10],xl:'üretim, Q (bin kWh/ay)',yl:'TL/kWh'};
function kayip(t){return 200/3*Math.pow(t-2.25,2)}
var D={};

D.vergi=function(id){Fig(id,{alt:'Vergi MM eğrisini yukarı kaydırır',state:{t:1},size:sz,panels:one(PZ),
  controls:[{btn:'Vergi yok',on:function(s,g){g.tween('t',0,600)}},{btn:'Bugünkü zarar: 3 TL',on:function(s,g){g.tween('t',3,600)}},{btn:'Doğru vergi: 2,25 TL',on:function(s,g){g.tween('t',2.25,600)}}],
  handles:[{k:'t',axis:'y',label:'Vergi',step:.05,range:[0,4.5],pos:function(s,A){return [A.a.X(0),A.a.Y(1+s.t)]},get:function(p,A){return A.a.iy(p.y)-1},say:function(s){return n(s.t)+' TL'}}],
  draw:function(s,A){var a=A.a,h=a.frame(),t=s.t,Q=900-100*t,f=A.m?13:16,pb=10-Q/150,ps=1+Q/300;
    h+=a.area([[675,5.5],[Q,pb],[Q,1+Q/150]],KY,.4);
    h+=a.line(0,1,1000,23/3,S,2,'7 6')+a.line(0,10,1000,10/3,MV,2.8)+a.line(0,1,1000,13/3,YS,2.8);
    if(t>.02)h+=a.line(0,1+t,1000,13/3+t,TU,3);
    h+=a.line(0,pb,Q,pb,K,1,'3 5')+a.line(0,ps,Q,ps,K,1,'3 5')+a.line(Q,0,Q,pb,K,1.4,'5 5')+a.dot(Q,pb,TU,7)+a.dot(Q,ps,YS,6);
    h+=a.at(1000,10/3,'MF',{a:'end',dy:A.m?19:22,c:MV,b:1,s:f})+a.at(1000,13/3,'MM',{dx:5,dy:-1,c:YS,b:1,s:f})+a.at(1000,23/3,'MSM',{a:'end',dy:-13,c:S,b:1,s:f});
    if(t>.35)h+=a.at(130,1+130/300+t,MMT,{dy:-20,c:TU,b:1,s:f});
    h+=a.at(Q,0,n(Q,0),{a:'middle',dy:-9,b:1,s:f});return h},
  read:function(s){var t=s.t,Q=900-100*t,k=kayip(t);return row(['Vergi: <b>'+n(t)+' TL/kWh</b>','Üretim: <b>'+n(Q,0)+' bin kWh</b>'])+row(['Haneler öder: <b>'+n(10-Q/150)+' TL</b>','Santralde kalır: <b>'+n(1+Q/300)+' TL</b>'])+row([k<.05?'<b>Refah kaybı yok.</b>':'Refah kaybı: <b>'+n(k,1)+' bin TL/ay</b>'+(t>2.25?' (vergi fazla)':' (vergi az)')])}})};

D.arama=function(id){Fig(id,{alt:'Vergi her yıl ölçülen zarara eşitlenirse doğru vergiye yaklaşır',state:{t:3},size:function(m){return m?[400,390]:[820,470]},panels:one({xm:7.4,ym:5,xt:[1,2,3,4,5,6,7],yt:[1,2,3,4],xl:'yıl',yl:'vergi, TL/kWh'}),
  controls:[{k:'t',label:'İlk yılın vergisi:',min:0,max:4.5,step:.05,f:function(v){return n(v)+' TL'}}],
  draw:function(s,A){var a=A.a,h=a.frame(),t=s.t,P=[],i;for(i=0;i<=6;i++){P.push([i+1,t]);t=3-t/3}
    h+=a.line(0,2.25,7.4,2.25,YS,2,'7 6')+a.at(7.4,2.25,'2,25',{a:'end',dy:26,c:YS,b:1})+a.path(P,TU,2.4);
    P.forEach(function(p,i){h+=a.dot(p[0],p[1],TU,6);if(i<4)h+=a.at(p[0],p[1],n(p[1]),{a:'middle',dy:p[1]>=2.25||p[1]<.5?-13:28,b:1})});return h},
  read:function(s){var t=s.t,L=[],i;for(i=0;i<4;i++){L.push(n(900-100*t,0));t=3-t/3}return row(['Üretim, ilk dört yıl: <b>'+L.join(', ')+'</b> bin kWh'])+row(['Beşinci yılda doğru vergiye uzaklık: <b>'+n(Math.abs(t-2.25),3)+' TL</b>'])}})};

D.kim=function(id){Fig(id,{alt:'Verginin yükü eğimlere göre paylaşılır',state:{b:1,d:1},size:sz,panels:one({xm:1000,ym:10.5,xt:[0,300,600,900],yt:[2,4,6,8,10],xl:'üretim, Q (bin kWh/ay)',yl:'TL/kWh'}),
  controls:[{k:'b',label:'Haneler:',min:-2,max:2,step:.1,f:function(v){return v>1.5?'vazgeçemiyor':v<-1.2?'kolay vazgeçiyor':Math.abs(v-1)<.01?'kasabamız':'arada'}},{k:'d',label:'Santraller:',min:-1,max:3,step:.1,f:function(v){return v>2.4?'üretimi kısamıyor':v<-.2?'kolay kısıyor':Math.abs(v-1)<.01?'kasabamız':'arada'}},{btn:'Kasabamıza dön',on:function(s,g){s.b=1;s.d=1;g.go()}}],
  draw:function(s,A){var a=A.a,h=a.frame(),b=Math.pow(2,s.b)/300,d=Math.pow(2,s.d-1)/300,t=2.25,Q=Math.max(0,900-t/(b+d)),pb=4+b*(900-Q),ps=pb-t,f=A.m?13:16;
    function ln(p0,m,c,w){var P=[],q;for(q=0;q<=1000;q+=5){var y=p0+m*(q-900);if(y>=0&&y<=10.4)P.push([q,y])}return a.path(P,c,w)}
    h+=a.area([[0,4],[Q,4],[Q,pb],[0,pb]],MV,.28)+a.area([[0,ps],[Q,ps],[Q,4],[0,4]],YS,.32);
    h+=ln(4,-b,MV,2.8)+ln(4,d,YS,2.8)+ln(4+t,d,TU,2.8);
    h+=a.line(Q,0,Q,pb,K,1.3,'5 5')+a.dot(Q,pb,TU,6)+a.dot(Q,ps,YS,6)+a.dot(900,4,S,5);
    if(pb-4>.45)h+=a.at(Q*.2,(pb+4)/2,'haneler',{a:'middle',dy:5,c:MV,b:1,s:f});if(4-ps>.45)h+=a.at(Q*.75,(ps+4)/2,'santraller',{a:'middle',dy:5,c:YS,b:1,s:f});var u=1000,v=4+t+d*100;h+=a.at(u,v,MMT,{a:'end',dy:-16,c:TU,b:1,s:f})+a.at(u,Math.max(0,4-b*100),'MF',{a:'end',dy:20,c:MV,b:1,s:f})+a.at(u,4+d*100,'MM',{dx:5,dy:4,c:YS,b:1,s:f});return h},
  read:function(s){var b=Math.pow(2,s.b),d=Math.pow(2,s.d-1),p=b/(b+d),t=2.25,Q=900-t*300/(b+d);return row(['Haneler: <b>4 → '+n(4+t*p)+' TL</b>','Santraller: <b>4 → '+n(4-t*(1-p))+' TL</b>'])+row(['Verginin yükü: haneler <b>%'+n(100*p,0)+'</b>, santraller <b>%'+n(100-100*p,0)+'</b>','Üretim: '+n(Q,0)+' bin kWh'])}})};

function grup(t,k){var Q=900-100*t;return [Q*Q/300-2700,Q*Q/600-1350,t*Q,k==='d'?1350-Q*Q/600:0]}
D.refah=function(id){var AD=['Haneler','Santraller','Devlet','Mahalleler','KASABA'],R=[MV,YS,SA,TU];
  Fig(id,{alt:'Verginin her gruba getirdiği kazanç ve kayıp',state:{t:2.25,k:'d'},size:function(m){return m?[400,450]:[820,520]},panels:one({xm:5,ym:2200,y0:-2200,xt:[],yt:[-2000,-1000,0,1000,2000],yl:'vergisiz duruma göre fark, bin TL/ay'}),
  controls:[{k:'k',label:'Piyasa',opts:[['d','Dumanlı elektrik'],['e','Dumansız piyasa']]},{k:'t',label:'Vergi:',min:0,max:4.5,step:.05,f:function(v){return n(v)+' TL/kWh'}},{btn:'2,25 TL',on:function(s,g){g.tween('t',2.25,500)}}],
  draw:function(s,A){var a=A.a,h=a.frame(),g=grup(s.t,s.k),T=g.reduce(function(x,y){return x+y},0),w=a.p.w/5*.56,f=A.m?12.5:16;g.push(T);
    h+=a.line(0,0,5,0,K,1.4);
    g.forEach(function(v,j){var x=a.p.x+a.p.w*(j+.5)/5,c=j<4?R[j]:v<-.5?KY:'#1f6b63',u=Math.max(-2200,Math.min(2200,v)),y0=a.Y(Math.max(0,u)),y1=a.Y(Math.min(0,u));
      h+='<rect x="'+(x-w/2)+'" y="'+y0+'" width="'+w+'" height="'+(y1-y0)+'" fill="'+c+'" fill-opacity="'+(j<4?.75:1)+'"/>'+a.text(x,v>=0?y0-8:y1+(A.m?17:20),n(v,0),{a:'middle',b:1,c:c,s:A.m?14:17})+a.text(x,a.p.y+a.p.h+(A.m?20+(j%2)*17:24),AD[j],{a:'middle',s:f,b:j===4})});return h},
  read:function(s){var g=grup(s.t,s.k),T=g[0]+g[1]+g[2]+g[3];return row(['Haneler ve santraller kaybeder: <b>'+n(-g[0]-g[1],1)+'</b>','Devlet toplar: <b>'+n(g[2],1)+'</b>'])+row(['Kasabanın toplam kazancı: <b'+(T<-.05?' style="color:'+KY+'"':'')+'>'+n(T,1)+' bin TL/ay</b>'])}})};

D.tekel=function(id){Fig(id,{alt:'Tekelde Pigou vergisi',state:{v:0,p:'t'},size:sz,panels:one({xm:1000,ym:10.5,xt:[0,405,540,675,900],yt:[2,4,6,8,10],xl:'üretim, Q (bin kWh/ay)',yl:'TL/kWh'}),
  controls:[{k:'p',label:'Piyasa',opts:[['r','Rekabet'],['t','Tekel']]},{k:'v',label:'Vergi',opts:[[0,'Vergi yok'],[2.25,'2,25 TL vergi']]}],
  draw:function(s,A){var a=A.a,h=a.frame(),t=+s.v,m=s.p==='t',Q=m?60*(9-t):900-100*t,P=10-Q/150,f=A.m?13:16;
    h+=a.area([[675,5.5],[Q,P],[Q,1+Q/150]],KY,.38)+a.line(0,1,1000,23/3,S,2,'7 6')+a.line(0,10,1000,10/3,MV,2.8)+a.line(0,1,1000,13/3,YS,2.6);
    if(m)h+=a.line(0,10,750,0,MV,1.8,'3 5')+a.at(690,.8,'MG',{dx:12,dy:-2,c:MV,b:1,s:f});
    if(t)h+=a.line(0,1+t,1000,13/3+t,TU,2.8)+a.at(130,1+130/300+t,MMT,{dy:-20,c:TU,b:1,s:f});
    h+=a.at(1000,10/3,'MF',{a:'end',dy:A.m?19:22,c:MV,b:1,s:f})+a.at(1000,13/3,'MM',{dx:5,dy:-1,c:YS,b:1,s:f})+a.at(1000,23/3,'MSM',{a:'end',dy:-13,c:S,b:1,s:f});
    h+=a.line(Q,0,Q,P,K,1.5,'5 5')+a.dot(675,5.5,S,5)+a.dot(Q,P,m?KY:TU,7);return h},
  read:function(s){var t=+s.v,Q=s.p==='t'?60*(9-t):900-100*t,W=9*Q-Q*Q/150;return row(['Üretim: <b>'+n(Q,0)+' bin kWh</b>','Fiyat: <b>'+n(10-Q/150)+' TL</b>'])+row(['Refah: <b>'+n(W,1)+' bin TL/ay</b>',Math.abs(Q-675)<1?'<b>Etkin üretim.</b>':'En iyi üretimin gerisinde: <b>'+n(3037.5-W,1)+'</b>'])}})};
window.Pigou=D;
})();
