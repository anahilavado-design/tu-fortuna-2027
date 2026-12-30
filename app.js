(function(){
"use strict";
var D=window.FT_DATA, CFG=window.FT_CONFIG||{};
var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
var $=function(s,r){return (r||document).querySelector(s)};
var qs=new URLSearchParams(location.search);
var T={
 es:{title:"Tu fortuna<br>2027",tap:"Toca una cara",back:"Qué hay detrás de tu fortuna",share:"Compartir",again:"Otra fortuna",lema:"De una ARMY para todo el mundo",about:"Sobre el proyecto",
  faces:["Elegir violeta","Elegir lavanda","Elegir menta","Elegir papel"],word:"La palabra",song:"La canción que la inspiró",ctx:"De dónde salió",expl:"Tu fortuna, explicada",whyHan:"Tu hangul",hanTxt:"Hangul es el alfabeto coreano. Lo puse aquí para mezclar BTS (Corea) con la fortuna: tu mensaje, resumido en algo más pequeñito.",extra:"Dato extra",close:"Cerrar",
  gift:["Regalar una galleta","Solo el link: la otra persona abre su propia fortuna"],send:["Enviar mi fortuna","Comparte la fortuna que te tocó"],copy:["Copiar texto","Para pegar donde quieras"],
  imgs:"Guardar una imagen",i1:"Solo la frase",i2:"Historia completa",i3:"La palabra",copied:"Texto copiado",imgfail:"No pude preparar las imágenes. Prueba de nuevo.",copyfail:"No se pudo copiar. Selecciona el texto de la fortuna.",saved:"Imagen lista",
  giftMsg:"Te regalo una galleta de la fortuna 🥠 Tócala y descubre la tuya:",insp:"inspirada en",label:"TU FORTUNA 2027",sig:"De Ani, para ti.",doc:"Tu fortuna 2027",langName:"es"},
 en:{title:"Your 2027<br>fortune",tap:"Tap a face",back:"The story behind your fortune",share:"Share",again:"Another fortune",lema:"From an ARMY to everyone",about:"About the project",
  faces:["Choose violet","Choose lavender","Choose mint","Choose paper"],word:"The word",song:"The song that inspired it",ctx:"Where it comes from",expl:"Your fortune, explained",whyHan:"Your hangul",hanTxt:"Hangul is the Korean alphabet. I put it here to mix BTS (Korea) with the fortune: your message, boiled down to something smaller.",extra:"Extra",close:"Close",
  gift:["Send a fortune cookie","Just the link: they open their own fortune"],send:["Send my fortune","Share the fortune you got"],copy:["Copy text","To paste anywhere"],
  imgs:"Save an image",i1:"Just the phrase",i2:"Full story",i3:"The word",copied:"Text copied",imgfail:"Couldn't prepare the images. Try again.",copyfail:"Couldn't copy. Select the fortune text instead.",saved:"Image ready",
  giftMsg:"I'm sending you a fortune cookie 🥠 Open it and find yours:",insp:"inspired by",label:"YOUR 2027 FORTUNE",sig:"From Ani, for you.",doc:"Your 2027 fortune",langName:"en"}
};
var lang=(qs.get("lang")||(location.hash==="#en"?"en":""))||((navigator.language||"es").toLowerCase().indexOf("es")===0?"es":"en");
if(!T[lang])lang="es";
var cur=null,lastN=-1,busy=false,state="entry",idleTimers=[];
var SRC=(qs.get("src")||"directo").slice(0,24).replace(/[^a-z0-9_-]/gi,"");

/* ---------- métricas privadas (opcionales) ---------- */
function track(e){
  var u=CFG.metricsEndpoint; if(!u)return;
  try{var b=JSON.stringify({e:e,src:SRC});
   if(navigator.sendBeacon){navigator.sendBeacon(u,new Blob([b],{type:"application/json"}))}
   else fetch(u,{method:"POST",body:b,keepalive:true,headers:{"Content-Type":"application/json"}});}catch(_){}
}

/* ---------- utilidades ---------- */
function sleep(ms){return new Promise(function(r){setTimeout(r,RM?0:ms)})}
function pick(){var n;do{n=Math.floor(Math.random()*D.length)}while(n===lastN&&D.length>1);lastN=n;return D[n]}
function txt(o,k){return o[k+(lang==="es"?"":"")]}
function F(o){return {phrase:lang==="es"?o.es:o.en,mean:lang==="es"?o.me:o.mn,why:lang==="es"?o.wes:o.wen,dat:lang==="es"?o.dat:o.dten}}
function icon(p){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>'}
var IC={down:'<path d="M6 9l6 6 6-6"/>',share:'<path d="M12 16V4"/><path d="M7 9l5-5 5 5"/><path d="M5 13v6a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-6"/>',refresh:'<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v5h-5"/>',
 gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M5 12v8h14v-8"/><path d="M12 8C10 4 6 4 7 7c.5 1.5 3 1 5 1zM12 8c2-4 6-4 5-1-.5 1.5-3 1-5 1z"/>',
 send:'<path d="M21 3L10 14"/><path d="M21 3l-7 18-4-7-7-4z"/>',copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h10"/>'};

/* ---------- textos de interfaz ---------- */
function applyLang(){
  var t=T[lang];
  document.documentElement.lang=lang; document.title=t.doc;
  $("#hTitle").innerHTML=t.title; $("#tTap").textContent=t.tap;
  document.querySelectorAll(".face").forEach(function(b,i){b.setAttribute("aria-label",t.faces[i])});
  $("#gallito .faces").setAttribute("aria-label",t.tap);
  $("#bBack").innerHTML=t.back+" "+icon(IC.down);
  $("#bShare").innerHTML=icon(IC.share)+t.share; $("#bAgain").innerHTML=icon(IC.refresh)+t.again;
  $("#tLema").textContent=t.lema; $("#bAbout").textContent=t.about;
  document.querySelectorAll("[data-close]").forEach(function(b){b.setAttribute("aria-label",t.close)});
  document.querySelectorAll("[data-close]").forEach(function(b){b.setAttribute("aria-label",lang==="es"?"Cerrar":"Close")}); $("#dBackT").textContent=t.back; $("#dShareT").textContent=t.share; $("#dAboutT").textContent=t.about;
  $("#oGift").innerHTML=icon(IC.gift)+"<div><b>"+t.gift[0]+"</b><span>"+t.gift[1]+"</span></div>";
  $("#oSend").innerHTML=icon(IC.send)+"<div><b>"+t.send[0]+"</b><span>"+t.send[1]+"</span></div>";
  $("#oCopy").innerHTML=icon(IC.copy)+"<div><b>"+t.copy[0]+"</b><span>"+t.copy[1]+"</span></div>";
  $("#lImg").textContent=t.imgs;
  var ab=$("#aboutBody"); ab.className="sbody about"; ab.innerHTML=""; (CFG.about&&CFG.about[lang]||[]).forEach(function(p){var e=document.createElement("p");e.textContent=p;ab.appendChild(e)});
  document.querySelectorAll(".langs button").forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.lang===lang))});
  if(cur){ showFortuneText(); buildBack(); }
}
function setLang(l){
  if(l===lang)return; lang=l; imgCache={};
  var u=new URL(location.href); u.searchParams.set("lang",l); history.replaceState(null,"",u.pathname+u.search);
  applyLang();
}

