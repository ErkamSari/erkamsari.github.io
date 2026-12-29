/* Bölüm 1: Piyasalar. Sayılar metindeki kasabadan gelir. */
(function(){
var G=Grafik,Fig=G.Fig,n=G.num,t=G.t,tex=G.tex,K=G.K,S=G.S;
var C=['#2f5d8a','#2a8c82','#d19a1c','#c4532f','#74508f'],TL='#2f5d8a',AR='#c4532f',ZR='#c9c4b8',TR='#2f5d8a',UR='#d19a1c',KY='#b3261e';
var H=[['Öğrenci evi',15],['Emekli çift',25],['Üç kişilik aile',30],['Dört kişilik aile',35],['Klimalı büyük ev',45]],F=[['Santral 1',20],['Santral 2',40],['Santral 3',60],['Santral 4',80],['Santral 5',100]];
function row(x){return '<div>'+x.map(function(a){return '<span>'+a+'</span>'}).join('')+'</div>'}
function cl(v,a,b){return Math.min(b,Math.max(a,v))}
var one=function(xm,ym,xt,yt,xl,yl){return function(m,s,z){return {a:{x:m?36:52,y:44,w:z[0]-(m?66:88),h:z[1]-(m?104:112),xm:xm,ym:ym,xt:xt,yt:yt,xl:xl,yl:yl,ylx:m?28:40}}}};
var D={};

D.talep=function(id){Fig(id,{alt:'Bir hanenin talep eğrisi',state:{i:2,p:4,a:300,b:30},size:function(m){return m?[400,360]:[820,470]},
  panels:one(500,11,[0,100,200,300,400,500],[2,4,6,8,10],'q (kWh/ay)','p (TL/kWh)'),
  controls:[{k:'i',label:'Hane',opts:H.map(function(h,i){return [i,h[0]]}).concat([[5,'Kendin kur']]),on:function(s){s.p=Math.min(s.p,top(s))}},
    {k:'a',label:'<i>a</i> =',min:60,max:480,step:10,show:function(s){return s.i===5},on:function(s){s.p=Math.min(s.p,top(s))}},{k:'b',label:'<i>b</i> =',min:10,max:80,step:5,show:function(s){return s.i===5},on:function(s){s.p=Math.min(s.p,top(s))}}],
  handles:[{k:'p',axis:'y',label:'Fiyat',step:.25,range:function(s){return [0,Math.min(11,top(s))]},pos:function(s,A){return [A.a.X(ab(s)[0]-ab(s)[1]*s.p),A.a.Y(s.p)]},get:function(p,A){return A.a.iy(p.y)},say:function(s){return n(s.p)+' TL, '+n(ab(s)[0]-ab(s)[1]*s.p)+' kWh'}}],
  draw:function(s,A){var a=A.a,h=a.frame(),q,c=C[s.i]||K,z=ab(s);
    H.forEach(function(w,i){if(i!==s.i)h+=a.line(0,10,10*w[1],0,'#d9d6ce',1.6)});
    q=z[0]-z[1]*s.p;h+=a.area([[0,0],[q,0],[q,s.p],[0,s.p]],c,.13);
    var y1=Math.min(11,z[0]/z[1]);h+=a.line(z[0]-z[1]*y1,y1,Math.min(z[0],500),(z[0]-Math.min(z[0],500))/z[1],c,3);
    h+=a.line(0,s.p,q,s.p,K,1.2,'4 5')+a.line(q,0,q,s.p,K,1.2,'4 5');
    if(q>90&&s.p>1.2)h+=a.at(q/2,s.p/2,'Fatura: '+n(s.p*q,0)+' TL',{a:'middle',dy:5});
    return h},
  read:function(s){var z=ab(s),q=z[0]-z[1]*s.p;return row([tex('q='+t(z[0])+'-'+t(z[1])+'p'),tex('q='+t(z[0])+'-'+t(z[1])+'\\times '+t(s.p)+'='+t(q)+'\\ \\text{kWh}'),tex('p\\,q='+t(s.p*q)+'\\ \\text{TL}')])}});
  function ab(s){return s.i===5?[s.a,s.b]:[10*H[s.i][1],H[s.i][1]]}function top(s){var z=ab(s);return z[0]/z[1]}};

D.arz=function(id){Fig(id,{alt:'Bir santralin arz eğrisi',state:{i:2,p:4},size:function(m){return m?[400,360]:[820,470]},
  panels:one(500,8,[0,100,200,300,400,500],[1,2,4,6],'q (bin kWh/ay)','p (TL/kWh)'),
  controls:[{k:'i',label:'Santral',opts:F.map(function(h,i){return [i,h[0]]})}],
  handles:[{k:'p',axis:'y',label:'Fiyat',step:.25,range:function(s){return [0,Math.min(7,1+500/F[s.i][1])]},pos:function(s,A){return [A.a.X(Math.max(0,F[s.i][1]*(s.p-1))),A.a.Y(s.p)]},get:function(p,A){return A.a.iy(p.y)},say:function(s){return n(s.p)+' TL, '+n(Math.max(0,F[s.i][1]*(s.p-1)))+' bin kWh'}}],
  draw:function(s,A){var a=A.a,h=a.frame(),d=F[s.i][1],c=C[s.i],q=Math.max(0,d*(s.p-1));
    F.forEach(function(w,i){if(i!==s.i){var y=Math.min(7.6,1+500/w[1]);h+=a.line(0,1,w[1]*(y-1),y,'#d9d6ce',1.6)}});
    var y=Math.min(7.6,1+500/d);h+=a.area([[0,0],[q,0],[q,s.p],[0,s.p]],c,q?.13:.001);
    h+=a.line(0,0,0,1,c,4)+a.line(0,1,d*(y-1),y,c,3)+a.line(0,s.p,q,s.p,K,1.2,'4 5')+a.line(q,0,q,s.p,K,1.2,'4 5');
    if(s.p>2.2&&q>110)h+=a.at(q*.56,s.p*.16,'Gelir: '+n(s.p*q,0)+' bin TL',{a:'middle',dy:3});
    return h},
  read:function(s){var d=F[s.i][1],q=d*(s.p-1);return row([tex('q=-'+d+'+'+d+'p')].concat(s.p<1?['Fiyat 1 TL’nin altında. Santral çalışmaz: '+tex('q=0')]:[tex('q=-'+d+'+'+d+'\\times '+t(s.p)+'='+t(q)+'\\ \\text{bin kWh}')]))}})};

D.toplama=function(id){Fig(id,{alt:'Beş bireyin miktarları aynı fiyatta yatay olarak toplanıyor',state:{k:'t',p:4},size:function(m){return m?[400,640]:[820,640]},
  panels:function(m,s){var P={},L=s.k==='t'?H:F,ym=s.k==='t'?11:7,i;for(i=0;i<5;i++)P['b'+i]=m?{x:36+(i%3)*126,y:34+(i/3|0)*140,w:92,h:84}:{x:46+i*158,y:40,w:116,h:128};
    for(i=0;i<5;i++){P['b'+i].xm=s.k==='t'?500:600;P['b'+i].ym=ym;P['b'+i].xt=[];P['b'+i].yt=[];}
    P.T=m?{x:36,y:360,w:336,h:220}:{x:46,y:268,w:748,h:310};P.T.xm=s.k==='t'?1600:1700;P.T.ym=ym;P.T.xt=[0,300,600,900,1200,1500];P.T.yt=s.k==='t'?[2,4,6,8,10]:[1,2,4,6];P.T.xl='Q (bin kWh/ay)';P.T.yl='P (TL/kWh)';P.T.ylx=m?28:40;return P},
  controls:[{k:'k',label:'Taraf',opts:[['t','Talep: haneler'],['a','Arz: santraller']],on:function(s){s.p=cl(s.p,0,s.k==='t'?10:6)}}],
  handles:[{k:'p',axis:'y',label:'Fiyat',step:.25,range:function(s){return s.k==='t'?[0,10]:[0,6]},pos:function(s,A){return [A.T.X(s.k==='t'?1500-150*s.p:Math.max(0,300*s.p-300)),A.T.Y(s.p)]},get:function(p,A){return A.T.iy(p.y)},say:function(s){return n(s.p)+' TL'}}],
  draw:function(s,A){var h='',L=s.k==='t'?H:F,x=0,T=A.T,f=function(i){return s.k==='t'?L[i][1]*(10-s.p):Math.max(0,L[i][1]*(s.p-1))};
    h+=T.frame();h+=s.k==='t'?T.line(0,10,1500,0,K,2.6):T.line(0,0,0,1,K,3.4)+T.line(0,1,1650,6.5,K,2.6);
    for(var i=0;i<5;i++){var a=A['b'+i],q=f(i),b=L[i][1];h+=a.frame();h+=a.text(a.p.x+a.p.w/2,a.p.y-(A.m?18:22),A.m?L[i][0].replace('Üç kişilik aile','3 kişilik').replace('Dört kişilik aile','4 kişilik').replace('Klimalı büyük ev','Büyük ev'):L[i][0],{a:'middle',s:A.m?12.5:15,c:C[i],b:1});
      h+=s.k==='t'?a.line(0,10,10*b,0,C[i],2):a.line(0,1,b*5.6,6.6,C[i],2);
      if(q>0)h+=a.line(0,s.p,q,s.p,C[i],A.m?6:8);h+=a.text(a.p.x+a.p.w/2,a.p.y+a.p.h+(A.m?17:22),n(q),{a:'middle',s:A.m?14:16});
      if(q>0){h+='<rect x="'+T.X(x)+'" y="'+(T.Y(s.p)-(A.m?7:9))+'" width="'+(T.X(x+q)-T.X(x))+'" height="'+(A.m?14:18)+'" fill="'+C[i]+'"/>';if(T.X(q)-T.X(0)>(A.m?26:34))h+='<text x="'+(T.X(x)+T.X(x+q))/2+'" y="'+(T.Y(s.p)+(A.m?4.5:5.5))+'" font-size="'+(A.m?12:15)+'" fill="#fff" text-anchor="middle">'+n(q)+'</text>'}
      x+=q}
    h+=T.line(x,0,x,s.p,K,1.2,'4 5');return h},
  read:function(s){var L=s.k==='t'?H:F,q=L.map(function(w){return s.k==='t'?w[1]*(10-s.p):Math.max(0,w[1]*(s.p-1))}),T=q.reduce(function(a,b){return a+b},0);return row([tex('P='+t(s.p)+'\\ \\text{TL/kWh}'),tex('Q='+q.map(function(v){return t(v)}).join('+')+'='+t(T)+'\\ \\text{bin kWh}')])}})};

D.denge=function(id){Fig(id,{alt:'Piyasa talebi, piyasa arzı ve seçilen fiyatta kıtlık ya da fazlalık',state:{p:2.5},size:function(m){return m?[400,380]:[820,500]},
  panels:one(1600,11,[0,300,600,900,1200,1500],[2,4,6,8,10],'Q (bin kWh/ay)','P (TL/kWh)'),
  controls:[{btn:'Fiyatı serbest bırak',on:function(s,g){g.tween('p',4,600+500*Math.abs(s.p-4))}},{btn:'Ucuzdan başla',on:function(s,g){g.stop();s.p=2;g.go()}},{btn:'Pahalıdan başla',on:function(s,g){g.stop();s.p=6;g.go()}}],
  handles:[{k:'p',axis:'y',label:'Fiyat',step:.1,range:[1,6],pos:function(s,A){return [A.a.X(0)+A.a.p.w*.985,A.a.Y(s.p)]},get:function(p,A){return A.a.iy(p.y)},say:function(s){return n(s.p)+' TL'}}],
  draw:function(s,A){var a=A.a,d=1500-150*s.p,q=300*s.p-300,h=a.frame(),lo=Math.min(d,q),hi=Math.max(d,q),e=hi-lo<8;
    h+=a.line(0,10,1500,0,TL,3)+a.line(0,1,1560,6.2,AR,3)+a.at(330,8.2,'Talep',{c:TL,dx:4,b:1})+a.at(1330,5.8,'Arz',{c:AR,a:'end',dy:-4,b:1});
    h+=a.line(0,s.p,1590,s.p,K,1.3,'4 5');
    if(!e){h+=a.line(lo,s.p,hi,s.p,s.p<4?KY:UR,6)+a.line(d,0,d,s.p,TL,1.3,'4 5')+a.line(q,0,q,s.p,AR,1.3,'4 5')+a.dot(d,s.p,TL,5.5)+a.dot(q,s.p,AR,5.5);
      if(hi-lo>200)h+=a.at((lo+hi)/2,s.p,(s.p<4?'kıtlık ':'fazla ')+n(hi-lo,0),{a:'middle',dy:s.p<4?22:-12,b:1})}
    else h+=a.line(900,0,900,4,K,1.3,'4 5')+a.dot(900,4,K,7);
    return h},
  read:function(s){var d=1500-150*s.p,q=300*s.p-300;return row([tex('P='+t(s.p,1)),tex('Q^d='+t(d,0)),tex('Q^s='+t(q,0)),Math.abs(d-q)<5?'<b>Denge.</b> İstenen ile sunulan eşit.':d>q?'Elektrik yetmiyor. Alıcılar daha fazlasını vermeye razı: <b>fiyat yükselir.</b>':'Elektrik elde kalıyor. Santraller indirim yapar: <b>fiyat düşer.</b>'])}})};

D.rant=function(id){var W=[60,30,15,10,5,1];Fig(id,{alt:'Üç kişilik ailenin rantı, dilim dilim toplanıyor',state:{w:1,p:4},size:function(m){return m?[400,370]:[820,490]},
  panels:one(320,11,[0,60,120,180,240,300],[2,4,6,8,10],'q (kWh/ay)','p (TL/kWh)'),
  controls:[{k:'w',label:'Dilim genişliği:',min:0,max:5,f:function(v){return W[v]+' kWh'}}],
  handles:[{k:'p',axis:'y',label:'Fiyat',step:.5,range:[0,9.5],pos:function(s,A){return [A.a.X(300-30*s.p),A.a.Y(s.p)]},get:function(p,A){return A.a.iy(p.y)},say:function(s){return n(s.p)+' TL'}}],
  draw:function(s,A){var a=A.a,h=a.frame(),w=W[s.w],q=300-30*s.p,k;
    h+=a.area([[0,0],[q,0],[q,s.p],[0,s.p]],ZR,.35);
    for(k=1;k*w<=q+1e-9;k++){var v=10-k*w/30;if(v-s.p>1e-9)h+='<rect x="'+a.X((k-1)*w)+'" y="'+a.Y(v)+'" width="'+(a.X(w)-a.X(0))+'" height="'+(a.Y(s.p)-a.Y(v))+'" fill="'+TR+'" fill-opacity=".34" stroke="'+(w>4?'#fff':'none')+'" stroke-width="1.5"/>';if(w>=30&&v-s.p>.6)h+=a.at((k-.5)*w,v,'+'+n(v-s.p),{a:'middle',dy:A.m?17:20,s:A.m?13:16})}
    h+=a.line(0,10,300,0,TL,3)+a.line(0,s.p,300,s.p,K,1.4)+(s.p>1.2&&q>110?a.at(q/2,s.p/2,'ödenen: '+n(s.p*q,0)+' TL',{a:'middle',dy:5}):'');return h},
  read:function(s){var w=W[s.w],q=300-30*s.p,T=0,k;for(k=1;k*w<=q+1e-9;k++)T+=w*(10-k*w/30-s.p);var u=q*(10-s.p)/2;return row(['Dilimlerin toplamı: '+tex(t(T)+'\\ \\text{TL}'),'Üçgenin alanı: '+tex('\\tfrac12\\times '+t(q)+'\\times '+t(10-s.p)+'='+t(u)+'\\ \\text{TL}'),'Fark: '+tex(t(u-T)+'\\ \\text{TL}')])}})};

D.ters=function(id){Fig(id,{alt:'Talep fonksiyonunun eksenleri yer değiştiriyor',state:{f:0,q:180},size:function(m){return m?[400,400]:[620,520]},
  panels:function(m,s,z){var g=m?290:380;return {a:{x:m?52:110,y:48,w:g,h:g,xm:1.08,ym:1.08}}},
  controls:[{btn:'Ekseni çevir',on:function(s,g){g.tween('f',s.f>.5?0:1,1100)}}],
  handles:[{k:'q',axis:'x',label:'Miktar',step:5,range:[0,300],pos:function(s,A){if(s.f>.02&&s.f<.98)return null;var c=M(s,s.q);return [A.a.X(c[0]),A.a.Y(c[1])]},get:function(p,A,s){return s.f>.5?A.a.ix(p.x)*300:(1-A.a.ix(p.x))*300},say:function(s){return n(s.q)+' kWh, '+n(10-s.q/30)+' TL'}}],
  draw:function(s,A){var a=A.a,h=a.frame(),f=s.f>.5,o=Math.abs(1-2*s.f),i,z=A.m?14.5:17,T='';
    var P=[2,4,6,8,10],Q=[60,120,180,240,300];
    P.forEach(function(v){T+=f?a.text(a.X(0)-8,a.Y(v/10)+5,v,{a:'end',c:TL}):a.text(a.X(v/10),a.Y(0)+20,v,{a:'middle',c:TL})});
    Q.forEach(function(v){T+=f?a.text(a.X(v/300),a.Y(0)+20,v,{a:'middle',c:AR}):a.text(a.X(0)-8,a.Y(v/300)+5,v,{a:'end',c:AR})});
    T+=f?a.text(a.X(0)-(A.m?40:60),22,'p (TL/kWh)',{c:TL,b:1})+a.text(a.X(1.08)+16,a.Y(0)+44,'q (kWh/ay)',{c:AR,b:1,a:'end'}):a.text(a.X(0)-(A.m?40:60),22,'q (kWh/ay)',{c:AR,b:1})+a.text(a.X(1.08)+16,a.Y(0)+44,'p (TL/kWh)',{c:TL,b:1,a:'end'});
    h+='<g opacity="'+o+'">'+T+'</g>'+a.line(0,0,1.05,1.05,'#c9c4b8',1.3,'3 6');
    var u=M(s,0),v=M(s,300),c=M(s,s.q);h+=a.line(u[0],u[1],v[0],v[1],K,3);
    if(s.f<.02||s.f>.98){var fr=f?'q':'p';h+=a.line(c[0],0,c[0],c[1],f?AR:TL,2.4)+a.line(0,c[1],c[0],c[1],f?TL:AR,2.4)}
    return h},
  read:function(s){var p=10-s.q/30;return s.f>.5?row(['Soru: '+n(s.q)+'. kWh bu aile için kaç TL eder?',tex('p=10-\\tfrac{'+t(s.q)+'}{30}='+t(p)+'\\ \\text{TL}')]):row(['Soru: fiyat '+n(p)+' TL ise aile kaç kWh alır?',tex('q=300-30\\times '+t(p)+'='+t(s.q)+'\\ \\text{kWh}')])}});
  function M(s,q){var u=1-q/300,v=q/300,f=s.f;return [u+(v-u)*f,v+(u-v)*f]}};

D.refah=function(id){Fig(id,{alt:'Marjinal fayda, marjinal maliyet ve her miktarda toplam refah',state:{q:600},size:function(m){return m?[400,680]:[820,440]},
  panels:function(m){return {a:{x:m?36:46,y:44,w:m?330:410,h:m?250:310,xm:1600,ym:11,xt:m?[0,300,600,900,1200,1500]:[0,300,600,900,1200,1500],yt:[2,4,6,8,10],xl:'Q (bin kWh/ay)',yl:'TL/kWh',ylx:m?28:36},b:{x:m?52:560,y:m?396:44,w:m?314:236,h:m?200:310,xm:1600,ym:4600,xt:[0,900],yt:[1000,2000,3000,4000],xl:'Q (bin kWh/ay)',yl:'W (bin TL)',ylx:m?44:50}}},
  handles:[{k:'q',axis:'x',label:'Miktar',step:25,range:[0,1500],pos:function(s,A){return [A.a.X(s.q),A.a.Y(0)]},get:function(p,A){return A.a.ix(p.x)},say:function(s){return n(s.q)+' bin kWh'}}],
  draw:function(s,A){var a=A.a,b=A.b,q=s.q,mf=10-q/150,mm=1+q/300,h=a.frame()+b.frame(),i,P=[],k=Math.min(q,900);
    h+=a.area([[0,10],[k,10-k/150],[k,1+k/300],[0,1]],'#2a8c82',.3);
    if(q<900)h+=a.area([[q,mf],[900,4],[q,mm]],KY,.14);if(q>900)h+=a.area([[900,4],[q,mm],[q,mf]],KY,.45);
    h+=a.line(0,10,1500,0,TL,3)+a.line(0,1,1560,6.2,AR,3)+a.at(330,8.2,'MF',{c:TL,dx:4,b:1})+a.at(1400,5.95,'MM',{c:AR,a:'end',b:1});
    h+=a.line(q,0,q,Math.max(mf,mm),K,1.6)+a.dot(q,mf,TL,5.5)+a.dot(q,mm,AR,5.5);
    for(i=0;i<=1600;i+=40)P.push([i,9*i-i*i/200]);h+=b.path(P,'#2a8c82',3)+b.line(900,0,900,4050,K,1.2,'4 5')+b.line(q,0,q,9*q-q*q/200,K,1.6)+b.dot(q,9*q-q*q/200,K,7);return h},
  read:function(s){var q=s.q,mf=10-q/150,mm=1+q/300,W=9*q-q*q/200;return row([tex('MF='+t(mf)),tex('MM='+t(mm)),tex('W='+t(W,0)+'\\ \\text{bin TL}'),q===900?'<b>En yüksek refah.</b> Son birim ettiği kadara mal oluyor.':q<900?'Bir birim daha, maliyetinden '+n(mf-mm)+' TL fazla eder. <b>Artır.</b> Kayıp: '+n(4050-W,0)+' bin TL':'Son birim, ettiğinden '+n(mm-mf)+' TL pahalıya mal oldu. <b>Azalt.</b> Kayıp: '+n(4050-W,0)+' bin TL'])}})};

D.yatay=function(id){Fig(id,{alt:'Solda ev elektriği yatay, sağda sokak lambası dikey toplanıyor',state:{p:4,g:8},size:function(m){return m?[400,800]:[820,480]},
  panels:function(m){return {a:{x:m?36:46,y:m?66:72,w:m?330:330,h:m?260:330,xm:1600,ym:11,xt:[0,300,600,900,1200,1500],yt:[2,4,6,8,10],xl:'miktar (bin kWh/ay)',yl:'TL/kWh',ylx:m?28:36},b:{x:m?46:476,y:m?460:72,w:m?320:316,h:m?260:330,xm:13,ym:190,xt:[0,2,4,6,8,10,12],yt:[60,120,180],xl:'gecede yanan saat, G',yl:'TL/ay',ylx:m?38:42}}},
  handles:[{k:'p',axis:'y',label:'Ortak fiyat',step:.25,range:[0,10],pos:function(s,A){return [A.a.X(1500-150*s.p),A.a.Y(s.p)]},get:function(p,A){return A.a.iy(p.y)},say:function(s){return n(s.p)+' TL'}},
    {k:'g',axis:'x',label:'Ortak miktar',step:.25,range:[0,12],pos:function(s,A){return [A.b.X(s.g),A.b.Y(15*(12-s.g))]},get:function(p,A){return A.b.ix(p.x)},say:function(s){return n(s.g)+' saat'}}],
  draw:function(s,A){var a=A.a,b=A.b,h=a.frame()+b.frame(),x=0,y=0,i,c=0;
    h+=a.text(a.p.x+a.p.w/2,a.p.y-(A.m?44:48),'Evdeki elektrik: yatay toplam',{a:'middle',b:1})+b.text(b.p.x+b.p.w/2,b.p.y-(A.m?44:48),'Sokak lambası: dikey toplam',{a:'middle',b:1});
    for(i=0;i<5;i++){c+=H[i][1];h+=a.line(0,10,10*c,0,C[i],i===4?2.8:1.2);h+=b.line(0,12*(i+1)*(i+2)/2,12,0,C[i],i===4?2.8:1.2)}
    h+=a.line(0,s.p,1590,s.p,K,1.2,'4 5');
    for(i=0;i<5;i++){var q=H[i][1]*(10-s.p),v=(i+1)*(12-s.g);
      h+='<rect x="'+a.X(x)+'" y="'+(a.Y(s.p)-8)+'" width="'+(a.X(q)-a.X(0))+'" height="16" fill="'+C[i]+'"/>';if(a.X(q)-a.X(0)>30)h+='<text x="'+(a.X(x+q/2))+'" y="'+(a.Y(s.p)+5)+'" font-size="13" fill="#fff" text-anchor="middle">'+n(q,0)+'</text>';x+=q;
      h+='<rect x="'+(b.X(s.g)-(A.m?14:16))+'" y="'+b.Y(y+v)+'" width="'+(A.m?28:32)+'" height="'+(b.Y(y)-b.Y(y+v))+'" fill="'+C[i]+'"/>';if(b.Y(y)-b.Y(y+v)>16)h+='<text x="'+b.X(s.g)+'" y="'+(b.Y(y+v/2)+5)+'" font-size="13" fill="#fff" text-anchor="middle">'+n(v,1)+'</text>';y+=v}
    return h},
  read:function(s){return '<ul class="anahtar">'+H.map(function(h,i){return '<li><i style="background:'+C[i]+'"></i>'+h[0]+'</li>'}).join('')+'</ul>'+row(['Ortak fiyat '+tex(t(s.p)+'\\ \\text{TL}')+', miktarların toplamı '+tex(t(1500-150*s.p,0)+'\\ \\text{bin kWh}')])+row(['Ortak miktar '+tex(t(s.g)+'\\ \\text{saat}')+', değerlerin toplamı '+tex(t(15*(12-s.g))+'\\ \\text{TL}')])}})};

D.santral=function(id){var B=[['Su, rüzgâr, güneş',0,.2,C[1]],['Yerli kömür',250,2,'#6b6257'],['İthal kömür',200,2.6,'#3b3b3b'],['Doğal gaz',350,3.4,C[3]]];
  function L(s){var x=0;return B.map(function(b,i){var w=i?b[1]:s.w,r={n:b[0],a:x,b:x+w,c:b[2],f:b[3]};x+=w;return r})}
  function M(s){return L(s).filter(function(r){return r.b>=s.d&&r.a<s.d})[0]}
  Fig(id,{alt:'Santraller marjinal maliyete göre sıralanıyor, fiyatı son çalışan santral belirliyor',state:{w:300,d:800},size:function(m){return m?[400,390]:[820,480]},
  panels:one(1650,4.4,[0,300,600,900,1200,1500],[1,2,3,4],'Q (bin kWh/ay)','P, MM (TL/kWh)'),
  controls:[{k:'w',label:'Suyun, rüzgârın ve güneşin ürettiği:',min:100,max:850,step:25,f:function(v){return n(v)+' bin kWh'}},{btn:'Kurak yıl',on:function(s,g){g.tween('w',200,800)}},{btn:'Yağışlı bahar',on:function(s,g){g.tween('w',825,1100)}}],
  handles:[{k:'d',axis:'x',label:'Talep',step:25,range:[300,900],pos:function(s,A){return [A.a.X(s.d),A.a.Y(4.15)]},get:function(p,A){return A.a.ix(p.x)},say:function(s){return n(s.d)+' bin kWh'}}],
  draw:function(s,A){var a=A.a,h=a.frame(),R=L(s),m=M(s);
    R.forEach(function(r){var on=r.a<s.d;h+='<rect x="'+a.X(r.a)+'" y="'+a.Y(r.c)+'" width="'+(a.X(r.b)-a.X(r.a))+'" height="'+(a.Y(0)-a.Y(r.c))+'" fill="'+r.f+'" fill-opacity="'+(on?.85:.2)+'" stroke="#fff" stroke-width="1.5"/>';
      if(on){var e=Math.min(r.b,s.d);h+=m.c>r.c?a.area([[r.a,r.c],[e,r.c],[e,m.c],[r.a,m.c]],UR,.28):''}});
    h+=a.line(s.d,0,s.d,4.1,TL,2.6)+a.line(0,m.c,s.d,m.c,K,1.6,'4 5')+a.at(s.d,4.15,'Talep',{c:TL,b:1,dx:20,dy:5})+a.at(0,m.c,'P = '+n(m.c)+' TL',{dx:10,dy:-9,b:1});return h},
  read:function(s){var m=M(s);return '<ul class="anahtar">'+B.map(function(b){return '<li><i style="background:'+b[3]+'"></i>'+b[0]+' ('+n(b[2])+' TL)</li>'}).join('')+'<li><i style="background:'+UR+';opacity:.5"></i>Üretici rantı</li></ul>'+row(['Son çalışan santral: <b>'+m.n+'</b>. Fiyatı o belirliyor: '+tex('P='+t(m.c)+'\\ \\text{TL}')])}})};
window.Piyasa=D;
})();
