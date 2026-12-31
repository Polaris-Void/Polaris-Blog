(function(){
"use strict";
let DATA=Array.isArray(window.PB_META)?window.PB_META:[];
const bodyCache=new Map();let articleToken=0;
const I18N={
 en:{read:"Read the articles",articles:"Articles",languages:"Languages",sections:"Sections each",search:"Search articles…",all:"All",featured:"Featured",min:"min read",sectionsWord:"sections",back:"All articles",toc:"Contents",copy:"Copy link",copied:"Copied ✓",prev:"Previous article",next:"Next article",gallery:"Gallery",noResult:"No article matches your search.",sortOrder:"Article order",sortNew:"Newest first",more:"Show more articles",sortOld:"Oldest first",sortRead:"Reading time",sortTitle:"Title A–Z",results:"articles shown",openImage:"Open image",close:"Close",prevImg:"Previous image",nextImg:"Next image",smaller:"Smaller text",larger:"Larger text",sort:"Sort articles",theme:"Toggle theme",home:"Polaris Blog home",brand:"Polaris Blog",loadError:"The articles could not be loaded. Check your connection and try again.",retry:"Retry",loadingArticle:"Loading the article…",articleError:"This article could not be loaded. Check your connection and try again."},
 fa:{read:"خواندن مقاله‌ها",articles:"مقاله",languages:"زبان",sections:"بخش در هر مقاله",search:"جست‌وجوی مقاله‌ها…",all:"همه",featured:"منتخب",min:"دقیقه مطالعه",sectionsWord:"بخش",back:"همهٔ مقاله‌ها",toc:"فهرست بخش‌ها",copy:"کپی پیوند",copied:"کپی شد ✓",prev:"مقالهٔ قبلی",next:"مقالهٔ بعدی",gallery:"نگارخانه",noResult:"مقاله‌ای با این جست‌وجو پیدا نشد.",sortOrder:"ترتیب مقاله‌ها",sortNew:"تازه‌ترین اول",more:"نمایش مقاله‌های بیشتر",sortOld:"قدیمی‌ترین اول",sortRead:"زمان مطالعه",sortTitle:"عنوان الفبا",results:"مقاله نمایش داده شد",openImage:"باز کردن تصویر",close:"بستن",prevImg:"تصویر قبلی",nextImg:"تصویر بعدی",smaller:"متن کوچک‌تر",larger:"متن بزرگ‌تر",sort:"مرتب‌سازی مقاله‌ها",theme:"تغییر تم",home:"صفحهٔ اصلی پولاریس بلاگ",brand:"پولاریس بلاگ",loadError:"مقاله‌ها بارگذاری نشدند. اتصال اینترنت را بررسی و دوباره تلاش کنید.",retry:"تلاش دوباره",loadingArticle:"در حال بارگذاری مقاله…",articleError:"این مقاله بارگذاری نشد. اتصال اینترنت را بررسی و دوباره تلاش کنید."}
};
const store={get(k,d){try{return localStorage.getItem(k)||d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const QS=new URLSearchParams(location.search);
let lang=(QS.get("lang")||store.get("pb-lang","en"))==="fa"?"fa":"en";
let theme=(QS.get("theme")||store.get("pb-theme","dark"))==="light"?"light":"dark";
let fs=parseFloat(store.get("pb-fs","1.08"))||1.08;
let query="",cat="all",sort="order",currentSlug=null,shown=12;
const $=s=>document.querySelector(s), app=$("#app");
const esc=s=>String(s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const t=()=>I18N[lang];
const arrowBack=()=>lang==="fa"?"→":"←";
/* Hi-res convention (no probing, never a speculative request):
   - A sibling file "<name>@2x.<ext>" next to "<name>.<ext>" is the hi-res
     variant. build.py lists every file in images/ in body.gallery, so the
     pairing is known from metadata alone; @2x entries are variants, never
     separate gallery items. Lightbox uses @2x, cards/thumbs use the
     optimized file.
   - Explicit metadata also works if the build ever emits it:
     meta coverHi (enables card/cover srcset), gallery item hi/src2x/hiRes,
     or data-lightbox-hi on a figure button.
   - With no @2x sibling and no metadata, only the optimized file is
     requested, exactly as before. */
const isHiRes=src=>/@2x\.[a-z0-9]+$/i.test(src||"");
const baseOf=src=>String(src||"").replace(/@2x(\.[a-z0-9]+)$/i,"$1");
const hiOf=(src,explicit)=>explicit||null;
const srcsetOf=(src,hi)=>hi?` srcset="${esc(src)} 1x, ${esc(hi)} 2x"`:"";
/* A missing/slow image must never hang or break the page: swap it for a
   clean placeholder box that keeps the layout exactly as designed. */
document.addEventListener("error",e=>{
 const img=e.target;
 if(img&&img.id==="lbImg"&&img.dataset.fallback){
  const fb=img.dataset.fallback;delete img.dataset.fallback;
  if(!img.src.endsWith(fb)){img.src=fb;return;}
 }
 if(img&&img.tagName==="IMG"&&!img.dataset.broken){
  img.dataset.broken="1";img.classList.add("img-broken");img.removeAttribute("src");
 }
},true);
function hideLoader(){
 window.__PB_BOOTED=true;
 if(window.__PB_BOOT_TIMER)clearTimeout(window.__PB_BOOT_TIMER);
 if(window.__PB_SLOW_TIMER)clearTimeout(window.__PB_SLOW_TIMER);
 const l=document.getElementById("loader");
 if(l){l.classList.remove("failed");l.classList.add("done");
  setTimeout(()=>l.remove(),350);}
}
function bootError(){
 const l=document.getElementById("loader");
 if(l)l.remove();
 app.innerHTML=`<div class="empty boot-error"><p>${t().loadError}</p>
  <button class="cta" type="button" onclick="location.reload()">${t().retry}</button></div>`;
}
function applyChrome(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==="fa"?"rtl":"ltr";
 document.documentElement.dataset.theme=theme;
 const mc=document.querySelector('meta[name="theme-color"]');
 if(mc)mc.setAttribute("content",theme==="dark"?"#232329":"#efeee8");
 $("#footText").textContent="Polaris Blog · "+DATA.length+" "+t().articles;
 const lb=$("#langBtn");lb.textContent=lang==="fa"?"EN":"فارسی";
 lb.setAttribute("aria-label",lang==="fa"?"تغییر زبان به انگلیسی · Switch to English":"Switch to Persian · تغییر زبان به فارسی");
 $("#themeBtn").setAttribute("aria-label",t().theme);
 $(".brand").setAttribute("aria-label",t().home);
 $(".brand-text strong").textContent=t().brand;
 $(".lb-close").setAttribute("aria-label",t().close);
 $(".lb-prev").setAttribute("aria-label",t().prevImg);
 $(".lb-next").setAttribute("aria-label",t().nextImg);
 /* Category filtering lives in the home toolbar chips (main content),
    not in the header: the header stays one compact bar. */
}
function metaHtml(d,a){
 return `<span class="cat">${esc(d.category)}</span><span><b class="val">${d.nsec}</b> ${t().sectionsWord}</span><span><b class="val">${d.reading}</b> ${t().min}</span>${a.date?`<span class="val">${a.date}</span>`:""}`;
}
function card(a,i,featured){
 const d=a[lang],num=String(a[lang].order||DATA.indexOf(a)+1).padStart(2,"0");
 return `<article class="card ${featured?"featured":""}">
  <a class="thumb" href="#/article/${a.slug}" aria-label="${esc(d.title)}"><img src="${a.cover}"${srcsetOf(a.cover,a.coverHi)}${a.coverHi?' sizes="(max-width:767px) 92vw, (max-width:1120px) 45vw, 400px"':""} alt="${esc(d.title)}" loading="${i===0?"eager":"lazy"}" decoding="async" fetchpriority="${i===0?"high":"low"}"><span class="badge">${esc(d.category)}${featured?" · "+t().featured:""}</span><span class="num" aria-hidden="true">${num}</span></a>
  <div class="body"><h2><a href="#/article/${a.slug}">${esc(d.title)}</a></h2><p>${esc(d.subtitle)}</p>
  <div class="meta">${metaHtml(d,a)}</div></div></article>`;
}
function home(){
 currentSlug=null;
 const cats=[...new Map(DATA.map(a=>[a.catkey,a[lang].category])).entries()];
 let list=DATA.filter(a=>(cat==="all"||a.catkey===cat)&&(!query||(a[lang].title+" "+a[lang].subtitle+" "+a[lang].search).toLowerCase().includes(query.toLowerCase())));
 if(sort==="new")list=[...list].sort((x,y)=>(y.date||"").localeCompare(x.date||"")||(x.en.order-y.en.order));
 if(sort==="old")list=[...list].sort((x,y)=>(x.date||"").localeCompare(y.date||"")||(x.en.order-y.en.order));
 if(sort==="read")list=[...list].sort((x,y)=>x[lang].reading-y[lang].reading);
 if(sort==="title")list=[...list].sort((x,y)=>x[lang].title.localeCompare(y[lang].title));
 const plain=!query&&cat==="all"&&sort==="order";
 const visible=list.slice(0,shown);
 app.innerHTML=`<section class="hero" aria-label="${DATA.length} ${t().articles}">
  <h1 class="hero-count"><span class="hl">${DATA.length}</span> ${t().articles} <span class="star" aria-hidden="true">✦</span></h1>
  <div class="hero-row"><a class="cta" href="#articles" id="readCta">${t().read} <span aria-hidden="true">↓</span></a></div></section>
  <div class="toolbar" id="articles"><label class="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg><input id="q" type="search" placeholder="${t().search}" value="${esc(query)}" aria-label="${t().search}"><kbd>/</kbd></label>
  <div class="chips"><button class="chip ${cat==="all"?"on":""}" data-cat="all">${t().all}</button>${cats.map(([k,v])=>`<button class="chip ${cat===k?"on":""}" data-cat="${k}">${esc(v)}</button>`).join("")}</div>
  <select class="sort" id="sort" aria-label="${t().sort}">
   <option value="order" ${sort==="order"?"selected":""}>${t().sortOrder}</option><option value="new" ${sort==="new"?"selected":""}>${t().sortNew}</option><option value="old" ${sort==="old"?"selected":""}>${t().sortOld}</option>
   <option value="read" ${sort==="read"?"selected":""}>${t().sortRead}</option><option value="title" ${sort==="title"?"selected":""}>${t().sortTitle}</option></select></div>
  <p class="result-count"><b>${list.length}</b> ${t().results}</p>
  ${list.length?`<div class="grid">${visible.map((a,i)=>card(a,i,plain&&i===0)).join("")}</div>`:`<div class="empty">${t().noResult}</div>`}
  ${list.length>visible.length?`<div class="more-row"><button class="cta more-btn" id="moreBtn" type="button">${t().more} (${list.length-visible.length})</button></div>`:""}`;
 const q=$("#q");q.oninput=()=>{query=q.value;shown=12;const pos=q.selectionStart;home();const nq=$("#q");nq.focus();try{nq.setSelectionRange(pos,pos)}catch(e){}};
 app.querySelectorAll(".chip").forEach(b=>b.onclick=()=>{cat=b.dataset.cat;shown=12;render();});
 const mb=$("#moreBtn");if(mb)mb.onclick=()=>{shown+=12;home();};
 $("#sort").onchange=e=>{sort=e.target.value;shown=12;home();};
 $("#readCta").onclick=e=>{e.preventDefault();document.getElementById("articles").scrollIntoView({behavior:"smooth",block:"start"});};
}
let lbItems=[],lbIdx=0,lbReturnFocus=null;
function openLB(items,idx){lbItems=items;lbIdx=idx;lbReturnFocus=document.activeElement;showLB();
 $("#lightbox").hidden=false;document.body.style.overflow="hidden";$(".lb-close").focus();}
function closeLB(){$("#lightbox").hidden=true;document.body.style.overflow="";
 if(lbReturnFocus&&lbReturnFocus.focus)lbReturnFocus.focus();}
function showLB(){const it=lbItems[lbIdx];if(!it)return;const img=$("#lbImg");
 delete img.dataset.broken;img.classList.remove("img-broken");
 if(it.hi&&it.hi!==it.src)img.dataset.fallback=it.src;else delete img.dataset.fallback;
 img.src=it.hi||it.src;img.alt=it.alt||"";
 $("#lbCap").innerHTML=it.cap||"";$("#lbCount").textContent=(lbIdx+1)+" / "+lbItems.length;
 const fig=$(".lb-fig");fig.style.animation="none";void fig.offsetWidth;fig.style.animation="";}
function stepLB(d){lbIdx=(lbIdx+d+lbItems.length)%lbItems.length;showLB();}
$(".lb-close").onclick=closeLB;$(".lb-prev").onclick=()=>stepLB(lang==="fa"?1:-1);$(".lb-next").onclick=()=>stepLB(lang==="fa"?-1:1);
$("#lightbox").addEventListener("click",e=>{if(e.target.id==="lightbox")closeLB();});
let touchX=null;
$("#lightbox").addEventListener("touchstart",e=>touchX=e.touches[0].clientX,{passive:true});
$("#lightbox").addEventListener("touchend",e=>{if(touchX===null)return;const dx=e.changedTouches[0].clientX-touchX;
 if(Math.abs(dx)>45)stepLB(dx<0?1:-1);touchX=null;},{passive:true});

/* Article bodies are separate generated files, fetched only when an
   article is opened (or prefetched on hover/touch). Script-tag loading
   keeps file:// working and lets the browser cache each body. */
function loadScript(src){
 return new Promise((resolve,reject)=>{
  const sc=document.createElement("script");
  sc.src=src;sc.async=true;sc.fetchPriority="high";
  sc.onload=()=>{sc.remove();resolve();};
  sc.onerror=()=>{sc.remove();reject(new Error("load failed: "+src));};
  document.head.appendChild(sc);
 });
}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function loadBody(slug,lg){
 const key=slug+"."+lg;
 if(bodyCache.has(key))return bodyCache.get(key);
 const promise=(async()=>{
  const base="Polaris-Blog/data/"+key+".js";
  let lastErr=null;
  for(let attempt=0;attempt<3;attempt++){
   try{
    const bust=attempt?"&r="+Date.now():"";
    await loadScript(base+"?v="+encodeURIComponent(window.PB_VERSION||"1")+bust);
    const body=window.PB_ARTICLE;
    if(!body||!Array.isArray(body.sections))throw new Error("bad article data");
    return body;
   }catch(e){lastErr=e;if(attempt<2)await sleep(attempt?2500:900);}
  }
  throw lastErr||new Error("article load failed");
 })();
 bodyCache.set(key,promise);
 promise.catch(()=>bodyCache.delete(key)); /* allow manual retry */
 return promise;
}
/* Prefetch on intent (hover / touchstart), never on save-data connections. */
function prefetchFromEvent(e){
 if(navigator.connection&&navigator.connection.saveData)return;
 const a=e.target.closest&&e.target.closest('a[href^="#/article/"]');
 if(!a)return;
 const m=a.getAttribute("href").match(/^#\/article\/([\w-]+)/);
 if(m)loadBody(m[1],lang).catch(()=>{});
}
document.addEventListener("mouseover",prefetchFromEvent,{passive:true});
document.addEventListener("touchstart",prefetchFromEvent,{passive:true});
document.addEventListener("pointerdown",prefetchFromEvent,{passive:true});
function article(slug){
 const i=DATA.findIndex(a=>a.slug===slug);if(i<0){location.hash="#/";return;}
 currentSlug=slug;
 /* Free the slow link for the article body: cancel card image downloads. */
 app.querySelectorAll("img").forEach(im=>im.removeAttribute("src"));
 const token=++articleToken,lg=lang;
 const a=DATA[i],d=a[lg];
 document.title=d.title+" — Polaris Blog";
 const toc=d.headings.map((h,j)=>`<a href="#/article/${slug}" data-sec="${j}"><span class="n">${String(j+1).padStart(2,"0")}</span><span>${esc(h)}</span></a>`).join("");
 const prev=DATA[i-1],next=DATA[i+1];
 app.innerHTML=`<a class="back" href="#/"><span aria-hidden="true">${arrowBack()}</span> ${t().back}</a>
  <div class="cover"><button class="cover-btn" id="coverBtn" type="button" aria-label="${t().openImage}"><img id="coverImg" src="${a.cover}"${srcsetOf(a.cover,a.coverHi)}${a.coverHi?' sizes="(max-width:767px) 100vw, 1200px"':""} alt="${esc(d.title)}" decoding="async" fetchpriority="high"><span class="badge">${esc(d.category)}</span><span class="zoom" aria-hidden="true">+</span></button></div>
  <p class="caption" id="coverCaption" hidden></p>
  <header class="article-head"><div class="eyebrow">Polaris Blog · ${esc(d.category)}</div>
   <h1>${esc(d.title)}</h1><div class="sub">${esc(d.subtitle)}</div>
   <div class="article-bar"><div class="meta">${metaHtml(d,a)}</div>
   <button class="tool-btn" id="fsDown" type="button" aria-label="${t().smaller}">A−</button>
   <button class="tool-btn" id="fsUp" type="button" aria-label="${t().larger}">A+</button>
   <button class="tool-btn" id="copyBtn" type="button">⧉ ${t().copy}</button></div></header>
  <div id="spoilerSlot"></div>
  <div class="layout"><aside class="toc"><h3>${t().toc}</h3>${toc}</aside>
  <article class="prose" style="--fs:${fs}rem" aria-busy="true">
   <div class="skeleton" role="status" aria-label="${t().loadingArticle}">
    <div class="sk-line w60"></div><div class="sk-line"></div><div class="sk-line"></div>
    <div class="sk-line w80"></div><div class="sk-block"></div><div class="sk-line"></div>
    <div class="sk-line w70"></div><p class="sk-msg">${t().loadingArticle}</p></div>
  </article></div>
  <nav class="pager">${prev?`<a class="prev" href="#/article/${prev.slug}"><small>${arrowBack()} ${t().prev}</small><b>${esc(prev[lg].title)}</b></a>`:"<span></span>"}
  ${next?`<a class="next" href="#/article/${next.slug}"><small>${t().next} ${lg==="fa"?"←":"→"}</small><b>${esc(next[lg].title)}</b></a>`:"<span></span>"}</nav>`;
 window.scrollTo(0,0);
 app.querySelectorAll(".toc a").forEach(link=>link.onclick=e=>{e.preventDefault();
  const el=document.getElementById("sec-"+link.dataset.sec);
  if(el)el.scrollIntoView({behavior:"smooth"});});
 const setFs=v=>{fs=Math.min(1.35,Math.max(.92,v));store.set("pb-fs",fs);
  const p=app.querySelector(".prose");if(p)p.style.setProperty("--fs",fs+"rem");};
 $("#fsUp").onclick=()=>setFs(fs+.06);
 $("#fsDown").onclick=()=>setFs(fs-.06);
 $("#copyBtn").onclick=async e=>{try{await navigator.clipboard.writeText(location.href);}catch(err){}
   e.currentTarget.textContent="⧉ "+t().copied;setTimeout(()=>{const b=$("#copyBtn");if(b)b.textContent="⧉ "+t().copy;},1600);};
 /* Cover opens the lightbox even before the body arrives. */
 let galleryItems=[{src:a.cover,hi:hiOf(a.cover,a.coverHi),cap:"",alt:""}];
 $("#coverBtn").onclick=()=>openLB(galleryItems,0);
 loadBody(slug,lg).then(body=>{
  if(token!==articleToken||currentSlug!==slug||lang!==lg)return;
  const cap=$("#coverCaption");
  if(body.caption){cap.innerHTML=body.caption;cap.hidden=false;}
  if(body.spoiler)$("#spoilerSlot").innerHTML=`<div class="spoiler">${esc(body.spoiler)}</div>`;
  const hiMap=new Map();
  (body.gallery||[]).forEach(g=>{if(isHiRes(g.src))hiMap.set(baseOf(g.src),g.src);});
  const galList=(body.gallery||[]).filter(g=>!isHiRes(g.src));
  const gallery=galList.length?`<h2>${t().gallery}</h2><div class="gallery">${galList.map((g,j)=>`<button type="button" data-gal="${j}" aria-label="${t().openImage} ${j+1}"><img src="${g.src}" alt="" loading="lazy" decoding="async"></button>`).join("")}</div>`:"";
  const prose=app.querySelector(".prose");
  prose.removeAttribute("aria-busy");
  prose.innerHTML=`
   ${body.quote?`<blockquote class="pullquote">${esc(body.quote)}</blockquote>`:""}
   ${body.sections.map((sec,j)=>`<section id="sec-${j}"><h2>${esc(sec.title)}</h2>${sec.html}</section>`).join("")}
   ${gallery}
   ${body.sources?`<div class="sources">${body.sources}</div>`:""}`;
  prose.querySelectorAll("img").forEach(im=>{im.loading="lazy";im.decoding="async";});
  const caps={};prose.querySelectorAll(".fig").forEach(f=>{const b=f.querySelector("[data-lightbox]"),c=f.querySelector("figcaption");
   if(b)caps[b.dataset.lightbox]=c?c.innerHTML:"";});
  const seen=new Set(),items=[];
  const push=(src,c,hi)=>{if(src&&!seen.has(src)){seen.add(src);
   items.push({src,hi:hi||hiMap.get(src)||null,cap:c||caps[src]||"",alt:""});}};
  push(a.cover,body.caption||"",a.coverHi);
  galList.forEach(g=>push(g.src,"",g.hi||g.src2x||g.hiRes));
  prose.querySelectorAll("[data-lightbox]").forEach(b=>push(b.dataset.lightbox,"",b.dataset.lightboxHi));
  galleryItems=items;
  const coverHi=a.coverHi||hiMap.get(a.cover);
  if(coverHi){const ci=$("#coverImg");
   if(ci){ci.srcset=a.cover+" 1x, "+coverHi+" 2x";ci.sizes="(max-width:767px) 100vw, 1200px";}}
  const openAt=src=>openLB(items,Math.max(0,items.findIndex(x=>x.src===src)));
  $("#coverBtn").onclick=()=>openAt(a.cover);
  prose.querySelectorAll("[data-lightbox]").forEach(b=>b.onclick=()=>openAt(b.dataset.lightbox));
  prose.querySelectorAll("[data-gal]").forEach(b=>b.onclick=()=>openAt(galList[+b.dataset.gal].src));
  const secs=[...prose.querySelectorAll("section")],links=[...app.querySelectorAll(".toc a")];
  const tocEl=app.querySelector(".toc");
  if(window.__pbTocIO)window.__pbTocIO.disconnect();
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){
   links.forEach(l=>{const on=l.dataset.sec===en.target.id.slice(4);l.classList.toggle("on",on);
    if(on&&innerWidth<=980&&tocEl){
     const lr=l.getBoundingClientRect(),tr=tocEl.getBoundingClientRect();
     tocEl.scrollBy({left:(lr.left+lr.width/2)-(tr.left+tr.width/2),behavior:"smooth"});}});}}),
   {rootMargin:innerWidth<=980?"-28% 0px -62% 0px":"-20% 0px -70% 0px"});
  window.__pbTocIO=io;
  secs.forEach(sec=>io.observe(sec));
  updateProgress();
 }).catch(()=>{
  if(token!==articleToken||currentSlug!==slug||lang!==lg)return;
  const prose=app.querySelector(".prose");
  prose.removeAttribute("aria-busy");
  prose.innerHTML=`<div class="empty boot-error"><p>${t().articleError}</p>
   <button class="cta" type="button" id="articleRetry">${t().retry}</button></div>`;
  $("#articleRetry").onclick=()=>article(slug);
 });
}
function render(){
 applyChrome();
 const m=location.hash.match(/^#\/article\/([\w-]+)/);
 if(m)article(m[1]);else{document.title="Polaris Blog";home();}
 updateProgress();
}
function updateProgress(){
 const h=document.documentElement,max=h.scrollHeight-h.clientHeight;
 $("#progress").style.width=(max>0?(h.scrollTop/max)*100:0)+"%";
 $("#toTop").hidden=h.scrollTop<600;
}
addEventListener("scroll",updateProgress,{passive:true});
$("#toTop").onclick=()=>scrollTo({top:0,behavior:"smooth"});
$("#langBtn").onclick=()=>{lang=lang==="fa"?"en":"fa";store.set("pb-lang",lang);render();};
$("#themeBtn").onclick=()=>{theme=theme==="dark"?"light":"dark";store.set("pb-theme",theme);applyChrome();};

/* ===== automatic self-refresh: new daily articles arrive on their own =====
   Once a day (background, cache:'no-store') compare the tiny version.txt
   stamp that build.py writes next to data.js with the version this page
   loaded. If it changed, reload exactly once — the reader is never asked.
   Guards: at most one auto-reload per 24h (stamp written BEFORE reloading),
   a failed/offline check simply waits for the next day, file:// never
   fetches, and a reader mid-article is never interrupted: the refresh is
   deferred until they return home (or their next visit). A page copy older
   than 3 days forces one refresh even if the version check cannot run. */
const DAY=864e5;
let refreshPending=false;
function autoReload(){
 const now=Date.now(),last=+store.get("pb-last-auto-reload","0")||0;
 if(now-last<DAY)return false;
 store.set("pb-last-auto-reload",String(now));
 store.set("pb-born",String(now));
 store.set("pb-last-check",String(now));
 const u=new URL(location.href);
 u.searchParams.set("r",String(now));
 location.replace(u.toString());
 return true;
}
function maybeRefresh(){
 if(currentSlug){refreshPending=true;return;}
 refreshPending=false;
 autoReload();
}
async function versionCheck(force){
 if(!/^https?:$/.test(location.protocol))return;
 const now=Date.now();
 const lastCheck=+store.get("pb-last-check","0")||0;
 const lastReload=+store.get("pb-last-auto-reload","0")||0;
 let born=+store.get("pb-born","0")||0;
 if(!born){born=now;store.set("pb-born",String(now));} /* first visit: start the 3-day clock */
 const stale=now-Math.max(born,lastReload)>3*DAY;
 if(!force&&now-lastCheck<DAY){
   if(stale)maybeRefresh(); /* stale copy: refresh once */
   return;
 }
 store.set("pb-last-check",String(now)); /* stamp attempt first: no retry loops */
 try{
  const res=await fetch("Polaris-Blog/version.txt",{cache:"no-store"});
  if(!res.ok)throw new Error("version check failed");
  const remote=(await res.text()).trim();
  if(remote&&window.PB_VERSION&&remote!==window.PB_VERSION)maybeRefresh();
  else if(stale)maybeRefresh();
 }catch(e){
  if(stale)maybeRefresh(); /* offline but stale: one try, guarded */
 }
}
addEventListener("hashchange",()=>{render();if(refreshPending&&!currentSlug)maybeRefresh();});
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
/* Metadata is tiny now, but on a slow link even that can stall: retry the
   fetch automatically (cache-busted, with backoff) and only show an error
   after ~20s of total failure. Late success renders immediately. */
async function ensureMeta(){
 if(DATA.length)return true;
 const deadline=Date.now()+20000;
 const delays=[0,1500,4000,8000];
 for(let attempt=0;attempt<delays.length;attempt++){
  if(delays[attempt])await sleep(delays[attempt]);
  if(Date.now()>deadline)break;
  try{
   await loadScript("Polaris-Blog/data.js?r="+Date.now());
   if(Array.isArray(window.PB_META)&&window.PB_META.length){
    DATA=window.PB_META;return true;
   }
  }catch(e){/* keep retrying until the deadline */}
 }
 const remain=deadline-Date.now();
 if(remain>0)await sleep(remain);
 return DATA.length>0;
}
(async()=>{
 try{
  if(!await ensureMeta())throw new Error("article data unavailable");
  render();
  requestAnimationFrame(hideLoader);
  setTimeout(()=>versionCheck(false),8000);
  setInterval(()=>versionCheck(false),3600e3); /* long-open tabs: hourly re-check, daily cadence inside */
 }catch(err){
  bootError();
 }
})();
})();