/* ---------- gallito en reposo: A→B→C→B→A, dos ciclos ---------- */
function idleStop(){idleTimers.forEach(clearTimeout);idleTimers=[]}
function idleStart(){
  var g=$("#gallito"); g.dataset.s="A"; idleStop(); if(RM)return;
  var seq=[["A",400],["B",300],["C",400],["B",300],["A",600]];
  (function loop(){
    var t=0;
    seq.forEach(function(s){(function(st,at){idleTimers.push(setTimeout(function(){g.dataset.s=st},at))})(s[0],t);t+=s[1]});
    idleTimers.push(setTimeout(function(){g.dataset.s="A"},t));
    idleTimers.push(setTimeout(loop,t+2200));
  })();
}

/* ---------- fortuna en tira o tarjeta ---------- */
function showFortuneText(){
  var p=$("#paper"),ft=$("#ftext"); if(!cur)return;
  var s=F(cur).phrase; ft.innerHTML='<span id="fph"></span><span class="hn" lang="ko"></span>'; var ph=$("#fph"); ph.textContent=s; ft.querySelector(".hn").textContent="— "+cur.han;
  p.className="paper strip"; ft.style.setProperty("--fs","24px");
  var lines=lineCount(ph);
  if(lines>2){ ft.style.setProperty("--fs","22px"); lines=lineCount(ph); }
  if(lines<=2 && !fitsStrip(p,ft)){ ft.style.setProperty("--fs","22px"); if(!fitsStrip(p,ft)) lines=3; }
  if(lines>2){ p.className="paper card"; ft.style.setProperty("--fs",(s.length>70?"25px":"27px")); if(lineCount(ph)>5)p.classList.add("nohe"); }
  styleHeart(); heartCheck(p,ft);
}
var HEARTS=["M13.3 21.3C9.6 18 3.7 14.3 3.1 8.9C2.7 5.4 5.3 3 8.2 3.4C10.4 3.7 11.9 5.2 12.6 7C13.5 4.7 15.7 2.6 18.3 3C21.2 3.4 23 6.2 22.3 9.3C21.4 13.7 16.9 17.4 12.5 22C12 22.5 11.5 22.8 11 23","M12.8 21.6C9.2 18.4 3.2 14.6 3.4 9.3C3.5 5.6 6.4 3.4 9 4C10.9 4.4 12 5.8 12.9 7.5C13.9 5.2 16.2 3.1 18.7 3.6C21.6 4.2 23.2 7.2 22.2 10.2C20.9 14.4 16.6 17.6 13.2 21.8C13 22.2 12.7 22.6 12.2 22.9","M13 21C9.8 17.6 4 14 3.4 9.4C2.9 5.8 5.5 3.2 8.5 3.2C10.8 3.2 12.3 4.7 13 6.6C13.9 4.4 16 2.9 18.5 3.1C21.4 3.4 22.9 6.4 22.1 9.6C21.2 13.9 16.3 17.4 12 21.7C11.6 22.1 11.3 22.5 11.1 22.9"];
function styleHeart(){var n=(cur&&cur.n)||1,h=$("#heart");$("#heartP").setAttribute("d",HEARTS[n%3]);
  var r=((n*37)%23)-15, s=.94+((n*17)%11)/50, x=((n*13)%5)-2, y=((n*7)%4)-1;
  h.style.setProperty("--hr",r+"deg");h.style.setProperty("--hs",s);h.style.setProperty("--hx",x+"px");h.style.setProperty("--hy",y+"px")}
