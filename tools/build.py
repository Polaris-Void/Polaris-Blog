#!/usr/bin/env python3
import base64, html, io, json, re, pathlib
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
OLD = pathlib.Path.home() / "workspace/your_files/universal-codex-prototype/index.html"
TPL = (ROOT / "tools/template.html").read_text()
# Single branding config: rename = edit here + rebuild
BRAND = {"name": "Polaris Blog", "slug": "Polaris-Blog",
         "tagline_en": "Independent articles", "tagline_fa": "مقاله‌های مستقل"}

def font_css():
    t = OLD.read_text()
    faces = re.findall(r"@font-face\{[^}]*font-weight:(\d+)[^}]*src:url\(data:font/woff2;base64,([A-Za-z0-9+/=]+)\)[^}]*\}", t)
    out = []
    for w, b in faces:
        out.append("@font-face{font-family:Vazirmatn;font-style:normal;font-weight:%s;font-display:swap;src:url(data:font/woff2;base64,%s) format('woff2')}" % (w, b))
    return "\n".join(out)

def img_data(path, maxw, quality=74):
    im = Image.open(path).convert("RGB")
    if im.width > maxw:
        im = im.resize((maxw, round(im.height * maxw / im.width)), Image.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, "JPEG", quality=quality, progressive=True, optimize=True)
    return "data:image/jpeg;base64," + base64.b64encode(buf.getvalue()).decode()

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
                cur["html"] += '<figure><img src="%s" alt="%s" loading="lazy">%s</figure>' % (
                    imgmap.get(fname, ""), html.escape(alt),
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
        "coverAlt": title,
    }

CATKEY = {"polaris": "astronomy", "void": "cosmology", "avatar": "culture"}
ORDER = ["polaris", "void", "avatar"]
data = []
for slug in ORDER:
    d = ROOT / "articles" / slug
    imgs = sorted((d / "images").glob("*.jpg"))
    cover = [p for p in imgs if p.name.startswith("cover-")][0]
    imgmap = {}
    for p in imgs:
        imgmap[p.name] = img_data(p, 1280 if p == cover else 1100, 74)
    art = {"slug": slug, "catkey": CATKEY[slug], "cover": imgmap[cover.name]}
    for lang in ("en", "fa"):
        art[lang] = parse_md(d / ("article.%s.md" % lang), imgmap)
        assert len(art[lang]["sections"]) == 6, (slug, lang, len(art[lang]["sections"]))
    data.append(art)
    print(slug, "en words sections", len(art["en"]["sections"]), "fa", len(art["fa"]["sections"]))

jsonld = {
    "@context": "https://schema.org", "@type": "WebSite", "name": BRAND["name"],
    "description": "Independent bilingual articles on science, culture, history, and technology.",
    "inLanguage": ["en", "fa"],
    "hasPart": [{"@type": "Article", "headline": a["en"]["title"], "inLanguage": "en",
                 "url": "#/article/" + a["slug"]} for a in data],
}
out = (TPL.replace("__BRAND_NAME__", BRAND["name"])
          .replace("__BRAND_TAGLINE_EN__", BRAND["tagline_en"])
          .replace("__BRAND_TAGLINE_FA__", BRAND["tagline_fa"])
          .replace("__FONT_CSS__", font_css())
          .replace("__JSONLD__", json.dumps(jsonld, ensure_ascii=False))
          .replace("__DATA_JSON__", json.dumps(data, ensure_ascii=False)))
(ROOT / "index.html").write_text(out)
print("index.html bytes", len(out.encode()))
