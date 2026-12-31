#!/usr/bin/env python3
"""Builds data/kjv, data/refs, data/notes and data/words from public-domain sources.

usage: build_data.py KJV.imp MHCC-1.1.imp mhcc.json bible-crossref.js HEBREW.imp GREEK.imp OUT_DIR

The .imp files come from `mod2imp` (Ubuntu package libsword-utils) run on the modules in
sword-text-kjv, sword-comm-mhcc 1.1.0 and sword-dict-strongs-hebrew/greek. MHCC 1.1.0 lacks
about 130 chapters, so mhcc.json is made from the 2.0 package with realign_mhcc.py.
bible-crossref.js is from the npm package @texttree/bible-crossref (Treasury of Scripture
Knowledge). It is read as text and never executed.
"""
import sys, re, json, os, html, math
from collections import Counter, defaultdict

CODES = "GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SNG ISA JER LAM EZK DAN HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV".split()
NAMES = "Genesis|Exodus|Leviticus|Numbers|Deuteronomy|Joshua|Judges|Ruth|I Samuel|II Samuel|I Kings|II Kings|I Chronicles|II Chronicles|Ezra|Nehemiah|Esther|Job|Psalms|Proverbs|Ecclesiastes|Song of Solomon|Isaiah|Jeremiah|Lamentations|Ezekiel|Daniel|Hosea|Joel|Amos|Obadiah|Jonah|Micah|Nahum|Habakkuk|Zephaniah|Haggai|Zechariah|Malachi|Matthew|Mark|Luke|John|Acts|Romans|I Corinthians|II Corinthians|Galatians|Ephesians|Philippians|Colossians|I Thessalonians|II Thessalonians|I Timothy|II Timothy|Titus|Philemon|Hebrews|James|I Peter|II Peter|I John|II John|III John|Jude|Revelation of John".split("|")
CODE = {c.lower(): i for i, c in enumerate(CODES)}

def entries(path):
    key, buf = None, []
    for line in open(path, encoding="utf-8", errors="replace"):
        if line.startswith("$$$"):
            if key: yield key, " ".join(buf)
            m = re.match(r"\$\$\$(.+) (\d+):(\d+)\s*$", line)
            key = (NAMES.index(m[1]), int(m[2]), int(m[3])) if m and m[1] in NAMES else None
            buf = []
        else: buf.append(line.strip())
    if key: yield key, " ".join(buf)

def tidy(s):
    s = html.unescape(re.sub(r"<[^>]+>", " ", s)).replace("¶", " ").replace("\\nd", " ")
    return re.sub(r"\s+([,.;:?!)])", r"\1", re.sub(r"\s+", " ", s)).strip()

def markup(s):
    s = re.sub(r"<(note|title)\b.*?</\1>", " ", s)
    s = re.sub(r"</?(divineName|q|hi|seg|reference|foreign)\b[^>]*>", "", s)
    def word(m):
        ids = [a + str(int(n)) for a, n in re.findall(r"strong:([HG])0*(\d+)", m[1])]
        t = re.sub(r"<[^>]+>", "", m[2]).strip()
        return f"[{t}|{' '.join(ids)}]" if ids and t else t
    s = re.sub(r"<w\b([^>]*)>(.*?)</w>", word, s)
    s = re.sub(r"<transChange\b[^>]*>(.*?)</transChange>", lambda m: "_" + re.sub(r"<[^>]+>", "", m[1]).strip() + "_", s)
    return tidy(s)

plain = lambda s: re.sub(r"\[([^|\]]*)\|[^\]]*\]", r"\1", s).replace("_", "")

