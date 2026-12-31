"use strict";
{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem("kjvstudy." + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem("kjvstudy." + k, JSON.stringify(v)); return true; } catch { return false; } }
};

// ---- data files, each fetched once and kept in memory
const cache = {};
const load = (path, text) => cache[path] ??= fetch("data/" + path)
  .then(r => { if (!r.ok) throw Error(r.status); return text ? r.text() : r.json(); })
  .catch(e => { delete cache[path]; throw e; });
const maybe = (path, text) => load(path, text).catch(() => null);
const bookOf = b => load(`kjv/${BOOKS[b][0]}.json`);

// Verse markup: [word|H1234 H5678] = tagged word, _word_ = supplied by the KJV translators
const plain = s => s.replace(/\[([^|\]]*)\|[^\]]*\]/g, "$1").replace(/_/g, "");
const wordRe = new RegExp("\\b(" + Object.keys(OLD_WORDS).sort((a, b) => b.length - a.length).join("|") + ")\\b", "gi");
const show = (s, mark) => {
  let t = esc(s.replace(/\[([^|\]]*)\|[^\]]*\]/g, "$1"));
  if (mark) t = t.replace(wordRe, '<span class="old">$1</span>');
  return t.replace(/_([^_]+)_/g, "<i>$1</i>");
};
const tagged = s => [...s.matchAll(/\[([^|\]]*)\|([^\]]*)\]/g)].map(m => [m[1], m[2].split(" ")]);

// Explanations are plain text files: "3:16 meaning", "* life application",
// "> background note" and "~ KJV word|original|how to say it|meaning|why that word|English today|what it opens up here"
const explain = {};
async function explained(b) {
  if (explain[b]) return explain[b];
  const out = {}, t = await maybe(`explain/${BOOKS[b][0]}.txt`, true);
  let cur;
  for (const line of (t || "").split("\n")) {
    const m = line.match(/^(\d+:\d+) (.+)/);
    if (m) cur = out[m[1]] = { mean: m[2], back: [], life: [], words: [] };
    else if (cur && line.startsWith("> ")) cur.back.push(line.slice(2));
    else if (cur && line.startsWith("* ")) cur.life.push(line.slice(2));
    else if (cur && line.startsWith("~ ")) cur.words.push(line.slice(2).split("|"));
  }
  return explain[b] = out;
}

// ---- where we are
let at = { b: 42, c: 3, v: 16 }, tab = store.get("tab", "Meaning"), turn = 0;
const name = (b, c, v) => `${BOOKS[b][1].replace("Psalms", "Psalm")} ${c}${v ? ":" + v : ""}`;
const hash = (b, c, v) => `#${BOOKS[b][0].toLowerCase()}-${c}-${v || 1}`;
const go = (b, c, v) => { const h = hash(b, c, v); if (location.hash === h) route(); else location.hash = h; };
const key = () => `${BOOKS[at.b][0]} ${at.c}:${at.v}`;
let notes = store.get("notes", {});

function parseRef(s) {
  const m = s.trim().toLowerCase().match(/^((?:[1-3]\s*)?[a-z][a-z ]*?)\.?\s*(\d+)(?:\s*[:.\s]\s*(\d+))?$/);
  if (!m) return;
  const n = m[1].replace(/\s/g, ""), alias = { jn: "john", jhn: "john", mt: "matthew", mk: "mark", lk: "luke", php: "philippians", phil: "philippians", rm: "romans" }[n] || n;
  const b = BOOKS.findIndex(x => x[1].toLowerCase().replace(/\s/g, "").startsWith(alias));
  if (b >= 0 && +m[2] >= 1 && +m[2] <= BOOKS[b][2]) return [b, +m[2], +(m[3] || 1)];
}