function fitsStrip(p,ft){ if(p.offsetWidth<=0)return true; var h=$("#fph").offsetHeight+$(".hn").offsetHeight+6; return h<=p.offsetHeight*.66 }
function textRects(ft){var out=[],w=document.createTreeWalker(ft,NodeFilter.SHOW_TEXT),n;while(n=w.nextNode()){var r=document.createRange();r.selectNodeContents(n);Array.prototype.forEach.call(r.getClientRects(),function(x){if(x.width>1)out.push(x)})}return out}
function heartCheck(p,ft){
  /* prioridad a la legibilidad: si el texto invade la esquina del corazón, se oculta */
  p.classList.remove("nohe"); if(ft.offsetWidth<=0)return;
  var h=$("#heart").getBoundingClientRect();
  var bad=textRects(ft).some(function(r){return !(r.right<h.left-6||r.left>h.right+6||r.bottom<h.top-4||r.top>h.bottom+4)});
  if(bad||(p.classList.contains("card")&&lineCount($("#fph"))>5))p.classList.add("nohe");
}
function lineCount(el){
  if(el.offsetWidth>0){var rg=document.createRange();rg.selectNodeContents(el);var tops={};Array.prototype.forEach.call(rg.getClientRects(),function(r){if(r.width>1)tops[Math.round(r.top/6)]=1});var n=Object.keys(tops).length;if(n)return n}
  var c=el.cloneNode(true),w=el.parentElement.getBoundingClientRect().width||340;
  c.style.cssText="position:absolute;visibility:hidden;left:-9999px;top:0;width:"+(w*0.76)+"px;padding:0;font-size:"+getComputedStyle(el).fontSize+";line-height:1.28;font-family:var(--serif);text-align:center;text-wrap:balance";
  document.body.appendChild(c); var lh=parseFloat(getComputedStyle(c).fontSize)*1.28,n2=Math.round(c.getBoundingClientRect().height/lh); c.remove(); return n2;
}

