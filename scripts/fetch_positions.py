#!/usr/bin/env python3
"""Fetch computer-science academic positions and PhD studentships from official
university job-board RSS feeds and write data/positions.json for the website.

Standard library only, so it runs on a stock GitHub Actions runner.

Usage:
  python scripts/fetch_positions.py                 # fetch feeds in scripts/sources.json
  python scripts/fetch_positions.py --file feed.xml # parse a saved feed (testing)
"""
import argparse, datetime as dt, html, json, re, sys, urllib.request
from html.parser import HTMLParser
from pathlib import Path
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "data" / "positions.json"
SOURCES = Path(__file__).resolve().parent / "sources.json"
UA = "Mozilla/5.0 (compatible; nangrajhabib.github.io position aggregator; +https://nangrajhabib.github.io/)"

ELIG_HEADS = ["entry requirements", "eligibility", "eligible", "requirements", "person specification",
              "essential criteria", "to be successful", "candidate requirements", "the successful candidate",
              "we are looking for", "about you", "applicants should", "applicants are normally"]
APPLY_HEADS = ["application process", "how to apply", "to apply", "applications should", "application procedure",
               "please apply", "applying", "please submit", "submit your application"]


class Text(HTMLParser):
    """HTML -> list of blocks (paragraphs / list items) with plain text."""
    BLOCK = {"p", "li", "div", "br", "h1", "h2", "h3", "h4", "h5", "tr"}

    def __init__(self):
        super().__init__()
        self.blocks, self.cur, self.links, self.emails = [], [], [], []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in self.BLOCK:
            self.flush()
        if tag == "li":
            self.cur.append("• ")
        if tag == "a" and a.get("href"):
            href = a["href"].strip()
            if href.lower().startswith("mailto:"):
                self.emails.append(href[7:].split("?")[0].strip())
            elif href.startswith("http"):
                self.links.append(href)

    def handle_endtag(self, tag):
        if tag in self.BLOCK:
            self.flush()

    def handle_data(self, d):
        self.cur.append(d)

    def flush(self):
        t = re.sub(r"\s+", " ", "".join(self.cur)).strip()
        if t and t != "•":
            self.blocks.append(t)
        self.cur = []


def parse_html(s):
    p = Text()
    p.feed(html.unescape(s or "") if "&lt;" in (s or "") else (s or ""))
    p.flush()
    return p


def section(blocks, heads, stop_heads, limit=700):
    """Return the text that starts at the first block mentioning a heading."""
    for i, b in enumerate(blocks):
        low = b.lower()
        if any(h in low for h in heads):
            out = [b]
            for nb in blocks[i + 1:]:
                nl = nb.lower()
                if len(nb) < 60 and nb.endswith(":") or any(nl.startswith(h) for h in stop_heads):
                    break
                if nl.startswith("closing date"):
                    break
                out.append(nb)
                if sum(map(len, out)) > limit:
                    break
            txt = " ".join(out)
            return (txt[:limit].rsplit(" ", 1)[0] + "…") if len(txt) > limit else txt
    return ""


EMAIL_RE = re.compile(r"[\w.+-]+@[\w-]+(?:\.[\w-]+)+")


def contacts(blocks, emails):
    found, seen = [], set()
    for e in emails + EMAIL_RE.findall(" ".join(blocks)):
        e = e.strip(".").strip()
        if e.lower() in seen or any(x in e.lower() for x in ("noreply", "no-reply", "recruitment@", "hr@", "jobs@")):
            continue
        seen.add(e.lower())
        name = ""
        for b in blocks:
            if e.lower() in b.lower():
                m = re.search(r"(?:contact|addressed to|email|enquiries to|discuss[^.]*with)\s+"
                              r"((?:Professor|Prof\.?|Dr\.?|Mr\.?|Ms\.?|Mrs\.?)?\s*[A-Z][\w'’\-]+(?:\s+[A-Z]\.)?(?:\s+[A-Z][\w'’\-]+){0,2})",
                              b)
                if m:
                    name = m.group(1).strip().rstrip(",.")
                break
        found.append({"name": name, "email": e})
    return found[:3]


def deadline(blocks):
    for b in blocks:
        m = re.search(r"closing date:?\s*([0-9]{1,2}\s+\w+\s+[0-9]{4})", b, re.I)
        if m:
            for fmt in ("%d %b %Y", "%d %B %Y"):
                try:
                    return dt.datetime.strptime(m.group(1), fmt).date().isoformat()
                except ValueError:
                    pass
    return ""


