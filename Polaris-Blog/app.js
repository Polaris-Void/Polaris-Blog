(function(){
"use strict";
const DATA=window.PB_DATA||[];
const I18N={
 en:{tagline:"Independent articles",foot:"Polaris Blog — independent articles in English and Persian.",kicker:"Science · Culture · History · Technology",hero:"Independent, carefully researched articles — for reading with attention, in English or Persian, online or offline.",articles:"Articles",languages:"Languages",sections:"Sections per article",search:"Search articles…",all:"All",featured:"Featured",min:"min read",sectionsWord:"sections",back:"← All articles",toc:"Contents",copy:"Copy link",copied:"Copied ✓",prev:"Previous article",next:"Next article",gallery:"Gallery",noResult:"No article matches your search.",sortNew:"Newest first",sortOld:"Oldest first",sortRead:"Reading time",sortTitle:"Title A–Z"},
 fa:{tagline:"مقاله‌های مستقل",foot:"Polaris Blog — مقاله‌های مستقل به انگلیسی و فارسی.",kicker:"علم · فرهنگ · تاریخ · فناوری",hero:"مقاله‌های مستقل و دقیق‌پژوهش‌شده؛ برای خواندن با تأمل، به انگلیسی و فارسی، آنلاین یا آفلاین.",articles:"مقاله",languages:"زبان",sections:"بخش در هر مقاله",search:"جست‌وجوی مقاله‌ها…",all:"همه",featured:"منتخب",min:"دقیقه مطالعه",sectionsWord:"بخش",back:"→ همهٔ مقاله‌ها",toc:"فهرست بخش‌ها",copy:"کپی پیوند",copied:"کپی شد ✓",prev:"مقالهٔ قبلی",next:"مقالهٔ بعدی",gallery:"نگارخانه",noResult:"مقاله‌ای با این جست‌وجو پیدا نشد.",sortNew:"تازه‌ترین اول",sortOld:"قدیمی‌ترین اول",sortRead:"زمان مطالعه",sortTitle:"عنوان الفبا"}
};
const store={get(k,d){try{return localStorage.getItem(k)||d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const QS=new URLSearchParams(location.search);
let lang=(QS.get("lang")||store.get("pb-lang","en"))==="fa"?"fa":"en";
let theme=(QS.get("theme")||store.get("pb-theme","dark"))==="light"?"light":"dark";
let fs=parseFloat(store.get("pb-fs","1.08"))||1.08;
let query="",cat="all",sort="new";
const $=s=>document.querySelector(s), app=$("#app");
const esc=s=>String(s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const t=()=>I18N[lang];
function applyChrome(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==="fa"?"rtl":"ltr";
 document.documentElement.dataset.theme=theme;
 $("#tagline").textContent=t().tagline;$("#footText").textContent=t().foot;
 $("#langEn").classList.toggle("on",lang==="en");$("#langFa").classList.toggle("on",lang==="fa");
 $("#themeBtn").textContent=theme==="dark"?"☀":"☾";
 const cats=[...new Map(DATA.map(a=>[a.catkey,a[lang].category])).entries()];
 $("#topnav").innerHTML=`<button data-cat="all" class="${cat==="all"?"on":""}">${t().all}</button>`+cats.map(([k,v])=>`<button data-cat="${k}" class="${cat===k?"on":""}">${esc(v)}</button>`).join("");
 $("#topnav").querySelectorAll("button").forEach(b=>b.onclick=()=>{cat=b.dataset.cat;location.hash="#/";render();});
}
function card(a,i){
 const d=a[lang];
 return `<article class="card ${i===0&&!query&&cat==="all"?"featured":""}">
  <a class="thumb" href="#/article/${a.slug}"><img src="${a.cover}" alt="${esc(d.coverAlt)}" loading="${i<2?"eager":"lazy"}"><span class="badge">${esc(d.category)}${i===0?" · "+t().featured:""}</span></a>
  <div class="body"><h2><a href="#/article/${a.slug}">${esc(d.title)}</a></h2><p>${esc(d.subtitle)}</p>
  <div class="meta"><span class="cat">${esc(d.category)}</span><span>${d.sections.length} ${t().sectionsWord}</span><span>${d.reading} ${t().min}</span>${a.date?`<span>${a.date}</span>`:""}</div></div></article>`;
}
function home(){
 const cats=[...new Map(DATA.map(a=>[a.catkey,a[lang].category])).entries()];
 let list=DATA.filter(a=>(cat==="all"||a.catkey===cat)&&(!query||(a[lang].title+" "+a[lang].subtitle+" "+a[lang].plain+" "+(a[lang].tags||[]).join(" ")).toLowerCase().includes(query.toLowerCase())));
 if(sort==="old")list=[...list].reverse();
 if(sort==="read")list=[...list].sort((x,y)=>x[lang].reading-y[lang].reading);
 if(sort==="title")list=[...list].sort((x,y)=>x[lang].title.localeCompare(y[lang].title));
 const sec=DATA.length?Math.max(...DATA.map(a=>a[lang].sections.length)):0;
 app.innerHTML=`<section class="hero"><div class="kicker">${t().kicker}</div>
  <h1>Polaris Blog <span class="star">✦</span></h1><p>${t().hero}</p><div class="rule"></div>
  <div class="stats"><div class="stat"><b>${DATA.length}</b><span>${t().articles}</span></div>
  <div class="stat"><b>2</b><span>${t().languages}</span></div>
  <div class="stat"><b>${sec}</b><span>${t().sections}</span></div></div></section>
  <div class="toolbar"><label class="search">⌕ <input id="q" type="search" placeholder="${t().search}" value="${esc(query)}" aria-label="${t().search}"><kbd>/</kbd></label>
  <div class="chips"><button class="chip ${cat==="all"?"on":""}" data-cat="all">${t().all}</button>${cats.map(([k,v])=>`<button class="chip ${cat===k?"on":""}" data-cat="${k}">${esc(v)}</button>`).join("")}</div>
  <select class="sort" id="sort" aria-label="Sort">
   <option value="new" ${sort==="new"?"selected":""}>${t().sortNew}</option><option value="old" ${sort==="old"?"selected":""}>${t().sortOld}</option>
   <option value="read" ${sort==="read"?"selected":""}>${t().sortRead}</option><option value="title" ${sort==="title"?"selected":""}>${t().sortTitle}</option></select></div>
  ${list.length?`<div class="grid">${list.map(card).join("")}</div>`:`<div class="empty">${t().noResult}</div>`}`;
 const q=$("#q");q.oninput=()=>{query=q.value;const pos=q.selectionStart;home();const nq=$("#q");nq.focus();nq.setSelectionRange(pos,pos);};
 app.querySelectorAll(".chip").forEach(b=>b.onclick=()=>{cat=b.dataset.cat;render();});
 $("#sort").onchange=e=>{sort=e.target.value;home();};
}
let lbItems=[],lbIdx=0;
function openLB(items,idx){lbItems=items;lbIdx=idx;showLB();$("#lightbox").hidden=false;document.body.style.overflow="hidden";$(".lb-close").focus();}
function closeLB(){$("#lightbox").hidden=true;document.body.style.overflow="";}
function showLB(){const it=lbItems[lbIdx];if(!it)return;const img=$("#lbImg");img.src=it.src;img.alt=it.alt||"";$("#lbCap").textContent=it.cap||"";$("#lbCount").textContent=(lbIdx+1)+" / "+lbItems.length;
 const fig=$(".lb-fig");fig.style.animation="none";void fig.offsetWidth;fig.style.animation="";}
function stepLB(d){lbIdx=(lbIdx+d+lbItems.length)%lbItems.length;showLB();}
$(".lb-close").onclick=closeLB;$(".lb-prev").onclick=()=>stepLB(lang==="fa"?1:-1);$(".lb-next").onclick=()=>stepLB(lang==="fa"?-1:1);
$("#lightbox").addEventListener("click",e=>{if(e.target.id==="lightbox")closeLB();});
let touchX=null;
$("#lightbox").addEventListener("touchstart",e=>touchX=e.touches[0].clientX,{passive:true});
$("#lightbox").addEventListener("touchend",e=>{if(touchX===null)return;const dx=e.changedTouches[0].clientX-touchX;if(Math.abs(dx)>45)stepLB(dx<0?1:-1);touchX=null;},{passive:true});
function article(slug){
 const i=DATA.findIndex(a=>a.slug===slug);if(i<0){location.hash="#/";return;}
 const a=DATA[i],d=a[lang];
 document.title=d.title+" — Polaris Blog";
 const toc=d.sections.map((s,j)=>`<a href="#/article/${slug}" data-sec="${j}"><span class="n">${String(j+1).padStart(2,"0")}</span><span>${esc(s.title)}</span></a>`).join("");
 const gallery=a.gallery.length?`<h2>${t().gallery}</h2><div class="gallery">${a.gallery.map((g,j)=>`<button type="button" data-gal="${j}" aria-label="Open image ${j+1}"><img src="${g.src}" alt="" loading="lazy"></button>`).join("")}</div>`:"";
 const prev=DATA[i-1],next=DATA[i+1];
 app.innerHTML=`<a class="back" href="#/">${t().back}</a>
  <div class="cover"><img id="coverImg" src="${a.cover}" alt="${esc(d.coverAlt)}">
   <div class="shade"><div class="cat">${esc(d.category)}</div><h1>${esc(d.title)}</h1><div class="sub">${esc(d.subtitle)}</div></div></div>
  ${d.caption?`<p class="caption">${d.caption}</p>`:""}
  <div class="article-bar"><div class="meta"><span>${d.reading} ${t().min}</span><span>${d.sections.length} ${t().sectionsWord}</span><span class="cat">${esc(d.category)}</span>${a.date?`<span>${a.date}</span>`:""}</div>
   <button class="tool-btn" id="fsDown" type="button" aria-label="Smaller text">A−</button>
   <button class="tool-btn" id="fsUp" type="button" aria-label="Larger text">A+</button>
   <button class="tool-btn" id="copyBtn" type="button">⧉ ${t().copy}</button></div>
  ${d.spoiler?`<div class="spoiler">${esc(d.spoiler)}</div>`:""}
  <div class="layout"><aside class="toc"><h3>${t().toc}</h3>${toc}</aside>
  <article class="prose" style="--fs:${fs}rem">
   ${d.quote?`<blockquote class="pullquote">${esc(d.quote)}</blockquote>`:""}
   ${d.sections.map((s,j)=>`<section id="sec-${j}"><h2>${esc(s.title)}</h2>${s.html}</section>`).join("")}
   ${gallery}
   ${d.sources?`<div class="sources">${d.sources}</div>`:""}
  </article></div>
  <nav class="pager">${prev?`<a href="#/article/${prev.slug}"><small>${t().prev}</small><b>${esc(prev[lang].title)}</b></a>`:"<span></span>"}
  ${next?`<a href="#/article/${next.slug}"><small>${t().next}</small><b>${esc(next[lang].title)}</b></a>`:"<span></span>"}</nav>`;
 window.scrollTo(0,0);
 const caps={};app.querySelectorAll(".fig").forEach(f=>{const b=f.querySelector("[data-lightbox]"),c=f.querySelector("figcaption");if(b)caps[b.dataset.lightbox]=c?c.textContent:"";});
 const items=a.gallery.map(g=>({src:g.src,cap:caps[g.src]||"",alt:""}));
 const openAt=src=>openLB(items,Math.max(0,items.findIndex(x=>x.src===src)));
 $("#coverImg").onclick=()=>openAt(a.cover);
 app.querySelectorAll("[data-lightbox]").forEach(b=>b.onclick=()=>openAt(b.dataset.lightbox));
 app.querySelectorAll("[data-gal]").forEach(b=>b.onclick=()=>openLB(items,+b.dataset.gal));
 app.querySelectorAll(".toc a").forEach(link=>link.onclick=e=>{e.preventDefault();document.getElementById("sec-"+link.dataset.sec).scrollIntoView({behavior:"smooth"});});
 $("#fsUp").onclick=()=>{fs=Math.min(1.35,fs+.06);store.set("pb-fs",fs);article(slug);};
 $("#fsDown").onclick=()=>{fs=Math.max(.92,fs-.06);store.set("pb-fs",fs);article(slug);};
 $("#copyBtn").onclick=async e=>{try{await navigator.clipboard.writeText(location.href);}catch(err){}
   e.target.textContent="⧉ "+t().copied;setTimeout(()=>e.target.textContent="⧉ "+t().copy,1600);};
 const secs=[...app.querySelectorAll(".prose section")],links=[...app.querySelectorAll(".toc a")];
 const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){links.forEach(l=>l.classList.toggle("on",l.dataset.sec===en.target.id.slice(4)));}}),{rootMargin:"-20% 0px -70% 0px"});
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
  return;}
 if(e.key==="/"&&!/input|textarea|select/i.test(document.activeElement.tagName)){e.preventDefault();const q=$("#q");if(q)q.focus();}
});
render();
})();
