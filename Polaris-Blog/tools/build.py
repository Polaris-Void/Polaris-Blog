#!/usr/bin/env python3
"""Polaris Blog build: scan Articles/*/article.{en,fa}.md -> lightweight data.

Outputs (all generated, all committed by the GitHub Actions workflow):
  Polaris-Blog/data.js            metadata ONLY (titles/excerpts/search index)
                                  so the home page boots fast on slow links
  Polaris-Blog/data/<slug>.<lang>.js
                                  one article body per file, loaded lazily
                                  only when that article is opened
  Polaris-Blog/version.txt        content version stamp for auto-refresh
Adding a new folder under Articles/ with article.en.md + article.fa.md
(+ images/) and pushing is enough: the workflow runs this and commits
the generated outputs.
"""
import hashlib, html, json, re, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
ARTICLES = ROOT / "Articles"
OUT = ROOT / "Polaris-Blog" / "data.js"
DATA_DIR = ROOT / "Polaris-Blog" / "data"
def inline(s):
    s = html.escape(s)
    s = re.sub(r"\[([^\]]+)\]\((https?://[^)]+)\)", r'<a href="\2" target="_blank" rel="noopener noreferrer">\1</a>', s)
    s = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"(?<!\*)\*([^*]+)\*(?!\*)", r"<em>\1</em>", s)
    s = re.sub(r"`([^`]+)`", r"<code>\1</code>", s)
    return s

def parse_md(path, imgmap):
    text = path.read_text()
    fm = {}
    m = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    body = text[m.end():] if m else text
    if m:
        cur = None
        for line in m.group(1).splitlines():
            if re.match(r"^\s+-\s+", line) and cur:
                fm.setdefault(cur, []).append(line.strip()[2:].strip().strip('"'))
            elif ":" in line:
                k, v = line.split(":", 1)
                cur = k.strip(); v = v.strip().strip('"')
                fm[cur] = v if v else []
    blocks = re.split(r"\n\s*\n", body.strip())
    title = fm.get("title", ""); subtitle = fm.get("subtitle", "")
    caption = ""; quote = ""; spoiler = ""; sources_html = ""
    sections = []; cur = None; plain = []
    i = 0
    while i < len(blocks):
        b = blocks[i].strip(); i += 1
        if not b: continue
        if b.startswith("# "):
            if not title: title = b[2:].strip()
            continue
        imgm = re.match(r"^!\[([^\]]*)\]\(([^)]+)\)$", b)
        if imgm:
            alt, src = imgm.groups()
            cap = ""
            if i < len(blocks) and blocks[i].strip().startswith("*") and blocks[i].strip().endswith("*"):
                cap = blocks[i].strip().strip("*"); i += 1
            fname = pathlib.Path(src).name
            if cur is None:
                caption = inline(cap)
            else:
                cur["html"] += '<figure class="fig"><button class="fig-btn" type="button" data-lightbox="%s" aria-label="Open image"><img src="%s" alt="%s" loading="lazy"></button>%s</figure>' % (
                    imgmap.get(fname, ""), imgmap.get(fname, ""), html.escape(alt),
                    ("<figcaption>" + inline(cap) + "</figcaption>") if cap else "")
            continue
        if b.startswith("> "):
            q = re.sub(r"^>\s?", "", b, flags=re.M).strip()
            if cur is None and re.search(r"spoiler|اسپویلر", q, re.I):
                spoiler = re.sub(r"\*\*([^*]+)\*\*", r"\1", q)
            elif not quote and cur is None:
                quote = q
            elif cur is not None:
                cur["html"] += "<blockquote class=\"pullquote\">" + inline(q) + "</blockquote>"
            plain.append(q); continue
        if b.startswith("## "):
            cur = {"title": b[3:].strip(), "html": ""}
            sections.append(cur); plain.append(cur["title"]); continue
        # spoiler note: bold-led paragraph before first section mentioning spoiler
        if cur is None and re.search(r"spoiler|اسپویلر", b, re.I):
            spoiler = re.sub(r"\*\*([^*]+)\*\*", r"\1", b)
            continue
        if cur is None:
            # subtitle italic line or intro -> skip if equals subtitle-ish
            continue
        if b.startswith("|"):
            rows = [r for r in b.splitlines() if r.strip().startswith("|")]
            rows = [r for r in rows if not re.match(r"^\|[\s:\-|]+\|$", r.strip())]
            trs = []
            for r in rows:
                cells = [c.strip() for c in r.strip().strip("|").split("|")]
                if len(cells) >= 2:
                    trs.append("<tr><th>" + inline(cells[0]) + "</th><td>" + inline(" ".join(cells[1:])) + "</td></tr>")
                    plain.append(" ".join(cells))
            cur["html"] += '<table class="facts">' + "".join(trs) + "</table>"
            continue
        if re.match(r"^\*\*(Sources|منابع)", b):
            # sources label + following list block(s)
            label = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", html.escape(b))
            items = []
            while i < len(blocks) and re.match(r"^\s*[-*]\s+", blocks[i].strip()):
                for line in blocks[i].strip().splitlines():
                    line = re.sub(r"^\s*[-*]\s+", "", line).strip()
                    if line: items.append("<li>" + inline(line) + "</li>")
                i += 1
            sources_html = label + ("<ul>" + "".join(items) + "</ul>" if items else "")
            continue
        if re.match(r"^\s*[-*]\s+", b):
            items = []
            for line in b.splitlines():
                line = re.sub(r"^\s*[-*]\s+", "", line).strip()
                if line: items.append("<li>" + inline(line) + "</li>"); plain.append(line)
            cur["html"] += "<ul>" + "".join(items) + "</ul>"
            continue
        if b.startswith("**") and ("glance" in b.lower() or "نگاه" in b):
            cur["html"] += "<p><strong>" + inline(b.strip("*")) + "</strong></p>"
            continue
        cur["html"] += "<p>" + inline(b.replace("\n", " ")) + "</p>"
        plain.append(re.sub(r"[*`#>\[\]()]", "", b))
    return {
        "title": title, "subtitle": subtitle,
        "category": fm.get("category", ""),
        "tags": fm.get("tags", []) if isinstance(fm.get("tags"), list) else [],
        "reading": int(fm.get("reading_time_minutes") or 6),
        "caption": caption, "quote": quote, "spoiler": spoiler,
        "sections": sections, "sources": sources_html,
        "plain": " ".join(plain)[:4000],
        "coverAlt": title, "date": fm.get("date",""), "order": int(fm.get("order") or 99),
    }