function buildCrumbs(){
  var box=$("#crumbs"); box.innerHTML="";
  var P=[[-34,56,-40,"assets/crumb-01.webp",22],[30,70,50,"assets/crumb-02.webp",18],[-8,92,20,"assets/crumb-03.webp",20],[56,44,-25,"assets/crumb-04.webp",16],[-60,38,70,"assets/crumb-05.webp",12]];
  P.forEach(function(p){var i=document.createElement("img");i.className="crumb";i.alt="";i.src=p[3];i.style.setProperty("--dx",p[0]+"px");i.style.setProperty("--dy",p[1]+"px");i.style.setProperty("--r",p[2]+"deg");i.style.setProperty("--s",p[4]+"px");box.appendChild(i)});
}

/* ---------- flujo: un toque, una fortuna ---------- */
async function choose(i){
  if(busy)return; busy=true; track("tap");
  var g=$("#gallito"),faces=document.querySelectorAll(".face");
  idleStop(); faces[i].classList.add("sel"); g.classList.add("press");
  cur=pick(); state="reveal";
  await sleep(100);
  g.classList.remove("press"); g.classList.add("out");
  var rv=$("#rv"),acts=$("#acts");
  rv.className="rv"; acts.classList.add("hide"); buildCrumbs();
  showFortuneText();
  await sleep(250);
  $("#sEntry").hidden=true; $("#sReveal").hidden=false; showFortuneText();
  window.scrollTo(0,0);
  track("cookie");
  if(RM){rv.classList.add("static","shown"); acts.classList.remove("hide"); focusFortune(); busy=false; return}
  rv.classList.add("run"); await sleep(120);
  rv.classList.add("tremor"); await sleep(200);
  rv.classList.remove("tremor"); rv.classList.add("broke"); await sleep(350);
  rv.classList.add("shown"); await sleep(420);
  acts.classList.remove("hide"); focusFortune(); busy=false;
}
function focusFortune(){var f=$("#ftext");try{f.focus({preventScroll:true})}catch(_){}}
function again(){
  if(busy)return; closeAll();
  var g=$("#gallito");
  $("#sReveal").hidden=true; $("#sEntry").hidden=false; $("#rv").className="rv"; $("#acts").classList.remove("hide");
  g.classList.remove("out","press"); document.querySelectorAll(".face").forEach(function(b){b.classList.remove("sel")});
  state="entry"; window.scrollTo(0,0); idleStart();
  var f=document.querySelector(".face"); try{f.focus({preventScroll:true})}catch(_){}
}

/* ---------- hojas (bottom sheets) ---------- */
function openD(d){ if(!d.open){ if(d.showModal)d.showModal(); else d.setAttribute("open","")} }
function closeAll(){document.querySelectorAll("dialog[open]").forEach(function(d){d.close()})}
function buildBack(){
  if(!cur)return; var t=T[lang],f=F(cur),b=$("#backBody"); b.innerHTML="";
  function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;b.appendChild(e);return e}
  el("p","lab first",t.expl); el("p","why",f.why);
  el("div","rule");
  el("p","lab",t.whyHan);
  var row=el("div","hrow"),c1=document.createElement("div"),c2=document.createElement("p");c1.className="hcol";c2.className="hanTxt";c2.textContent=t.hanTxt;row.appendChild(c1);row.appendChild(c2);
  function cel(cls,text){var e=document.createElement("p");e.className=cls;e.textContent=text;c1.appendChild(e)}
  cel("han",cur.han); cel("rom",cur.rom); cel("mean",lang==="es"?"«"+f.mean+"»":"“"+f.mean+"”");
  el("div","rule");
  el("p","lab",t.song); var s=el("p","song"); s.appendChild(document.createTextNode(cur.song+" · ")); var i=document.createElement("i");i.textContent=cur.artist;s.appendChild(i);
  if(f.dat)el("p","dat",f.dat);
  $("#dBack .han").setAttribute("lang","ko");
}
document.addEventListener("click",function(e){
  var d=e.target; if(d.tagName==="DIALOG"){d.close();return}
  if(e.target.closest&&e.target.closest("[data-close]")){e.target.closest("dialog").close()}
});

