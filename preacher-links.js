/* Clickable preacher names (flag link_preacher_names). Links a sermon's preacher to preachers.html#<slug> on pages drawn by JavaScript. */
(function(){
var M={"g":{"Jesse Orttel":"jesse-orttel","Brett Vande Hoef":"brett-vande-hoef","Jamie Walton":"jamie-walton","John Battern":"john-battern","Caleb Winebrinner":"caleb-winebrinner","Sally Ites":"sally-ites","Brett Vande Hoff":"brett-vande-hoff","Dave VanderLeest":"dave-vanderleest","David VanderLeest":"david-vanderleest","Becky Shultz":"becky-shultz","Brandon Morrow":"brandon-morrow","John Winebrinner":"john-winebrinner","Brennon Kok":"brennon-kok","Lin Van Hofwegen":"lin-van-hofwegen","Jesse Orttel and Caleb Winebrinner":"jesse-orttel-and-caleb-winebrinner","Brandon Morrow and Jesse Orttel":"brandon-morrow-and-jesse-orttel","Samantha Livermore and Brandon Morrow":"samantha-livermore-and-brandon-morrow","Pastor Gina Spohnheimer":"gina-spohnheimer","Jeff Griffith":"jeff-griffith","Rev. Dr. Travis West":"travis-west","Jayci De Wit":"jayci-de-wit","Ross Van Kley":"ross-van-kley","Rev. Josh Van Leeuwen":"josh-van-leeuwen","Jeremy Maassen":"jeremy-maassen","Tyler Pottebaum":"tyler-pottebaum","Pastor Mark Cercone":"mark-cercone","Rev. Missy Dokter":"missy-dokter","Trenton Bass":"trenton-bass","Dr. James Runcorn":"james-runcorn","Pastor James Runcorn":"james-runcorn","Pastor Chris Soodsma":"chris-soodsma","Pastor Jay Van Gelder":"jay-van-gelder","Rob Roozeboom":"rob-roozeboom","Deb Mechler":"deb-mechler","Pastor Nicholas Hanges":"nicholas-hanges","Rev. Mark Schwarz":"mark-schwarz","Pastor Greg Alderman":"greg-alderman","Rev. Greg Alderman":"greg-alderman","Pastor Roger Kamstra":"roger-kamstra","Chris Anderson":"chris-anderson","Terry Stevens":"terry-stevens","Sean Sherrod":"sean-sherrod","Dr. Tim Rupp":"tim-rupp","Arvin Druvenga":"arvin-druvenga","Pastor Jesse Henkle":"jesse-henkle","Jesse Henkle":"jesse-henkle","Dale Zevenbergen":"dale-zevenbergen","Pastor Keith Sietstra":"keith-sietstra","Keith Sietstra":"keith-sietstra","Jon Pausley":"jon-pausley","Pastor Brian Hoekstra":"brian-hoekstra","Brian Hoekstra":"brian-hoekstra","Pastor Marlin Van Schepen":"marlin-van-schepen","Bobby Van Otterloo":"bobby-van-otterloo","Pastor Bobby Van Otterloo":"bobby-van-otterloo","Pastor Jamie Dykstra":"jamie-dykstra","Pastor Cy McMahon":"cy-mcmahon","Pastor Chris Godfredsen":"chris-godfredsen","Rev. Wayne Van Regenmorter":"wayne-van-regenmorter","Dan Kruse":"dan-kruse","Josh Vermeer":"josh-vermeer","Tom Smith":"tom-smith","Chris Van Beek":"chris-van-beek","Merlyn Sandbulte":"merlyn-sandbulte","Luke Francois":"luke-francois","Mason Van Beek":"mason-van-beek","Tanner Van Beek":"tanner-van-beek","Dustin Brown":"dustin-brown","Pastor Thomas Kunkel":"thomas-kunkel"},"c":{"Hope Reformed Church":{"Pastor James":"james-hope-reformed-church"},"New Life Reformed Church":{"Pastor Bobby":"bobby-new-life-reformed-church","Pastor Dan":"dan-new-life-reformed-church"}},"n":["Good News Community Church","Hull First Reformed Church","Hope Reformed Church","Central Reformed Church","New Life Reformed Church","CenterPoint Church","Faith Church"]},G=M.g,C=M.c;
var BASE=/\/(churches|songs|s)\/[^\/]*$/.test(location.pathname)?'../':'';
function slug(church,name){name=String(name||'').replace(/\s+/g,' ').trim();if(!name)return '';var V=[name,name.replace(/\u2019/g,"'"),name.replace(/'/g,'\u2019')];for(var i=0;i<V.length;i++){var nm=V[i];if(church&&C[church]&&C[church][nm])return C[church][nm];if(G[nm])return G[nm];}return '';}
function mk(sl,text){var a=document.createElement('a');a.className='plink';a.href=BASE+'preachers.html#'+sl;a.textContent=text;
  a.addEventListener('click',function(e){e.stopPropagation();});return a;}
function h1(){var t=document.querySelector('header h1');return t?t.textContent.trim():'';}
function churchOf(elm){
  var card=elm.closest?elm.closest('.rc,tr,li'):null;
  if(card){var c=card.querySelector('.rch,td.church');if(c&&c.textContent.trim())return c.textContent.trim();
    var sm=card.querySelector('small');if(sm){var ps=sm.textContent.split(' \u00b7 ');if(ps.length>=3)return ps[1].trim();}
    var g=card.closest('details.calgrp');if(g){var sb=g.querySelector('summary b');if(sb)return sb.textContent.trim();}}
  var d=elm.closest?elm.closest('details.ser'):null;
  if(d){var h=d.previousElementSibling;while(h&&h.tagName!=='H2')h=h.previousElementSibling;if(h)return h.textContent.trim();}
  if(/\/churches\/[^\/]*$/.test(location.pathname))return h1();
  return '';}
function linkRm(d){
  if(d.querySelector('a.plink')||d.className!=='rm')return;
  var f=d.firstChild;if(!f||f.nodeType!==3)return;
  var v=f.nodeValue,name,pre='';
  if(v.indexOf('Pastor: ')===0){pre='Pastor: ';name=v.slice(8);}
  else{name=v;var cut=name.indexOf(' \u00b7 ');if(cut>=0)name=name.slice(0,cut);}
  if(!name.trim())return;
  var sl=slug(churchOf(d),name);if(!sl)return;
  var rest=v.slice(pre.length+name.length),a=mk(sl,name);
  f.nodeValue=pre;
  if(rest){var rn=document.createTextNode(rest);d.insertBefore(rn,f.nextSibling);d.insertBefore(a,rn);}else d.insertBefore(a,f.nextSibling);
}
function linkTd(td){if(td.querySelector('a.plink'))return;var name=td.textContent;if(!name.trim()||td.childNodes.length!==1)return;
  var tr=td.parentNode,c=tr.querySelector?tr.querySelector('td.church'):null;var sl=slug(c?c.textContent.trim():'',name);if(!sl)return;
  td.textContent='';td.appendChild(mk(sl,name));}
function linkTail(elm,needChurch){
  if(elm.querySelector('a.plink')||elm.querySelector('a[href*="preachers.html#"]'))return;
  var last=elm.lastChild;if(!last||last.nodeType!==3)return;var v=last.nodeValue,i=v.lastIndexOf(' \u00b7 ');if(i<0)return;
  var name=v.slice(i+3);if(!name.trim())return;
  var ch='';if(needChurch){var a0=elm.querySelector('a[href*="churches/"]');ch=a0?a0.textContent.trim():'';}else ch=churchOf(elm);
  var sl=slug(ch,name);if(!sl)return;last.nodeValue=v.slice(0,i+3);elm.appendChild(mk(sl,name));}
function scan(root){if(!root||!root.querySelectorAll)return;var n,i;
  n=root.querySelectorAll('td.pastor');for(i=0;i<n.length;i++)linkTd(n[i]);
  n=root.querySelectorAll('div.rm');for(i=0;i<n.length;i++)linkRm(n[i]);
  n=root.querySelectorAll('ul.sgx li small');for(i=0;i<n.length;i++)linkTail(n[i],false);
  n=root.querySelectorAll('p.meta');for(i=0;i<n.length;i++)linkTail(n[i],true);}
var pend=false;function later(){if(pend)return;pend=true;setTimeout(function(){pend=false;try{scan(document);}catch(e){}},0);}
function start(){var st=document.createElement('style');
  st.textContent='a.plink{color:var(--link);text-decoration:underline;text-decoration-style:dotted;text-underline-offset:2px;-webkit-tap-highlight-color:rgba(128,128,128,.25)}a.plink:hover,a.plink:focus-visible{text-decoration-style:solid}';
  (document.head||document.documentElement).appendChild(st);
  try{scan(document);}catch(e){}
  if(window.MutationObserver)new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var a=ms[i].addedNodes;for(var j=0;j<a.length;j++){if(a[j].nodeType===1&&!(a[j].classList&&a[j].classList.contains('plink'))){later();return;}}}}).observe(document.body,{childList:true,subtree:true});}
function reveal(){if(!/preachers\.html$/.test(location.pathname)||!location.hash||location.hash.length<2)return;setTimeout(function(){var v=document.getElementById('view'),h=v&&v.querySelector('h2');
  if(!h||!/\u2014/.test(h.textContent))return;var r=h.getBoundingClientRect();if(r.top>window.innerHeight*0.4||r.top<0){try{h.scrollIntoView({block:'start'});window.scrollBy(0,-12);}catch(e){h.scrollIntoView();}}
  h.style.scrollMarginTop='12px';h.style.background='var(--soft)';h.style.borderRadius='8px';h.style.padding='4px 8px';h.style.marginLeft='-8px';h.setAttribute('tabindex','-1');},60);}
window.addEventListener('hashchange',reveal);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){start();reveal();});else{start();reveal();}
})();
