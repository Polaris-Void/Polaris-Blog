(function(){
"use strict";
const DATA=window.PB_DATA||[];
const I18N={
 en:{tagline:"Independent articles",foot:"Polaris Blog — independent articles in English and Persian.",kicker:"Science · Culture · History · Technology",heroA:"Independent articles,",heroB:"read with attention.",hero:"Carefully researched long-form writing in English and Persian — online or offline, with sources and a full image gallery in every piece.",read:"Read the articles",articles:"Articles",languages:"Languages",sections:"Sections each",search:"Search articles…",all:"All",featured:"Featured",min:"min read",sectionsWord:"sections",back:"All articles",toc:"Contents",copy:"Copy link",copied:"Copied ✓",prev:"Previous article",next:"Next article",gallery:"Gallery",noResult:"No article matches your search.",sortNew:"Newest first",sortOld:"Oldest first",sortRead:"Reading time",sortTitle:"Title A–Z",results:"articles shown",openImage:"Open image",close:"Close",prevImg:"Previous image",nextImg:"Next image",smaller:"Smaller text",larger:"Larger text",sort:"Sort articles",theme:"Toggle theme",home:"Polaris Blog home"},
 fa:{tagline:"مقاله‌های مستقل",foot:"Polaris Blog — مقاله‌های مستقل به انگلیسی و فارسی.",kicker:"علم · فرهنگ · تاریخ · فناوری",heroA:"مقاله‌های مستقل،",heroB:"برای خواندن با تأمل.",hero:"نوشته‌های مفصل و دقیق‌پژوهش‌شده به انگلیسی و فارسی؛ آنلاین یا آفلاین، با منابع و نگارخانهٔ کامل تصاویر در هر مقاله.",read:"خواندن مقاله‌ها",articles:"مقاله",languages:"زبان",sections:"بخش در هر مقاله",search:"جست‌وجوی مقاله‌ها…",all:"همه",featured:"منتخب",min:"دقیقه مطالعه",sectionsWord:"بخش",back:"همهٔ مقاله‌ها",toc:"فهرست بخش‌ها",copy:"کپی پیوند",copied:"کپی شد ✓",prev:"مقالهٔ قبلی",next:"مقالهٔ بعدی",gallery:"نگارخانه",noResult:"مقاله‌ای با این جست‌وجو پیدا نشد.",sortNew:"تازه‌ترین اول",sortOld:"قدیمی‌ترین اول",sortRead:"زمان مطالعه",sortTitle:"عنوان الفبا",results:"مقاله نمایش داده شد",openImage:"باز کردن تصویر",close:"بستن",prevImg:"تصویر قبلی",nextImg:"تصویر بعدی",smaller:"متن کوچک‌تر",larger:"متن بزرگ‌تر",sort:"مرتب‌سازی مقاله‌ها",theme:"تغییر تم",home:"صفحهٔ اصلی Polaris Blog"}
};
const store={get(k,d){try{return localStorage.getItem(k)||d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const QS=new URLSearchParams(location.search);
let lang=(QS.get("lang")||store.get("pb-lang","en"))==="fa"?"fa":"en";
let theme=(QS.get("theme")||store.get("pb-theme","dark"))==="light"?"light":"dark";
let fs=parseFloat(store.get("pb-fs","1.08"))||1.08;
let query="",cat="all",sort="new",currentSlug=null;
const $=s=>document.querySelector(s), app=$("#app");
const esc=s=>String(s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const t=()=>I18N[lang];
const arrowBack=()=>lang==="fa"?"→":"←";
function applyChrome(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==="fa"?"rtl":"ltr";
 document.documentElement.dataset.theme=theme;
 const mc=document.querySelector('meta[name="theme-color"]');
 if(mc)mc.setAttribute("content",theme==="dark"?"#232329":"#efeee8");
 $("#tagline").textContent=t().tagline;$("#footText").textContent=t().foot;
 $("#langEn").classList.toggle("on",lang==="en");$("#langFa").classList.toggle("on",lang==="fa");
 $("#themeBtn").setAttribute("aria-label",t().theme);
 $(".brand").setAttribute("aria-label",t().home);
 $(".lb-close").setAttribute("aria-label",t().close);
 $(".lb-prev").setAttribute("aria-label",t().prevImg);
 $(".lb-next").setAttribute("aria-label",t().nextImg);
 const cats=[...new Map(DATA.map(a=>[a.catkey,a[lang].category])).entries()];
 $("#topnav").innerHTML=`<button data-cat="all" class="${cat==="all"?"on":""}">${t().all}</button>`+cats.map(([k,v])=>`<button data-cat="${k}" class="${cat===k?"on":""}">${esc(v)}</button>`).join("");
 $("#topnav").querySelectorAll("button").forEach(b=>b.onclick=()=>{cat=b.dataset.cat;if(location.hash&&location.hash!=="#/")location.hash="#/";else render();});
}
function metaHtml(d,a){
 return `<span class="cat">${esc(d.category)}</span><span><b class="val">${d.sections.length}</b> ${t().sectionsWord}</span><span><b class="val">${d.reading}</b> ${t().min}</span>${a.date?`<span class="val">${a.date}</span>`:""}`;
}
function card(a,i,featured){
 const d=a[lang],num=String(DATA.indexOf(a)+1).padStart(2,"0");
 return `<article class="card ${featured?"featured":""}">
  <a class="thumb" href="#/article/${a.slug}" aria-label="${esc(d.title)}"><img src="${a.cover}" alt="${esc(d.coverAlt)}" loading="${i<2?"eager":"lazy"}"><span class="badge">${esc(d.category)}${featured?" · "+t().featured:""}</span><span class="num" aria-hidden="true">${num}</span></a>
  <div class="body"><h2><a href="#/article/${a.slug}">${esc(d.title)}</a></h2><p>${esc(d.subtitle)}</p>
  <div class="meta">${metaHtml(d,a)}</div></div></article>`;
}
function home(){
 currentSlug=null;
 const cats=[...new Map(DATA.map(a=>[a.catkey,a[lang].category])).entries()];
 let list=DATA.filter(a=>(cat==="all"||a.catkey===cat)&&(!query||(a[lang].title+" "+a[lang].subtitle+" "+a[lang].plain+" "+(a[lang].tags||[]).join(" ")).toLowerCase().includes(query.toLowerCase())));
 if(sort==="old")list=[...list].reverse();
 if(sort==="read")list=[...list].sort((x,y)=>x[lang].reading-y[lang].reading);
 if(sort==="title")list=[...list].sort((x,y)=>x[lang].title.localeCompare(y[lang].title));
 const sec=DATA.length?Math.max(...DATA.map(a=>a[lang].sections.length)):0;
 const plain=!query&&cat==="all"&&sort==="new";
 app.innerHTML=`<section class="hero"><span class="kicker">${t().kicker}</span>
  <h1>${t().heroA}<br><span class="hl">${t().heroB}</span> <span class="star" aria-hidden="true">✦</span></h1>
  <p>${t().hero}</p>
  <div class="hero-row"><a class="cta" href="#articles" id="readCta">${t().read} <span aria-hidden="true">↓</span></a>
  <div class="stats"><div class="stat"><b>${DATA.length}</b><span>${t().articles}</span></div>
  <div class="stat"><b>2</b><span>${t().languages}</span></div>
  <div class="stat"><b>${sec}</b><span>${t().sections}</span></div></div></div></section>
  <div class="toolbar" id="articles"><label class="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg><input id="q" type="search" placeholder="${t().search}" value="${esc(query)}" aria-label="${t().search}"><kbd>/</kbd></label>
  <div class="chips"><button class="chip ${cat==="all"?"on":""}" data-cat="all">${t().all}</button>${cats.map(([k,v])=>`<button class="chip ${cat===k?"on":""}" data-cat="${k}">${esc(v)}</button>`).join("")}</div>
  <select class="sort" id="sort" aria-label="${t().sort}">
   <option value="new" ${sort==="new"?"selected":""}>${t().sortNew}</option><option value="old" ${sort==="old"?"selected":""}>${t().sortOld}</option>
   <option value="read" ${sort==="read"?"selected":""}>${t().sortRead}</option><option value="title" ${sort==="title"?"selected":""}>${t().sortTitle}</option></select></div>
  <p class="result-count"><b>${list.length}</b> ${t().results}</p>
  ${list.length?`<div class="grid">${list.map((a,i)=>card(a,i,plain&&i===0)).join("")}</div>`:`<div class="empty">${t().noResult}</div>`}`;
 const q=$("#q");q.oninput=()=>{query=q.value;const pos=q.selectionStart;home();const nq=$("#q");nq.focus();try{nq.setSelectionRange(pos,pos)}catch(e){}};
 app.querySelectorAll(".chip").forEach(b=>b.onclick=()=>{cat=b.dataset.cat;render();});
 $("#sort").onchange=e=>{sort=e.target.value;home();};
 $("#readCta").onclick=e=>{e.preventDefault();document.getElementById("articles").scrollIntoView({behavior:"smooth",block:"start"});};
}
let lbItems=[],lbIdx=0,lbReturnFocus=null;
function openLB(items,idx){lbItems=items;lbIdx=idx;lbReturnFocus=document.activeElement;showLB();
 $("#lightbox").hidden=false;document.body.style.overflow="hidden";$(".lb-close").focus();}
function closeLB(){$("#lightbox").hidden=true;document.body.style.overflow="";
 if(lbReturnFocus&&lbReturnFocus.focus)lbReturnFocus.focus();}
function showLB(){const it=lbItems[lbIdx];if(!it)return;const img=$("#lbImg");img.src=it.src;img.alt=it.alt||"";
 $("#lbCap").innerHTML=it.cap||"";$("#lbCount").textContent=(lbIdx+1)+" / "+lbItems.length;
 const fig=$(".lb-fig");fig.style.animation="none";void fig.offsetWidth;fig.style.animation="";}
function stepLB(d){lbIdx=(lbIdx+d+lbItems.length)%lbItems.length;showLB();}
$(".lb-close").onclick=closeLB;$(".lb-prev").onclick=()=>stepLB(lang==="fa"?1:-1);$(".lb-next").onclick=()=>stepLB(lang==="fa"?-1:1);
$("#lightbox").addEventListener("click",e=>{if(e.target.id==="lightbox")closeLB();});
let touchX=null;
$("#lightbox").addEventListener("touchstart",e=>touchX=e.touches[0].clientX,{passive:true});
$("#lightbox").addEventListener("touchend",e=>{if(touchX===null)return;const dx=e.changedTouches[0].clientX-touchX;
 if(Math.abs(dx)>45)stepLB(dx<0?1:-1);touchX=null;},{passive:true});
function article(slug){
 const i=DATA.findIndex(a=>a.slug===slug);if(i<0){location.hash="#/";return;}
 currentSlug=slug;
 const a=DATA[i],d=a[lang];
 document.title=d.title+" — Polaris Blog";
 const toc=d.sections.map((s,j)=>`<a href="#/article/${slug}" data-sec="${j}"><span class="n">${String(j+1).padStart(2,"0")}</span><span>${esc(s.title)}</span></a>`).join("");
 const gallery=a.gallery.length?`<h2>${t().gallery}</h2><div class="gallery">${a.gallery.map((g,j)=>`<button type="button" data-gal="${j}" aria-label="${t().openImage} ${j+1}"><img src="${g.src}" alt="" loading="lazy"></button>`).join("")}</div>`:"";
 const prev=DATA[i-1],next=DATA[i+1];
 app.innerHTML=`<a class="back" href="#/"><span aria-hidden="true">${arrowBack()}</span> ${t().back}</a>
  <div class="cover"><button class="cover-btn" id="coverBtn" type="button" aria-label="${t().openImage}"><img id="coverImg" src="${a.cover}" alt="${esc(d.coverAlt)}"><span class="badge">${esc(d.category)}</span><span class="zoom" aria-hidden="true">+</span></button></div>
  ${d.caption?`<p class="caption">${d.caption}</p>`:""}
  <header class="article-head"><div class="eyebrow">Polaris Blog · ${esc(d.category)}</div>
   <h1>${esc(d.title)}</h1><div class="sub">${esc(d.subtitle)}</div>
   <div class="article-bar"><div class="meta">${metaHtml(d,a)}</div>
   <button class="tool-btn" id="fsDown" type="button" aria-label="${t().smaller}">A−</button>
   <button class="tool-btn" id="fsUp" type="button" aria-label="${t().larger}">A+</button>
   <button class="tool-btn" id="copyBtn" type="button">⧉ ${t().copy}</button></div></header>
  ${d.spoiler?`<div class="spoiler">${esc(d.spoiler)}</div>`:""}
  <div class="layout"><aside class="toc"><h3>${t().toc}</h3>${toc}</aside>
  <article class="prose" style="--fs:${fs}rem">
   ${d.quote?`<blockquote class="pullquote">${esc(d.quote)}</blockquote>`:""}
   ${d.sections.map((s,j)=>`<section id="sec-${j}"><h2>${esc(s.title)}</h2>${s.html}</section>`).join("")}
   ${gallery}
   ${d.sources?`<div class="sources">${d.sources}</div>`:""}
  </article></div>
  <nav class="pager">${prev?`<a class="prev" href="#/article/${prev.slug}"><small>${arrowBack()} ${t().prev}</small><b>${esc(prev[lang].title)}</b></a>`:"<span></span>"}
  ${next?`<a class="next" href="#/article/${next.slug}"><small>${t().next} ${lang==="fa"?"←":"→"}</small><b>${esc(next[lang].title)}</b></a>`:"<span></span>"}</nav>`;
 window.scrollTo(0,0);
 const caps={};app.querySelectorAll(".fig").forEach(f=>{const b=f.querySelector("[data-lightbox]"),c=f.querySelector("figcaption");
  if(b)caps[b.dataset.lightbox]=c?c.innerHTML:"";});
 const seen=new Set(),items=[];
 const push=(src,cap)=>{if(src&&!seen.has(src)){seen.add(src);items.push({src,cap:cap||caps[src]||"",alt:""});}};
 push(a.cover,d.caption||"");
 a.gallery.forEach(g=>push(g.src));
 const openAt=src=>openLB(items,Math.max(0,items.findIndex(x=>x.src===src)));
 $("#coverBtn").onclick=()=>openAt(a.cover);
 app.querySelectorAll("[data-lightbox]").forEach(b=>b.onclick=()=>openAt(b.dataset.lightbox));
 app.querySelectorAll("[data-gal]").forEach(b=>b.onclick=()=>openAt(a.gallery[+b.dataset.gal].src));
 app.querySelectorAll(".toc a").forEach(link=>link.onclick=e=>{e.preventDefault();
  document.getElementById("sec-"+link.dataset.sec).scrollIntoView({behavior:"smooth"});});
 const setFs=v=>{fs=Math.min(1.35,Math.max(.92,v));store.set("pb-fs",fs);
  const p=app.querySelector(".prose");if(p)p.style.setProperty("--fs",fs+"rem");};
 $("#fsUp").onclick=()=>setFs(fs+.06);
 $("#fsDown").onclick=()=>setFs(fs-.06);
 $("#copyBtn").onclick=async e=>{try{await navigator.clipboard.writeText(location.href);}catch(err){}
   e.currentTarget.textContent="⧉ "+t().copied;setTimeout(()=>{const b=$("#copyBtn");if(b)b.textContent="⧉ "+t().copy;},1600);};
 const secs=[...app.querySelectorAll(".prose section")],links=[...app.querySelectorAll(".toc a")];
 const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){
  links.forEach(l=>{const on=l.dataset.sec===en.target.id.slice(4);l.classList.toggle("on",on);
   if(on&&innerWidth<=980)l.scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"});});}}),
  {rootMargin:"-20% 0px -70% 0px"});
 secs.forEach(s=>io.observe(s));
}
function render(){
 applyChrome();
 const m=location.hash.match(/^#\/article\/([\w-]+)/);
 if(m)article(m[1]);else{document.title="Polaris Blog — Independent Bilingual Articles";home();}
 updateProgress();
}
function updateProgress(){
 const h=document.documentElement,max=h.scrollHeight-h.clientHeight;
 $("#progress").style.width=(max>0?(h.scrollTop/max)*100:0)+"%";
 $("#toTop").hidden=h.scrollTop<600;
}
addEventListener("scroll",updateProgress,{passive:true});
$("#toTop").onclick=()=>scrollTo({top:0,behavior:"smooth"});
$("#langEn").onclick=()=>{lang="en";store.set("pb-lang",lang);render();};
$("#langFa").onclick=()=>{lang="fa";store.set("pb-lang",lang);render();};
$("#themeBtn").onclick=()=>{theme=theme==="dark"?"light":"dark";store.set("pb-theme",theme);applyChrome();};
addEventListener("hashchange",render);
addEventListener("keydown",e=>{
 if(!$("#lightbox").hidden){
  if(e.key==="Escape")closeLB();
  if(e.key==="ArrowRight")stepLB(lang==="fa"?-1:1);
  if(e.key==="ArrowLeft")stepLB(lang==="fa"?1:-1);
  if(e.key==="Tab"){const f=[...$("#lightbox").querySelectorAll("button")].filter(b=>b.offsetParent!==null);
   if(f.length){const first=f[0],last=f[f.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}}
  return;}
 if(e.key==="/"&&!/input|textarea|select/i.test(document.activeElement.tagName)){
  e.preventDefault();const q=$("#q");if(q)q.focus();}
});
render();
})();