/* ---------- compartir ---------- */
function shareUrl(src){var u=new URL(location.href);u.search="";u.hash="";u.searchParams.set("src",src);u.searchParams.set("v","2");if(lang==="en")u.searchParams.set("lang","en");return u.toString()}
function copyText(o){
  var t=T[lang],f=F(o);
  return "🥠 "+f.phrase+" — "+o.han+"\n("+o.han+" = "+o.rom+", \""+f.mean+"\" · "+t.insp+" "+o.song+" · "+o.artist+")";
}
function status(m){$("#shStatus").textContent=m}
async function wa(text){
  /* en celular: menú nativo de compartir (maneja bien los emojis); en compu: WhatsApp Web */
  var mobile=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  if(mobile&&navigator.share){try{await navigator.share({text:text});return}catch(e){if(e&&e.name==="AbortError")return}}
  window.open("https://api.whatsapp.com/send?text="+encodeURIComponent(text),"_blank","noopener");
}
async function doCopy(){
  var s=copyText(cur); track("copy");
  try{await navigator.clipboard.writeText(s);status(T[lang].copied)}
  catch(_){try{var ta=document.createElement("textarea");ta.value=s;ta.setAttribute("readonly","");ta.style.cssText="position:fixed;opacity:0";document.body.appendChild(ta);ta.select();var ok=document.execCommand("copy");ta.remove();status(ok?T[lang].copied:T[lang].copyfail)}catch(__){status(T[lang].copyfail)}}
}

/* ---------- postales 1080×1080 generadas con el texto real ---------- */
var imgCache={},assetCache={};
var FAM={serif:'"Source Serif 4", Georgia, serif',ui:'"Nunito Sans", system-ui, sans-serif',ko:'"Noto Sans KR", "Apple SD Gothic Neo", sans-serif'};
function loadImg(src){if(assetCache[src])return assetCache[src];return assetCache[src]=new Promise(function(res){var i=new Image();i.onload=function(){res(i)};i.onerror=function(){res(null)};i.src=src})}
async function ensureFonts(o){
  var sample=o.han+" "+o.es+o.en+"áéíóúñ¿¡“”’«»♪";
  var specs=['400 40px "Source Serif 4"','italic 400 40px "Source Serif 4"','600 40px "Noto Sans KR"','400 40px "Noto Sans KR"','700 24px "Nunito Sans"','600 24px "Nunito Sans"'];
  try{await Promise.race([Promise.all(specs.map(function(s){return document.fonts.load(s,sample)})),new Promise(function(r){setTimeout(r,2500)})])}catch(_){}
}
function wrap(ctx,text,maxW){
  var words=text.split(" "),lines=[],line="";
  words.forEach(function(w){var t=line?line+" "+w:w; if(ctx.measureText(t).width<=maxW||!line){line=t}else{lines.push(line);line=w}});
  if(line)lines.push(line); return lines;
}
function widest(ctx,lines){return Math.max.apply(null,lines.map(function(l){return ctx.measureText(l).width}))}
function fit(ctx,text,o){
  var px=o.max,lines;
  for(;px>=o.min;px-=2){ctx.font=o.style+" "+o.weight+" "+px+"px "+o.fam; lines=wrap(ctx,text,o.maxW); if(lines.length<=o.maxLines&&widest(ctx,lines)<=o.maxW)break}
  if(px<o.min){px=o.min;ctx.font=o.style+" "+o.weight+" "+px+"px "+o.fam;lines=wrap(ctx,text,o.maxW)}
  return {px:px,lines:lines};
}
function spaced(ctx,on){if("letterSpacing" in ctx)ctx.letterSpacing=on?"6px":"0px"}
function drawLines(ctx,lines,x,y,lh,align){ctx.textAlign=align||"left";lines.forEach(function(l,i){ctx.fillText(l,x,y+i*lh)})}
function mk(){var c=document.createElement("canvas");c.width=c.height=1080;return c}
var M=100,W=1080,H=1080;
function label(ctx,color){ctx.fillStyle=color;ctx.textBaseline="alphabetic";ctx.font="700 28px "+FAM.ui;spaced(ctx,true);ctx.textAlign="left";ctx.fillText(T[lang].label,M,128);spaced(ctx,false)}
function sig(ctx,color){ctx.fillStyle=color;ctx.textAlign="left";ctx.font="italic 400 40px "+FAM.serif;ctx.fillText(T[lang].sig,M,H-96)}
function songLine(o){return "♪ "+o.song+" · "+o.artist}

