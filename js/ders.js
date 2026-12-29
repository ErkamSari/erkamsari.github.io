/* Ders grafikleri: her bölüm kendi grafiğini bu dosyadan çağırır. */
(function(){
var I='#14161c',B='#2438d6',R='#e2412a',G='#0a6b4f',S='#5b6170',Y='#ffcc12';
var n=function(v){return (Math.round(v*100)/100).toLocaleString('tr-TR').replace('-','−')};
var narrow=function(){return innerWidth<700};
function plot(svg,o){
  var m=narrow(),W=m?400:720,H=m?340:450,z=m?14:16,L=m?40:52,r=m?62:88,X=function(x){return L+x*(W-L-r)/o.xm},Y0=function(y){return H-(m?52:56)-y*(H-(m?84:92))/o.ym},h='';
  var t=function(x,y,s,c,a){return '<text x="'+x+'" y="'+y+'" fill="'+(c||I)+'" font-size="'+z+'" font-weight="650" text-anchor="'+(a||'start')+'">'+s+'</text>'};
  (o.polys||[]).forEach(function(p){h+='<polygon fill="'+p[1]+'" fill-opacity="'+(p[2]||.85)+'" points="'+p[0].map(function(a){return X(a[0])+','+Y0(a[1])}).join(' ')+'"/>'});
  h+='<path d="M'+X(0)+' '+(Y0(o.ym)-6)+'V'+Y0(0)+'H'+(W-r+10)+'" fill="none" stroke="'+I+'" stroke-width="2"/>';
  (o.lines||[]).forEach(function(l){h+='<line x1="'+X(l[0])+'" y1="'+Y0(l[1])+'" x2="'+X(l[2])+'" y2="'+Y0(l[3])+'" stroke="'+l[4]+'" stroke-width="'+(m?3:4)+'"'+(l[6]?' stroke-dasharray="'+l[6]+'"':'')+'/>';if(l[5])h+=t(X(l[2])+7,Y0(l[3])+5+(l[7]||0),l[5],l[4])});
  var used=[];
  (o.v||[]).forEach(function(v){h+='<line x1="'+X(v[0])+'" y1="'+Y0(0)+'" x2="'+X(v[0])+'" y2="'+Y0(v[1])+'" stroke="'+I+'" stroke-width="1.8"'+(v[3]?' stroke-dasharray="5 5"':'')+'/>';var x=X(v[0]),row=used.some(function(u){return Math.abs(u-x)<(m?62:76)})?1:0;used.push(x);h+=t(x,Y0(0)+20+row*18,v[2],I,'middle')});
  (o.h||[]).forEach(function(v){h+='<line x1="'+X(0)+'" y1="'+Y0(v[1])+'" x2="'+X(v[0])+'" y2="'+Y0(v[1])+'" stroke="'+I+'" stroke-width="1.8" stroke-dasharray="5 5"/>'+t(X(0)-6,Y0(v[1])+5,n(v[1]),I,'end')});
  (o.ty||[]).forEach(function(v){h+=t(X(0)-6,Y0(v)+5,n(v),S,'end')});
  (o.dots||[]).forEach(function(d){h+='<circle cx="'+X(d[0])+'" cy="'+Y0(d[1])+'" r="6.5" fill="'+(d[2]||I)+'"/>'});
  (o.txt||[]).forEach(function(d){h+=t(X(d[0]),Y0(d[1]),d[2],d[3],'middle')});
  h+=t(X(0)+8,m?16:18,o.yl||'TL',S)+t(W-r+10,H-8,o.xl||'Miktar',S,'end');
  svg.setAttribute('viewBox','0 0 '+W+' '+H);svg.innerHTML=h;
}
function lab(id,o){
  var el=document.getElementById(id),st={},h='<svg role="img" aria-label="'+o.alt+'"></svg><div class="ctl">';
  (o.sel||[]).forEach(function(s){st[s[0]]=s[2][0][0];h+='<label>'+s[1]+'<select id="'+id+s[0]+'">'+s[2].map(function(x){return '<option value="'+x[0]+'">'+x[1]+'</option>'}).join('')+'</select></label>'});
  (o.sl||[]).forEach(function(s){st[s[0]]=s[4];h+='<label>'+s[1]+': <output id="'+id+s[0]+'o"></output><input id="'+id+s[0]+'" type="range" min="'+s[2]+'" max="'+s[3]+'" step="'+(s[5]||1)+'" value="'+s[4]+'"></label>'});
  el.innerHTML=h+'</div><p class="say" aria-live="polite"></p>';
  function go(){(o.sl||[]).forEach(function(s){document.getElementById(id+s[0]+'o').textContent=n(st[s[0]])});var r=o.f(st);plot(el.querySelector('svg'),r.p);el.querySelector('.say').textContent=r.s}
  (o.sl||[]).concat(o.sel||[]).forEach(function(s){var c=document.getElementById(id+s[0]);c.addEventListener('input',function(){st[s[0]]=o.sel&&o.sel.indexOf(s)>-1?c.value:+c.value;go()})});
  var w=narrow();addEventListener('resize',function(){if(narrow()!==w){w=narrow();go()}});go();
}
var MF=[0,100,50,50,I,'MF'],MOM=[0,20,50,70,B,'MÖM'];
var D={};
D.piyasa=function(id){lab(id,{alt:'Arz ve talep, seçilen fiyatta işlem miktarı ve refah kaybı',sl:[['p','Fiyat (TL)',20,100,40]],f:function(s){
  var qd=100-s.p,qs=s.p-20,q=Math.min(qd,qs),k=(40-q)*(40-q);
  return {p:{xm:56,ym:104,ty:[20,100],polys:[[[[q,100-q],[40,60],[q,20+q]],R]],lines:[[0,100,50,50,I,'Talep'],[0,20,50,70,B,'Arz'],[0,s.p,50,s.p,S,'','6 5']],v:[[q,Math.max(100-q,20+q),'Q = '+n(q)]],dots:[[40,60,Y]]},
  s:s.p===60?'Denge. Alıcıların istediği 40 birim, satıcıların sunduğu 40 birime eşit. Refah kaybı yok.':(s.p<60?'Fiyat düşük: '+n(qd)+' birim isteniyor, '+n(qs)+' birim sunuluyor. '+n(qd-qs)+' birim kıtlık var. ':'Fiyat yüksek: '+n(qs)+' birim sunuluyor, '+n(qd)+' birim isteniyor. '+n(qs-qd)+' birim satılamıyor. ')+'Refah kaybı en az '+n(k)+' TL.'}}})};
D.kamusal=function(id){lab(id,{alt:'İki kişinin marjinal faydaları, dikey toplamları ve marjinal maliyet',sl:[['g','Ağaç sayısı, G',0,45,20]],f:function(s){
  var g=s.g,a=Math.max(60-g,0),b=Math.max(40-g,0),t=a+b,L=Math.abs(g<=40?(30-g)*(30-g):0);
  var opt=[[g,t],[30,40],[g,40]];
  if(g>40)opt=[[30,40],[40,20],[g,t],[g,40]];
  var loss=g<=40?L:100+(20+(40-t))/2*(g-40);
  return {p:{xm:52,ym:104,ty:[40,60,100],xl:'Ağaç sayısı',polys:[[opt,R]],lines:[[0,60,46,14,B,'Ayşe'],[0,40,40,0,G,'Barış','',-8],[0,100,40,20,I,''],[40,20,46,14,I,''],[0,40,46,40,S,'MM','6 5']],v:[[g,Math.max(t,40),'G = '+n(g)]],dots:[[30,40,Y]],txt:[[22,84,'Toplam MF',I]]},
  s:'G = '+n(g)+' iken Ayşe '+n(a)+', Barış '+n(b)+', ikisi birlikte '+n(t)+' TL değer veriyor. Bir ağaç 40 TL. '+(g===30?'Toplam fayda maliyete eşit: etkin miktar bu.':t>40?'Bir ağaç daha dikmeye değer. Kayıp: '+n(loss)+' TL.':'Fazla ağaç dikildi. Kayıp: '+n(loss)+' TL.')}}})};
D.dissal=function(id){lab(id,{alt:'Marjinal fayda, özel maliyet ve sosyal maliyet; dışsallığın yol açtığı refah kaybı',sl:[['d','Birim başına zarar, D (TL)',-20,60,30]],f:function(s){
  var d=s.d,q=(80-d)/2,e=Math.min(50,102-20-d),k=d*d/4;
  return {p:{xm:56,ym:104,ty:[100],polys:[[[[q,100-q],[40,60],[40,60+d]],R]],lines:[MF,MOM,[0,20+d,e,20+d+e,B,Math.abs(d)<7?'':'MSM','2 8']],v:[[40,60,'Q = 40'],[q,100-q,'Q* = '+n(q),1]],dots:[[40,60]]},
  s:d===0?'Dışsallık yok. Piyasanın miktarı toplum için de en iyisi.':d>0?'Negatif dışsallık. Piyasa 40 birim üretiyor, en iyisi '+n(q)+'. Refah kaybı '+n(k)+' TL.':'Pozitif dışsallık: her birim başkalarına '+n(-d)+' TL yarar sağlıyor. Piyasa 40 birim üretiyor, en iyisi '+n(q)+'. Kayıp '+n(k)+' TL.'}}})};
D.coase=function(id){lab(id,{alt:'Fabrikanın marjinal kazancı ve balıkçının marjinal zararı, seçilen anlaşma miktarında kazanç',sel:[['h','Hak kimde?',[['f','Fabrikada (kirletebilir)'],['b','Balıkçıda (temiz su)']]]],sl:[['q','Anlaşılan üretim, Q',0,40,32]],f:function(s){
  var q=s.q,f=s.h==='f',s0=f?40:0,k=80*q-q*q-30*q,g=f?k-0*1-(3200-1600-1200):k,po;
  po=f?[[40,0],[40,30],[q,30],[q,80-2*q]]:[[0,80],[0,30],[q,30],[q,80-2*q]];
  if(f)po=q>=25?[[40,30],[q,30],[q,80-2*q],[40,0]]:[[40,30],[25,30],[40,0]];
  else po=q<=25?[[0,80],[0,30],[q,30],[q,80-2*q]]:[[0,80],[0,30],[25,30]];
  var P=[[po,G,.55]];if((f&&q<25)||(!f&&q>25))P.push([[[25,30],[q,30],[q,80-2*q]],R]);
  return {p:{xm:44,ym:84,ty:[30,80],polys:P,lines:[[0,80,40,0,I,'Fabrika','',-10],[0,30,40,30,B,'Balıkçı']],v:[[q,Math.max(80-2*q,30),'Q = '+n(q)]],dots:[[25,30,Y]]},
  s:'Başlangıç: Q = '+s0+'. '+(q===s0?'Henüz anlaşma yok. Sürgüyü oynatın.':q+' birimde anlaşırlarsa ikisinin toplam kazancı '+n(g)+' TL. '+(q===25?'Bundan iyisi yok.':g<0?'Zarardalar, anlaşmazlar.':'25 birime yaklaştıkça artar.'))}}})};
var MA=[0,0,60,120,I,'A'],MB=[0,0,30,120,B,'B'];
D.standart=function(id){lab(id,{alt:'İki fabrikanın marjinal azaltım maliyetleri ve 60 tonluk azaltımın paylaşımı',sl:[['a','A fabrikasının azaltımı (ton)',30,60,30]],f:function(s){
  var a=s.a,b=60-a,c=a*a+2*b*b;
  return {p:{xm:64,ym:124,ty:[40,80,120],xl:'Azaltım (ton)',yl:'TL / ton',polys:[[[[0,0],[a,0],[a,2*a]],'#c9ccd6',.7],[[[0,0],[b,0],[b,4*b]],'#8f9ef5',.6]],lines:[MA,MB],v:b===a?[[a,4*b,'A = B = '+n(a)]]:[[a,2*a,'A: '+n(a)],[b,4*b,'B: '+n(b)]],dots:[[a,2*a],[b,4*b,B]]},
  s:'A '+n(a)+' ton, B '+n(b)+' ton azaltıyor. Son tonun maliyeti A için '+n(2*a)+', B için '+n(4*b)+' TL. Toplam maliyet '+n(c)+' TL.'+(a===40?' En ucuz paylaşım bu.':' En ucuzundan '+n(c-2400)+' TL fazla.')}}})};
D.vergi=function(id){lab(id,{alt:'Vergi, marjinal fayda, özel ve sosyal maliyet; refah kaybı ve vergi hasılatı',sl:[['t','Birim vergi, t (TL)',0,60,0],['d','Birim zarar, D (TL)',0,60,30]],f:function(s){
  var t=s.t,d=s.d,q=(80-t)/2,o=(80-d)/2,k=(t-d)*(t-d)/4,e=Math.min(50,82-d),u=Math.min(50,82-t);
  var l=[MF,MOM,[0,20+d,e,20+d+e,B,d<7?'':'MSM','2 8']];if(t>0&&t!==d)l.push([0,20+t,u,20+t+u,S,'']);
  return {p:{xm:56,ym:104,ty:[100],polys:[[[[0,100-q],[q,100-q],[q,20+q],[0,20+q]],Y,t?.45:.01],[[[o,100-o],[q,100-q],[q,20+d+q]],R]],lines:l,v:Math.abs(q-o)<.3?[[q,100-q,'Q = Q* = '+n(q)]]:[[q,100-q,'Q = '+n(q)],[o,100-o,'Q* = '+n(o),1]],dots:[[q,100-q]]},
  s:(t===d?(d===0?'Zarar yok, vergiye gerek yok.':'Vergi zarara eşit. Refah kaybı sıfır.'):t<d?'Vergi düşük, fazla üretiliyor. Refah kaybı '+n(k)+' TL.':'Vergi yüksek, zararına değecek birimler de üretilmiyor. Refah kaybı '+n(k)+' TL.')+' Alıcının ödediği '+n(100-q)+', satıcının eline geçen '+n(20+q)+', hasılat '+n(t*q)+' TL.'}}})};
D.subvansiyon=function(id){lab(id,{alt:'İki fabrikanın azaltım kararı, ton başına ödeme karşısında',sel:[['m','Araç',[['s','Sübvansiyon: azaltana öde'],['t','Vergi: kirletenden al']]]],sl:[['s','Ton başına tutar (TL)',0,120,80,4]],f:function(s){
  var x=s.s,a=x/2,b=x/4,v=s.m==='s',fa=v?x*a-a*a:-(x*(60-a)+a*a),fb=v?x*b-2*b*b:-(x*(60-b)+2*b*b);
  return {p:{xm:64,ym:124,ty:x>4?[]:[40,80,120],xl:'Azaltım (ton)',yl:'TL / ton',lines:[MA,MB],h:[[60,x]],v:x?[[a,x,'A: '+n(a)],[b,x,'B: '+n(b)]]:[],dots:[[a,x],[b,x,B]]},
  s:'Toplam azaltım '+n(a+b)+' ton. A’nın kazancı '+n(fa)+', B’nin kazancı '+n(fb)+' TL. Devlet '+(v?n(x*(a+b))+' TL ödüyor.':n(x*(120-a-b))+' TL topluyor.')}}})};
D.ets=function(id){lab(id,{alt:'Toplam azaltım ihtiyacı ve izin fiyatı',sl:[['c','Üst sınır (izin sayısı)',30,120,60,3]],f:function(s){
  var c=s.c,r=120-c,p=4*r/3,a=p/2,b=p/4,al=60-a-c/2,k=3*(c/2-60)*(c/2-60)-(a*a+2*b*b);
  return {p:{xm:126,ym:164,ty:[],xl:'Emisyon (ton)',yl:'TL / ton',lines:[[0,160,120,0,I,'İzin talebi','',-12],[c,0,c,160,B,'']],h:[[c,p]],v:[[c,0,'Üst sınır = '+n(c)]],dots:[[c,p,Y]]},
  s:'İzin fiyatı '+n(p)+' TL. A '+n(a)+', B '+n(b)+' ton azaltıyor.'+(r?' İzinler yarı yarıya dağıtıldıysa A, B’ye '+n(-al)+' izin satar. Ticaret, eşit kesintiye göre '+n(k)+' TL kazandırır.':' Sınır bağlayıcı değil, izin bedava.')}}})};
window.Ders=D;
})();