def main(kjv_p, mhcc_p, new_p, x_p, heb_p, grk_p, out):
    kjv = {k: t for k, t in ((k, markup(t)) for k, t in entries(kjv_p) if k[2]) if t}
    assert len(kjv) == 31102, len(kjv)
    shape = defaultdict(Counter)
    for b, c, v in kjv: shape[b][c] = max(v, shape[b][c])
    chapters = lambda b: range(1, len(shape[b]) + 1)
    grid = lambda get: [[[get((b, c, v)) for v in range(1, shape[b][c] + 1)] for c in chapters(b)] for b in range(66)]
    def dump(sub, rows):
        os.makedirs(f"{out}/{sub}", exist_ok=True)
        for code, row in zip(CODES, rows):
            with open(f"{out}/{sub}/{code}.json", "w", encoding="utf-8") as f: json.dump(row, f, ensure_ascii=False, separators=(",", ":"))
    dump("kjv", grid(lambda k: kjv[k]))

    # cross references, ordered by how much distinctive wording the two verses share
    stop = set("the and of to in that an he she it is was be for with his her him they them their thy thou thee my me we us our ye you your not shall unto all from as which will have had upon were are but by on this said so when then there or out up if hath who into also am do did what no at one these those go went come came".split())
    words = {k: set(re.findall(r"[a-z]{3,}", plain(t).lower())) - stop | set(re.findall(r"[HG]\d+", t)) for k, t in kjv.items()}
    df = Counter(w for ws in words.values() for w in ws)
    idf = {w: math.log(31102 / n) for w, n in df.items()}
    sim = lambda a, b: sum(idf[w] for w in words[a] & words[b])
    src = open(x_p, encoding="utf-8").read()
    src = src[src.index("{"):src.index("\n") if src.index("\n") > 1000 else None]
    src = re.sub(r"([{,]\s*)(\w+)\s*:\s*\[", r'\1"\2": [', src)
    data, refs, bad = json.JSONDecoder().raw_decode(src)[0], {}, 0
    for code, chs in data.items():
        for ci, ch in enumerate(chs):
            for vi, lst in enumerate(ch):
                k = (CODE[code], ci, vi)
                if k not in kjv or not isinstance(lst, list): continue
                got = {}
                for r in lst:
                    m = re.match(r"(\w+) (\d+):(\d+)", r)
                    t = (CODE.get(m[1]), int(m[2]), int(m[3])) if m else None
                    if t in kjv: got[t] = 1
                    else: bad += 1
                got.pop(k, None)
                if got: refs[k] = sorted(got, key=lambda t: -sim(k, t))[:24]
    back, inv = defaultdict(list), defaultdict(list)
    for k, l in refs.items():
        for t in l: back[t].append(k)
    for k, ws in words.items():
        for w in ws: inv[w].append(k)
    linked = {}
    for k in kjv:   # verses the Treasury skips: verses that point here, then closest wording
        if k in refs: continue
        cand = sorted(back[k], key=lambda t: -sim(k, t))[:8]
        pool = Counter()
        for w in words[k]:
            if df[w] < 1500:
                for t in inv[w]: pool[t] += idf[w]
        pool.pop(k, None)
        cand += [t for t, _ in pool.most_common(5) if t not in cand][:max(0, 5 - len(cand))]
        linked[k] = cand or [t for t in ((k[0], k[1], k[2] - 1), (k[0], k[1], k[2] + 1)) if t in kjv]
    enc = lambda t: t[0] * 1000000 + t[1] * 1000 + t[2]
    dump("refs", grid(lambda k: [enc(t) for t in refs[k]] if k in refs else [0] + [enc(t) for t in linked[k]]))

    # commentary: [first verse, last verse, text]; the realigned 2.0 text, else the 1.1 text
    new, old = json.load(open(new_p)), defaultdict(list)
    for (b, c, v), t in entries(mhcc_p):
        t = tidy(t)
        if not (t and c and v): continue
        m = re.match(r"^(\d+)(?:\s*[-,–]\s*\d+)*[\s.:]+", t)
        z = v
        if m and int(m[1]) == v: z, t = max(map(int, re.findall(r"\d+", m[0]))), t[m.end():]
        old[(b, c)].append([v, z, t])
    missing, rows, used = [], [], Counter()
    for b in range(66):
        rows.append([])
        for c in chapters(b):
            last, l = shape[b][c], new.get(f"{CODES[b]} {c}")
            used["2.0" if l else "1.1"] += 1
            l = [[a or 1, min(z or last, last), t] for a, z, t in l or sorted(old[(b, c)]) if a <= last]
            if not l: missing.append(f"{CODES[b]} {c}")
            rows[-1].append(l)
    dump("notes", rows)
    inside = sum(any(a <= v <= z for a, z, _ in rows[b][c - 1]) for b, c, v in kjv)
    print("verses", len(kjv), "| treasury refs", len(refs), "matched by wording", len(linked), "unusable refs", bad)
    print("commentary passages", sum(len(x) for r in rows for x in r), dict(used), "verses inside a passage", inside, "chapters without:", missing)

    # Strong's dictionaries: number -> [original, how to say it, meaning], only numbers the text uses
    need = {i for t in kjv.values() for i in re.findall(r"[HG]\d+", t)}
    os.makedirs(f"{out}/words", exist_ok=True)
    for L, path in (("H", heb_p), ("G", grk_p)):
        d = {}
        for blk in re.split(r"(?m)^\$\$\$", open(path, encoding="utf-8").read())[1:]:
            num, _, body = blk.partition("\n")
            m = re.search(r"\d+", num)
            if not m or L + str(int(m[0])) not in need: continue
            body = re.sub(r"</?hi\b[^>]*>", "", body)
            orth = re.search(r"<orth>(.*?)</orth>", body); tr = re.search(r'type="trans">(.*?)</orth>', body)
            body = re.sub(r"^.*?</pron>", "", body, flags=re.S)
            body = re.sub(r"<orth[^>]*type=\"(writing)\".*?</orth>", "", body)
            x = tidy(re.sub(r"</?(hi|ref|orig|orth)\b[^>]*>", "", body)).replace("{", "").replace("}", "")
            x, _, uses = x.partition(":--") if L == "G" else re.sub(r":\s+- ", ":--", x, count=1).partition(":--")
            d[L + str(int(m[0]))] = [re.split(r"\s{2,}", orth[1])[-1] if orth else "", re.split(r"\s{2,}", tr[1])[-1] if tr else "", x.strip(" ;:"), uses.strip(" .")]
        print(L, "needed", sum(i[0] == L for i in need), "found", len(d), "missing", sorted(i for i in need if i[0] == L and i not in d)[:12])
        with open(f"{out}/words/{L}.json", "w", encoding="utf-8") as f: json.dump(d, f, ensure_ascii=False, separators=(",", ":"))

if __name__ == "__main__": main(*sys.argv[1:])