function card1(o,f){
  var c=mk(),ctx=c.getContext("2d");
  ctx.fillStyle="#F5F5F0";ctx.fillRect(0,0,W,H);
  ctx.strokeStyle="rgba(10,14,63,.2)";ctx.lineWidth=2.5;ctx.strokeRect(38,38,W-76,H-76);
  label(ctx,"#6B4FBB");
  var r=fit(ctx,f.phrase,{style:"normal",weight:400,fam:FAM.serif,max:108,min:56,maxW:W-2*M,maxLines:6});
  var lh=r.px*1.26,bh=r.lines.length*lh,y0=200+(700-bh)/2+r.px*.85;
  ctx.fillStyle="#0A0E3F";drawLines(ctx,r.lines,M,y0,lh,"left");
  sig(ctx,"#0A0E3F"); return c;
}
function paperPath(ctx,img,x,y,w,h,mode){
  /* mode strip: imagen completa; card: franjas arriba/abajo + papel plano */
  if(mode==="strip"){ctx.drawImage(img,x,y,w,h);return}
  var s=w/1120,sl=100,srcH=sl/s;
  ctx.fillStyle="#E8E7E0";ctx.fillRect(x+6,y+sl-2,w-12,h-2*sl+4);
  ctx.drawImage(img,0,0,1120,srcH,x,y,w,sl);
  ctx.drawImage(img,0,400-srcH,1120,srcH,x,y+h-sl,w,sl);
}
function card2(o,f,imgs){
  var c=mk(),ctx=c.getContext("2d");
  ctx.fillStyle="#0A0E3F";ctx.fillRect(0,0,W,H);
  label(ctx,"#D4C5F9");
  var pw=875,ph=Math.round(pw/2.8),mode="strip",tx=pw*.76;
  var r=fit(ctx,f.phrase,{style:"normal",weight:400,fam:FAM.serif,max:54,min:40,maxW:tx,maxLines:2});
  if(r.lines.length>2||widest(ctx,r.lines)>tx){
    mode="card";r=fit(ctx,f.phrase,{style:"normal",weight:400,fam:FAM.serif,max:52,min:38,maxW:tx,maxLines:6});
    ph=Math.max(ph,Math.round(r.lines.length*r.px*1.3+150));
  }
  var px0=(W-pw)/2,py0=158;
  /* bloques inferiores */
  var hanFit=fit(ctx,o.han,{style:"normal",weight:600,fam:FAM.ko,max:76,min:46,maxW:W-2*M,maxLines:1});
  var romTxt=o.rom+" · "+f.mean, romFit=fit(ctx,romTxt,{style:"italic",weight:400,fam:FAM.serif,max:40,min:28,maxW:W-2*M,maxLines:1});
  var songFit=fit(ctx,songLine(o),{style:"normal",weight:600,fam:FAM.ui,max:30,min:22,maxW:W-2*M,maxLines:1});
  var bottomH=hanFit.px+14+romFit.px+14+songFit.px;           // hangul + rom + canción
  var limit=H-96-58;                                           // por encima de la firma
  var cw=729,over=.276,under=.718,ovl=54;
  for(;cw>=420;cw-=10){var vt=py0+ph-ovl,vb=vt+(under-over)*cw; if(vb+34+bottomH<=limit)break}
  var vt2=py0+ph-ovl, boxTop=vt2-over*cw, boxX=(W-cw)/2;
  /* papel (con sombra) */
  ctx.save();ctx.translate(W/2,py0+ph/2);ctx.rotate(-2*Math.PI/180);ctx.shadowColor="rgba(2,3,26,.55)";ctx.shadowBlur=28;ctx.shadowOffsetY=14;
  paperPath(ctx,imgs.strip,-pw/2,-ph/2,pw,ph,mode);ctx.restore();
  ctx.save();ctx.translate(W/2,py0+ph/2);ctx.rotate(-2*Math.PI/180);
  ctx.fillStyle="#0A0E3F";ctx.textAlign="center";ctx.font=r.px*1+"px serif";
  ctx.font="normal 400 "+r.px+"px "+FAM.serif; var lh=r.px*1.3; drawLines(ctx,r.lines,0,-((r.lines.length-1)*lh)/2+r.px*.33,lh,"center");
  /* corazón dibujado a mano, igual que en la pantalla; se omite si el texto llega a esa esquina */
  if(!(mode==="card"&&(widest(ctx,r.lines)>650||r.lines.length>5))){
    var n=o.n||1,hr=((n*37)%23)-15,hs=.94+((n*17)%11)/50,hx=((n*13)%5)-2,hy=((n*7)%4)-1;
    ctx.save();ctx.translate(pw/2-82+hx*2,ph/2-(mode==="card"?52:66)+hy*2);ctx.rotate(hr*Math.PI/180);ctx.scale(1.9*hs,1.9*hs);ctx.translate(-13,-12);
    ctx.strokeStyle="#6B4FBB";ctx.lineWidth=1.9;ctx.lineCap="round";ctx.lineJoin="round";ctx.stroke(new Path2D(HEARTS[n%3]));ctx.restore();
  }
  ctx.restore();
  /* galleta: dos mitades separadas */
  [["L",-1],["R",1]].forEach(function(a){var im=imgs["h"+a[0]],s=a[1];ctx.save();ctx.translate(boxX+cw/2,boxTop+cw*.6);ctx.translate(s*cw*.045,0);ctx.rotate(s*4.5*Math.PI/180);ctx.drawImage(im,-cw/2,-cw*.6,cw,cw);ctx.restore()});
  /* migajas */
  [[-.34,.72,.07,imgs.c1],[.33,.76,.06,imgs.c2],[-.29,.86,.065,imgs.c3]].forEach(function(m){ctx.drawImage(m[3],W/2+m[0]*cw-m[2]*cw/2,boxTop+m[1]*cw,m[2]*cw*1.2,m[2]*cw*1.2)});
  var vb2=vt2+(under-over)*cw, y=vb2+34+hanFit.px*.82;
  ctx.fillStyle="#00D9C0";ctx.font="normal 600 "+hanFit.px+"px "+FAM.ko;ctx.textAlign="center";ctx.fillText(o.han,W/2,y);
  y+=14+romFit.px;ctx.fillStyle="#D4C5F9";ctx.font="italic 400 "+romFit.px+"px "+FAM.serif;ctx.fillText(romTxt,W/2,y);
  y+=14+songFit.px;ctx.fillStyle="#F5F5F0";ctx.font="normal 600 "+songFit.px+"px "+FAM.ui;ctx.fillText(songLine(o),W/2,y);
  sig(ctx,"#D4C5F9"); return c;
}
function card3(o,f){
  var c=mk(),ctx=c.getContext("2d");
  ctx.fillStyle="#D4C5F9";ctx.fillRect(0,0,W,H);
  label(ctx,"#0A0E3F");
  var hf=fit(ctx,o.han,{style:"normal",weight:600,fam:FAM.ko,max:260,min:110,maxW:690,maxLines:1});
  var tw=ctx.measureText(o.han).width, cy=348;
  ctx.fillStyle="#0A0E3F";ctx.textAlign="center";ctx.textBaseline="alphabetic";ctx.fillText(o.han,W/2,cy+hf.px*.34);
  /* trazo a mano alrededor del hangul */
  var rx=Math.min(W/2-70,tw/2*1.18+56),ry=hf.px*.62+28;
  ctx.save();ctx.strokeStyle="#0A0E3F";ctx.lineWidth=8;ctx.lineCap="round";ctx.beginPath();
  for(var t=-.35;t<=2*Math.PI+.25;t+=.05){var k=1+.035*Math.sin(3*t)-.02*Math.cos(2*t),x=W/2+rx*k*Math.cos(t-.6)+ (t>5?-10:0),y=cy+ry*k*Math.sin(t-.6)+(t>5?-8:0);if(t<=-.34)ctx.moveTo(x,y);else ctx.lineTo(x,y)}
  ctx.stroke();ctx.restore();
  var y=cy+ry+78;
  var rf=fit(ctx,o.rom,{style:"italic",weight:400,fam:FAM.serif,max:52,min:34,maxW:W-2*M,maxLines:1});
  ctx.fillStyle="#0A0E3F";ctx.font="italic 400 "+rf.px+"px "+FAM.serif;ctx.textAlign="center";ctx.fillText(o.rom,W/2,y);
  var mf=fit(ctx,f.mean,{style:"normal",weight:400,fam:FAM.serif,max:70,min:36,maxW:W-2*M,maxLines:2});
  y+=14+mf.px;ctx.font="normal 400 "+mf.px+"px "+FAM.serif;var lh=mf.px*1.15;drawLines(ctx,mf.lines,W/2,y,lh,"center");y+=(mf.lines.length-1)*lh;
  var pf=fit(ctx,f.phrase,{style:"normal",weight:400,fam:FAM.serif,max:42,min:30,maxW:820,maxLines:3});
  y+=44+pf.px;ctx.font="normal 400 "+pf.px+"px "+FAM.serif;drawLines(ctx,pf.lines,W/2,y,pf.px*1.32,"center");y+=(pf.lines.length-1)*pf.px*1.32;
  var sf=fit(ctx,songLine(o),{style:"normal",weight:700,fam:FAM.ui,max:30,min:22,maxW:W-2*M,maxLines:1});
  ctx.fillStyle="#0A0E3F";ctx.font="normal 700 "+sf.px+"px "+FAM.ui;ctx.textAlign="center";ctx.fillText(songLine(o),W/2,Math.min(y+60,H-96-54));
  sig(ctx,"#0A0E3F"); return c;
}
async function makeCards(o){
  var key=o.n+lang; if(imgCache[key])return imgCache[key];
  await ensureFonts(o);
  var f=F(o);
  var imgs={strip:await loadImg("assets/paper-strip.webp"),hL:await loadImg("assets/cookie-left.webp"),hR:await loadImg("assets/cookie-right.webp"),c1:await loadImg("assets/crumb-01.webp"),c2:await loadImg("assets/crumb-02.webp"),c3:await loadImg("assets/crumb-03.webp")};
  var cs=[card1(o,f),card2(o,f,imgs),card3(o,f)];
  var blobs=await Promise.all(cs.map(function(c){return new Promise(function(r){c.toBlob(r,"image/png")})}));
  return imgCache[key]=blobs;
}
async function openShare(){
  var t=T[lang],th=$("#thumbs"); th.innerHTML=""; status("");
  var names=[t.i1,t.i2,t.i3],ph=[];
  names.forEach(function(n){var d=document.createElement("div");d.className="thumb";d.innerHTML='<div class="ph"></div>'+n;th.appendChild(d);ph.push(d)});
  openD($("#dShare"));
  var blobs;
  try{blobs=await makeCards(cur)}catch(e){blobs=null}
  th.innerHTML="";
  if(!blobs||blobs.some(function(b){return !b})){th.innerHTML='<p class="shfail">'+t.imgfail+'</p>';return}
  blobs.forEach(function(b,i){
    var url=URL.createObjectURL(b),btn=document.createElement("button");btn.type="button";btn.className="thumb";btn.setAttribute("aria-label",names[i]+": "+F(cur).phrase);
    var im=document.createElement("img");im.src=url;im.alt="";btn.appendChild(im);btn.appendChild(document.createTextNode(names[i]));
    btn.addEventListener("click",function(){saveImg(b,i)});th.appendChild(btn);
  });
}
async function saveImg(blob,i){
  var fn="fortuna-2027-"+["frase","historia","palabra"][i]+".png";
  try{var file=new File([blob],fn,{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file]});status(T[lang].saved);return}}catch(e){if(e&&e.name==="AbortError")return}
  var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=fn;document.body.appendChild(a);a.click();a.remove();status(T[lang].saved);
}

