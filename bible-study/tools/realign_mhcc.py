#!/usr/bin/env python3
"""Realigns the MHCC 2.0 module, whose notes are indexed to the wrong verses.

usage: mod2imp MHCC | realign_mhcc.py mhcc.json
Every note carries its own chapter marker and "Verses 3-5" heading, so those are used and the
module's verse index is ignored. Output: {"JHN 3": [[first, last, text], ...]}, with 0, 0 for a note on a whole chapter.
"""
import sys, re, json, html
OSIS = "Gen Exod Lev Num Deut Josh Judg Ruth 1Sam 2Sam 1Kgs 2Kgs 1Chr 2Chr Ezra Neh Esth Job Ps Prov Eccl Song Isa Jer Lam Ezek Dan Hos Joel Amos Obad Jonah Mic Nah Hab Zeph Hag Zech Mal Matt Mark Luke John Acts Rom 1Cor 2Cor Gal Eph Phil Col 1Thess 2Thess 1Tim 2Tim Titus Phlm Heb Jas 1Pet 2Pet 1John 2John 3John Jude Rev".split()
CODES = "GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SNG ISA JER LAM EZK DAN HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV".split()
START = re.compile(r'<div type="x-milestone" subType="x-preverse" sID="pv(\d+)"/>')
pieces, seen = {}, set()
for line in sys.stdin:
    if line.startswith("$$$") or not line.strip() or hash(line) in seen: continue
    seen.add(hash(line))
    parts = START.split(line)
    for n, body in zip(parts[1::2], parts[2::2]):
        if len(body) > len(pieces.get(int(n), "")): pieces[int(n)] = body
text = "".join(pieces[n] for n in sorted(pieces))
def tidy(s):
    s = re.sub(r"<title\b.*?</title>|<table>.*?</table>", " ", s)
    s = re.sub(r"</?(reference|hi|w|seg|foreign)\b[^>]*>", "", s)
    s = html.unescape(re.sub(r"<[^>]+>", " ", s))
    return re.sub(r"\s+([,.;:?!)])", r"\1", re.sub(r"\s+", " ", s)).strip()
out, cur = {}, None
for tok in re.split(r'(<chapter [^>]*sID="[^"]+"/>|<hi type="bold">Verses? [\d\s,–-]+</hi>)', text):
    m = re.match(r'<chapter .*sID="(\w+)\.(\d+)"', tok)
    if m: cur = f"{CODES[OSIS.index(m[1])]} {m[2]}" if m[1] in OSIS else None; rng = None; continue
    m = re.match(r'<hi type="bold">Verses? ([\d\s,–-]+)</hi>', tok)
    if m: n = [int(x) for x in re.findall(r"\d+", m[1])]; rng = [min(n), max(n)]; continue
    t = re.sub(r"Chapter Outline.*$", "", tidy(tok).lstrip(". ")).replace(". --", ": ").strip()
    if not cur or not t: continue
    have = out.setdefault(cur, [])
    if rng:
        if have and rng[0] < have[-1][0]: cur = None; continue   # numbering restarted: an unmarked new book
        have.append([*rng, t]); rng = None
    elif not have and len(t) > 200: have.append([0, 0, t])   # one note for the whole chapter
out = {k: v for k, v in out.items() if v}
json.dump(out, open(sys.argv[1], "w"), ensure_ascii=False)
print("chapters", len(out), "passages", sum(map(len, out.values())), "source pieces", len(pieces), "numbered up to", max(pieces))