def kind(title, cat):
    t = (title + " " + cat).lower()
    if any(k in t for k in ("phd", "studentship", "doctoral", "scholarship")):
        return "PhD & Scholarships"
    if any(k in t for k in ("lecturer", "professor", "teaching fellow", "faculty", "reader", "chair")):
        return "Faculty"
    if any(k in t for k in ("research fellow", "research associate", "postdoc", "research assistant", "post-doc", "researcher")):
        return "Research / Postdoc"
    return "Other"


def summary(blocks, skip):
    out = []
    for b in blocks:
        if b.lower().startswith(("closing date", "category:", "#")) or b in skip:
            continue
        out.append(b)
        if sum(map(len, out)) > 420:
            break
    s = " ".join(out)
    return (s[:420].rsplit(" ", 1)[0] + "…") if len(s) > 420 else s


def parse_feed(xml_text, src, cfg):
    xml_text = re.sub(r"^[\s\S]*?(<rss)", r"\1", xml_text, count=1)  # drop comments/PI before <rss>
    root = ET.fromstring(xml_text)
    items = []
    for it in root.iter("item"):
        g = lambda tag: (it.findtext(tag) or "").strip()
        title = re.sub(r"\s+", " ", g("title"))
        desc = g("description")
        cat = g("category")
        p = parse_html(desc)
        blob = (" " + title + " " + " ".join(p.blocks) + " ").lower()
        if any(x in blob for x in cfg["exclude"]) or "internal" in cat.lower():
            continue
        if not any(k in blob for k in cfg["keywords"]):
            continue
        ref = re.search(r"\(([A-Z0-9\-]+)\)\s*$", title)
        elig = section(p.blocks, ELIG_HEADS, APPLY_HEADS)
        how = section(p.blocks, APPLY_HEADS, ELIG_HEADS)
        pub = g("pubDate")
        try:
            pub = dt.datetime.strptime(pub[:16], "%a, %d %b %Y").date().isoformat()
        except ValueError:
            pub = ""
        items.append({
            "id": (re.sub(r"[^a-z]", "", src["name"].lower())[:14] + "-" + (ref.group(1) if ref else str(abs(hash(title)) % 10**8))).replace(" ", ""),
            "title": re.sub(r"\s*\([A-Z0-9\-]+\)\s*$", "", title),
            "reference": ref.group(1) if ref else "",
            "institution": src["name"],
            "country": src.get("country", ""),
            "type": kind(title, cat),
            "category": cat,
            "posted": pub,
            "deadline": deadline(p.blocks),
            "summary": summary(p.blocks, {elig, how}),
            "eligibility": elig,
            "how_to_apply": how or "Apply online through the official vacancy page using the link provided.",
            "apply_url": g("link"),
            "contacts": contacts(p.blocks, p.emails),
        })
    return items


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/rss+xml, application/xml, text/xml"})
    with urllib.request.urlopen(req, timeout=30) as r:
        raw = r.read()
    for enc in ("utf-8", "iso-8859-1"):
        try:
            return raw.decode(enc)
        except UnicodeDecodeError:
            continue
    return raw.decode("utf-8", "ignore")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--file", help="parse a saved feed instead of fetching")
    ap.add_argument("--name", default="University of Nottingham")
    ap.add_argument("--out", default=str(OUT))
    a = ap.parse_args()
    cfg = json.loads(SOURCES.read_text())
    today = dt.date.today().isoformat()
    all_items, report = [], []
    if a.file:
        src = next((f for f in cfg["feeds"] if f["name"] == a.name), {"name": a.name})
        all_items = parse_feed(Path(a.file).read_text(encoding="utf-8"), src, cfg)
        report.append({"source": a.name, "ok": True, "count": len(all_items)})
    else:
        for src in cfg["feeds"]:
            try:
                got = parse_feed(fetch(src["url"]), src, cfg)
                all_items += got
                report.append({"source": src["name"], "ok": True, "count": len(got)})
                print(f"{src['name']}: {len(got)}")
            except Exception as e:  # keep going if one feed is down
                report.append({"source": src["name"], "ok": False, "error": str(e)[:200]})
                print(f"{src['name']}: FAILED {e}", file=sys.stderr)
    # drop expired, dedupe, sort by nearest deadline
    seen, items = set(), []
    for it in all_items:
        if it["deadline"] and it["deadline"] < today:
            continue
        key = (it["title"].lower(), it["institution"])
        if key in seen:
            continue
        seen.add(key)
        items.append(it)
    items.sort(key=lambda x: (x["deadline"] or "9999-12-31", x["title"]))
    out = {"updated": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
           "sources": report, "positions": items[:200]}
    if not a.file and not items and Path(a.out).exists():
        print("No items fetched; keeping previous file.", file=sys.stderr)
        return
    Path(a.out).parent.mkdir(parents=True, exist_ok=True)
    Path(a.out).write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"Wrote {len(items)} positions -> {a.out}")


if __name__ == "__main__":
    main()