/* ---------- eventos ---------- */
document.querySelectorAll(".face").forEach(function(b){b.addEventListener("click",function(){choose(+b.dataset.i)})});
document.querySelectorAll(".langs button").forEach(function(b){b.addEventListener("click",function(){setLang(b.dataset.lang)})});
$("#bBack").addEventListener("click",function(){buildBack();openD($("#dBack"))});
$("#bShare").addEventListener("click",openShare);
$("#bAgain").addEventListener("click",again);
$("#bAbout").addEventListener("click",function(){openD($("#dAbout"))});
$("#oGift").addEventListener("click",function(){track("wa_gift");wa(T[lang].giftMsg+"\n"+shareUrl("regalo"))});
$("#oSend").addEventListener("click",function(){track("wa_fortune");wa(copyText(cur)+"\n"+shareUrl("fortuna"))});
$("#oCopy").addEventListener("click",doCopy);
document.addEventListener("visibilitychange",function(){if(document.hidden)idleStop()});

/* ---------- inicio ---------- */
applyLang(); idleStart(); track("open");
if(window.matchMedia){var mq=matchMedia("(prefers-reduced-motion: reduce)");mq.addEventListener&&mq.addEventListener("change",function(e){RM=e.matches;if(RM)idleStop()})}
window.FT_DEBUG={D:D,show:function(n){cur=D[n-1];$("#sEntry").hidden=true;$("#sReveal").hidden=false;buildCrumbs();var rv=$("#rv");rv.className="rv static shown";$("#acts").classList.remove("hide");showFortuneText();buildBack()},setLang:setLang,makeCards:makeCards,getCur:function(){return cur}};
})();