async function route() {
  const m = location.hash.match(/^#(\w+)-(\d+)-(\d+)$/);
  const b = m ? BOOKS.findIndex(x => x[0].toLowerCase() === m[1]) : -1;
  at = b >= 0 && +m[2] >= 1 && +m[2] <= BOOKS[b][2] ? { b, c: +m[2], v: +m[3] } : store.get("at", at);
  if (m) document.body.classList.add("open");
  const mine = ++turn;
  $("book").value = at.b;
  $("chapter").innerHTML = Array.from({ length: BOOKS[at.b][2] }, (_, i) => `<option>${i + 1}</option>`).join("");
  $("chapter").value = at.c;
  $("where").textContent = name(at.b, at.c);
  let verses, exp;
  try { [verses, exp] = await Promise.all([bookOf(at.b).then(x => x[at.c - 1]), explained(at.b)]); }
  catch { if (mine === turn) $("text").textContent = "This book could not be loaded. Check your connection, then choose it again."; return; }
  if (mine !== turn) return;
  at.v = Math.min(Math.max(at.v, 1), verses.length);
  store.set("at", at);
  $("text").innerHTML = verses.map((t, i) => {
    const n = i + 1, on = n === at.v, k = `${BOOKS[at.b][0]} ${at.c}:${n}`;
    return `<button class="v${notes[k] ? " has" : ""}" data-v="${n}" aria-current="${on}"><sup>${n}</sup>${show(t, true)}</button>`;
  }).join("");
  $("text").querySelector("[aria-current=true]").scrollIntoView({ block: "nearest" });
  $("prev").disabled = !at.b && at.c === 1; $("next").disabled = at.b === 65 && at.c === 22;
  $("vref").textContent = name(at.b, at.c, at.v);
  $("vtext").innerHTML = show(verses[at.v - 1], false);
  study(verses[at.v - 1], exp[`${at.c}:${at.v}`], mine);
}

// ---- study panel
const TABS = ["Meaning", "Original words", "Commentary", "Scriptures", "Life", "Notes"];
const REFLECT = ["What does this verse show me about God?", "What does it show me about people, or about me?", "Is there a promise to trust, a command to obey or a warning to heed?", "What is one thing I will do about it today?"];

function setTabs() {
  $("tabs").innerHTML = TABS.map(t => `<button data-tab="${t}" aria-pressed="${t === tab}">${t}</button>`).join("");
}

async function study(raw, ex, mine) {
  setTabs();
  $("study").scrollTop = 0;
  const put = h => { if (mine === turn) $("pane").innerHTML = h; };
  if (tab === "Meaning") {
    const olds = [...new Set((plain(raw).match(wordRe) || []).map(w => w.toLowerCase()))];
    put((ex ? `<h3>In plain English</h3><p class="plain">${esc(ex.mean)}</p>${ex.back.length ? `<h3>Background</h3>${ex.back.map(x => `<p>${esc(x)}</p>`).join("")}` : ""}`
      : `<p>The plain-English explanation for this verse hasn't been written yet. The Original words, Commentary and Scriptures sections are ready to use.</p>`)
      + (olds.length ? `<h3>Old words in this verse</h3><dl>${olds.map(w => `<dt>${esc(w)}</dt><dd>${esc(OLD_WORDS[w])}</dd>`).join("")}</dl>` : ""));
  } else if (tab === "Original words") {
    const heb = at.b < 39, lang = heb ? "he" : "el", words = tagged(raw), dict = await maybe(`words/${heb ? "H" : "G"}.json`);
    const deep = (ex?.words || []).map(([w, o, say, means, why, today, here]) => `<article><h3>“${esc(w)}”</h3><p><span class="orig" lang="${lang}" dir="auto">${esc(o)}</span> <i>${esc(say)}</i></p><dl><dt>What it means</dt><dd>${esc(means)}</dd><dt>Why this word was used</dt><dd>${esc(why)}</dd><dt>How it relates to English today</dt><dd>${esc(today)}</dd><dt>What it opens up in this verse</dt><dd>${esc(here)}</dd></dl></article>`).join("");
    const seen = new Set(), rows = !dict ? "" : words.flatMap(([w, ids]) => ids.filter(i => dict[i] && !seen.has(i) && seen.add(i)).map(i => `<dt>${esc(w)}</dt><dd><span class="orig" lang="${lang}" dir="auto">${esc(dict[i][0])}</span> <i>${esc(dict[i][1])}</i><br>${esc(dict[i][2])}${dict[i][3] ? `<br><span class="small">In the KJV: ${esc(dict[i][3])}</span>` : ""}</dd>`)).join("");
    put((deep || "<p>The full word study for this verse hasn't been written yet.</p>")
      + (rows ? `<details${deep ? "" : " open"}><summary>Every word in the dictionary</summary><p class="small">Dictionary meanings from Strong's. ${heb ? "The Old Testament was written mostly in Hebrew, with some passages in Aramaic." : "The New Testament was written in Greek."} A word can have several meanings, and the sentence decides which one fits.</p><dl>${rows}</dl></details>` : ""));
  } else if (tab === "Commentary") {
    const n = await maybe(`notes/${BOOKS[at.b][0]}.json`), list = n?.[at.c - 1] || [];
    let near = false, hit = list.filter(x => x[0] <= at.v && at.v <= x[1]);
    if (!hit.length && list.length) near = true, hit = [list.filter(x => x[0] <= at.v).pop() || list[0]];   // nearest passage, shown with its own verse numbers
    put(hit.length ? hit.map(x => `<h3>${near ? "Nearest note: " : ""}On verse${x[1] > x[0] ? `s ${x[0]} to ${x[1]}` : " " + x[0]}</h3><p>${esc(x[2])}</p>`).join("") + `<p class="small">Matthew Henry's Concise Commentary, 1706, public domain. He comments on passages, so nearby verses share a note.</p>`
      : "<p>No commentary is available for this passage.</p>");
  } else if (tab === "Scriptures") {
    const r = await maybe(`refs/${BOOKS[at.b][0]}.json`);
    let ids = r?.[at.c - 1]?.[at.v - 1] || [];
    const computed = ids[0] === 0; if (computed) ids = ids.slice(1);
    if (!ids.length) return put("<p>No related scriptures are available for this verse.</p>");
    const draw = async n => {
      const rows = await Promise.all(ids.slice(0, n).map(async id => {
        const b = Math.floor(id / 1e6), c = Math.floor(id / 1e3) % 1e3, v = id % 1e3, bk = await bookOf(b).catch(() => null);
        return `<button class="ref" data-go="${b},${c},${v}"><b>${esc(name(b, c, v))}</b><span>${show(bk?.[c - 1]?.[v - 1] || "", false)}</span></button>`;
      }));
      put(`<p class="small">${computed ? "The Treasury has no entry for this verse, so these were matched by shared wording." : "From the Treasury of Scripture Knowledge, closest wording first."} Tap one to read it in place; your browser's Back brings you back.</p>${rows.join("")}${ids.length > n ? `<button id="more">Show ${ids.length - n} more</button>` : ""}`);
      if ($("more")) $("more").onclick = () => draw(99);
    };
    await draw(6);
  } else if (tab === "Life") {
    put((ex?.life.length ? `<h3>Living it out</h3>${ex.life.map(x => `<p class="plain">${esc(x)}</p>`).join("")}` : `<p>The life application for this verse hasn't been written yet. Use these questions to work it out yourself.</p>`)
      + `<h3>Ask yourself</h3><ul>${REFLECT.map(q => `<li>${q}</li>`).join("")}</ul><button id="reflect">Answer these in my notes</button>`);
    if (mine === turn) $("reflect").onclick = () => {
      const old = notes[key()]?.t; saveNote(key(), (old ? old + "\n\n" : "") + REFLECT.map(q => q + "\n").join("\n")); setTab("Notes");
    };
  } else {
    const k = key();
    put(`<h3><label for="note">My notes on ${esc(name(at.b, at.c, at.v))}</label></h3><textarea id="note" placeholder="Write what stands out to you"></textarea><p class="small" id="saved">${notes[k] ? "Saved on this device" : "Saves as you type, on this device"}</p>`);
    if (mine !== turn) return;
    $("note").value = notes[k]?.t || "";
    $("note").oninput = e => { $("saved").textContent = saveNote(k, e.target.value) ? "Saved on this device" : "This browser is blocking storage, so the note was not saved. Copy it somewhere safe."; };
  }
}
function saveNote(k, t) {
  if (t.trim()) notes[k] = { t, at: Date.now() }; else delete notes[k];
  $("text").querySelector(`[data-v="${at.v}"]`)?.classList.toggle("has", !!notes[k]);
  return store.set("notes", notes);
}
function setTab(t) { tab = t; store.set("tab", t); route(); }

// ---- lists shown in the reading column
function list(title, html) {
  ++turn; document.body.classList.remove("open");
  $("where").textContent = title; $("text").innerHTML = html; $("read").scrollTop = 0;
}
function notesList() {
  const ks = Object.keys(notes).sort((a, b) => notes[b].at - notes[a].at);
  list("My notes", (ks.length ? ks.map(k => { const [code, c, v] = k.split(/[ :]/), b = BOOKS.findIndex(x => x[0] === code); return `<button class="ref" data-go="${b},${c},${v}"><b>${esc(name(b, c, v))}</b><span>${esc(notes[k].t)}</span></button>`; }).join("") : "<p>Notes you write on a verse are collected here.</p>")
    + `<h3>Back up or move notes</h3><p class="small">Copy your notes from this device, then paste them here on another one.</p><textarea id="backup" aria-label="Notes backup"></textarea><div class="row"><button id="copy">Copy my notes</button><button id="restore">Add pasted notes</button></div><p class="small" id="bmsg"></p>`);
  $("copy").onclick = async () => { $("backup").value = JSON.stringify(notes); try { await navigator.clipboard.writeText($("backup").value); $("bmsg").textContent = "Copied"; } catch { $("backup").select(); $("bmsg").textContent = "Select the text above and copy it"; } };
  $("restore").onclick = () => {
    try {
      const inn = JSON.parse($("backup").value); let n = 0;
      for (const [k, x] of Object.entries(inn)) if (/^\w{3} \d+:\d+$/.test(k) && BOOKS.some(b => k.startsWith(b[0])) && typeof x?.t === "string" && !(notes[k]?.at >= x.at)) { notes[k] = { t: x.t, at: +x.at || Date.now() }; n++; }
      store.set("notes", notes); notesList(); $("bmsg").textContent = `${n} notes added`;
    } catch { $("bmsg").textContent = "That isn't a notes backup. Paste the whole text you copied."; }
  };
}
async function search(q) {
  const words = q.toLowerCase().match(/[a-z']+/g); if (!words) return;
  list(`“${q}”`, "Searching…");
  const mine = turn, hits = []; let done = 0;
  const res = await Promise.all(BOOKS.map((_, b) => bookOf(b).then(x => { if (mine === turn) $("text").textContent = `Searching… ${++done} of 66 books`; return x; }, () => null)));
  if (mine !== turn) return;
  const phrase = words.join(" ");
  res.forEach((bk, b) => bk?.forEach((ch, c) => ch.forEach((t, v) => {
    const p = " " + plain(t).toLowerCase().replace(/[^a-z' ]/g, "") + " ";
    if (words.every(w => p.includes(" " + w))) hits.push([p.includes(phrase) ? 0 : 1, b, c + 1, v + 1, t]);
  })));
  hits.sort((a, b) => a[0] - b[0]);
  const failed = res.filter(x => !x).length;
  $("text").innerHTML = `<p class="small">${hits.length} verse${hits.length === 1 ? "" : "s"}${hits.length > 100 ? ", showing the first 100" : ""}${failed ? `. ${failed} books could not be loaded` : ""}</p>` + hits.slice(0, 100).map(([, b, c, v, t]) => `<button class="ref" data-go="${b},${c},${v}"><b>${esc(name(b, c, v))}</b><span>${show(t, false)}</span></button>`).join("");
}

// ---- controls
$("book").innerHTML = BOOKS.map((b, i) => `<option value="${i}">${b[1]}</option>`).join("");
$("book").onchange = e => go(+e.target.value, 1, 1);
$("chapter").onchange = e => go(at.b, +e.target.value, 1);
$("prev").onclick = () => at.c > 1 ? go(at.b, at.c - 1, 1) : at.b && go(at.b - 1, BOOKS[at.b - 1][2], 1);
$("next").onclick = () => at.c < BOOKS[at.b][2] ? go(at.b, at.c + 1, 1) : at.b < 65 && go(at.b + 1, 1, 1);
$("find").onsubmit = e => { e.preventDefault(); const q = $("q").value.trim(), r = parseRef(q); if (r) go(...r); else if (q) search(q); };
$("mynotes").onclick = notesList;
$("close").onclick = () => document.body.classList.remove("open");
const sizes = [18, 20, 23, 27];
const setSize = n => { document.documentElement.style.setProperty("--size", n + "px"); store.set("size", n); };
$("size").onclick = () => setSize(sizes[(sizes.indexOf(store.get("size", 20)) + 1) % sizes.length]);
setSize(store.get("size", 20));
document.addEventListener("click", e => {
  const v = e.target.closest("[data-v]"), g = e.target.closest("[data-go]"), t = e.target.closest("[data-tab]");
  if (v) go(at.b, at.c, +v.dataset.v); else if (g) go(...g.dataset.go.split(",").map(Number)); else if (t) setTab(t.dataset.tab);
});
if ("serviceWorker" in navigator && document.querySelector("link[rel=manifest]")) navigator.serviceWorker.register("sw.js").catch(() => {});
addEventListener("hashchange", route);
route();
}