def build():
    meta=[]; bodies={}  # bodies[(slug,lang)] = payload dict
    if not ARTICLES.exists(): print("no Articles/"); return
    for d in sorted(p for p in ARTICLES.iterdir() if p.is_dir()):
        en=d/"article.en.md"; fa=d/"article.fa.md"
        if not en.exists(): continue
        slug=d.name.lower()
        imgs=sorted((d/"images").glob("*")) if (d/"images").exists() else []
        imgmap={p.name:f"Articles/{d.name}/images/{p.name}" for p in imgs if p.is_file()}
        parsed={}
        for lang,path in (("en",en),("fa",fa)):
            if path.exists(): parsed[lang]=parse_md(path,imgmap)
        if "fa" not in parsed: parsed["fa"]=parsed["en"]
        cover=""
        m=re.search(r"^cover:\s*(\S+)",en.read_text(),re.M)
        if m: cover=f"Articles/{d.name}/{m.group(1)}"
        elif imgmap: cover=next((v for k,v in imgmap.items() if k.startswith("cover-")),next(iter(imgmap.values())))
        gallery=[{"src":v,"name":k} for k,v in imgmap.items()]
        art={"slug":slug,"folder":d.name,"cover":cover,
             "catkey":re.sub(r"[^a-z0-9]+","-",parsed["en"].get("category","general").lower()).strip("-") or "general",
             "date":parsed["en"].get("date","")}
        for lang in ("en","fa"):
            p=parsed[lang]
            headings=[s["title"] for s in p["sections"]]
            # Search index: title/subtitle/tags/headings + start of body text.
            # Full-text body search is intentionally traded for a tiny boot.
            search=" ".join([p["title"],p["subtitle"]," ".join(p["tags"]),
                             " ".join(headings),p["plain"][:250]])
            art[lang]={"title":p["title"],"subtitle":p["subtitle"],
                       "category":p["category"],"tags":p["tags"],
                       "reading":p["reading"],"order":p["order"],
                       "nsec":len(p["sections"]),"headings":headings,
                       "search":re.sub(r"\s+"," ",search).strip()}
            bodies[(slug,lang)]={"caption":p["caption"],"quote":p["quote"],
                                 "spoiler":p["spoiler"],"sections":p["sections"],
                                 "sources":p["sources"],"gallery":gallery}
        meta.append(art); print(slug,len(parsed["en"]["sections"]),"sections",len(imgmap),"images")
    meta.sort(key=lambda a:(a["en"].get("order",99),a["slug"]))  # stable numbering by front-matter order
    DATA_DIR.mkdir(parents=True,exist_ok=True)
    # Write one lazy body file per article+language; drop stale ones.
    wanted=set()
    body_payloads=[]
    for (slug,lang),body in sorted(bodies.items()):
        payload=json.dumps(body,ensure_ascii=False,separators=(",",":"))
        body_payloads.append(payload)
        name=f"{slug}.{lang}.js"; wanted.add(name)
        (DATA_DIR/name).write_text("window.PB_ARTICLE="+payload+";\n")
    for old in DATA_DIR.glob("*.js"):
        if old.name not in wanted: old.unlink(); print("removed stale",old.name)
    payload=json.dumps(meta,ensure_ascii=False,separators=(",",":"))
    # Content version stamp: bumps whenever metadata or any body changes.
    version="%d-%s"%(len(meta),hashlib.sha256((payload+"".join(body_payloads)).encode("utf-8")).hexdigest()[:16])
    OUT.parent.mkdir(parents=True,exist_ok=True)
    OUT.write_text("window.PB_VERSION="+json.dumps(version)+";\nwindow.PB_META="+payload+";\n")
    (OUT.parent/"version.txt").write_text(version+"\n")
    print("data.js (metadata) bytes",OUT.stat().st_size,"articles",len(meta),
          "body files",len(wanted),"version",version)
if __name__=="__main__": build()
