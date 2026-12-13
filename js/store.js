// Saves progress on the tablet (localStorage). Nothing leaves the device.
const KEY = 'zinnia-adventure-v1';

const defaults = () => ({
  playerName: '',       // asked the first time ("What is your name?")
  coins: 0,
  stars: 0,
  stickers: [],          // collected sticker ids
  pet: null,             // { kind, name }
  skills: {},            // id -> { seen, right, streak, level, last, history: [1,0,...] }
  sessions: [],          // { date, world, right, total, secs }
  daily: {},             // 'YYYY-MM-DD' -> { secs, right, total }
  settings: {
    voiceOn: true,
    sfxOn: true,
    micOn: true,
    speechRate: 1,
    voiceName: '',
    sessionLength: 8,
    dailyPerWorld: 'all',  // daily mission: 'all' = every topic in every area; a number = questions per area; 0 = off
    examPerDay: 'auto',   // exam practice questions per day after the mission ('auto' = based on exam dates and readiness)     // daily mission: questions in EVERY area each day (0 = off)
    dailyMinutes: 0,      // (old setting, replaced by sittings)
    sittingMinutes: 40,   // one sitting = 40 minutes of play (0 = no limit)
    sittingsPerDay: 5,    // up to 5 sittings a day
    breakMinutes: 30,     // a break of at least 30 minutes between sittings
    rollover: true,          // unfinished work from yesterday is added to today
    extendOnStruggle: true, // a lot wrong → a longer sitting, and extra sitting(s), on the topics she found hard
    extraNumberLines: true, // she finds number lines hard: practise them in every adventure
    holiday: { on: true, n: 15, newPct: 30 }, // 🌴 gentle daily Holiday Mission (school holidays)
  },
});

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaults();
    const d = JSON.parse(raw);
    const base = defaults();
    const out = { ...base, ...d, settings: { ...base.settings, ...(d.settings || {}) } };
    // One-time update: sittings changed from 20 to 30 minutes (a sitting already finished today stays finished)
    if (!out.settings.sit30) {
      if (out.settings.sittingMinutes === 20) { out.settings.sittingMinutes = 30;
        for (const day of Object.values(out.daily || {})) for (const s of day.sittings || []) if (s.secs >= 1190) s.done = true; }
      out.settings.sit30 = true;
    }
    // One-time update: sittings changed from 30 to 40 minutes (a sitting already finished today stays finished)
    if (!out.settings.sit40) {
      if (out.settings.sittingMinutes === 30) { out.settings.sittingMinutes = 40;
        for (const day of Object.values(out.daily || {})) for (const s of day.sittings || []) if (s.secs >= 1790) s.done = true; }
      out.settings.sit40 = true;
    }
    // One-time: exam focus for the Integrated Studies exam (Fri 4 Dec): 80% Integrated Studies, 20% Reading, rounds of 20
    if (!out.settings.focusIS) {
      out.settings.focus = { on: true, until: '2026-12-04', mix: { 'Integrated Studies': 80, 'Reading & Comprehension': 20 }, size: 20 };
      out.settings.focusIS = true;
    }
    // One-time (4 Dec 2026): breaks turned off at Mummy's request
    if (!out.settings.noBreak1) { out.settings.breakMinutes = 0; out.settings.noBreak1 = true; }
    // One-time (4 Dec 2026): Mummy's topics for the Integrated Studies exam: groups, limbs, senses & organs, plants, family
    if (!out.settings.focusTopics1) {
      out.settings.focus ||= { on: true, until: '2026-12-04', mix: { 'Integrated Studies': 80, 'Reading & Comprehension': 20 }, size: 20 };
      out.settings.focus.topics = ['w-groups', 'w-limbs', 'w-body', 'w-senses', 'w-organs', 'w-plants', 'w-plantcycle', 'w-family'];
      out.settings.focus.topicsOn = true;
      out.settings.focusTopics1 = true;
    }
    // One-time (4 Dec 2026): Mummy: only Integrated Studies, only plants (parts, cycle, stages, importance), no breaks
    if (!out.settings.focusPlants1) {
      out.settings.focus ||= { on: true, until: '2026-12-04', size: 20 };
      out.settings.focus.on = true;
      if (!out.settings.focus.until || out.settings.focus.until < '2026-12-04') out.settings.focus.until = '2026-12-04';
      out.settings.focus.mix = { 'Integrated Studies': 100 };
      out.settings.focus.topics = ['w-plants', 'w-plantcycle'];
      out.settings.focus.topicsOn = true;
      out.settings.breakMinutes = 0;
      out.settings.focusPlants1 = true;
    }
    // One-time (4 Dec 2026): add her Discovering Plants book pages (94–109) to the plant rounds
    if (!out.settings.focusPlants2) {
      const f = out.settings.focus;
      if (f && f.topics && f.topics.includes('w-plants') && !f.topics.includes('w-plantbook')) f.topics.push('w-plantbook');
      out.settings.focusPlants2 = true;
    }
    // One-time (4 Dec 2026): add her Discovering Myself and Discovering Animals book pages to the rounds
    if (!out.settings.focusBooks1) {
      const f = out.settings.focus;
      if (f && f.topics) for (const t of ['w-mebook', 'w-animalbook']) if (!f.topics.includes(t)) f.topics.push(t);
      out.settings.focusBooks1 = true;
    }
    // One-time (4 Dec 2026): add her teacher's study notes (plants, family, school, animals) to the rounds
    if (!out.settings.focusTeacher1) {
      const f = out.settings.focus;
      if (f && f.topics) for (const t of ['w-tplants', 'w-tfamily', 'w-school', 'w-tanimals']) if (!f.topics.includes(t)) f.topics.push(t);
      out.settings.focusTeacher1 = true;
    }
    // One-time (4 Dec 2026): Mummy: all Integrated Studies exam topics (every study guide area and every teacher PDF), no breaks
    if (!out.settings.focusAllIS1) {
      out.settings.focus ||= { on: true, size: 20 };
      out.settings.focus.on = true;
      if (!out.settings.focus.until || out.settings.focus.until < '2026-12-04') out.settings.focus.until = '2026-12-04';
      out.settings.focus.mix = { 'Integrated Studies': 100 };
      out.settings.focus.topics = ['w-tplants', 'w-plants', 'w-plantcycle', 'w-plantbook', 'w-tfamily', 'w-family', 'w-school', 'w-groups',
        'w-limbs', 'w-body', 'w-senses', 'w-organs', 'w-mebook', 'w-tanimals', 'w-animals', 'w-animalbook'];
      out.settings.focus.topicsOn = true;
      out.settings.breakMinutes = 0;
      out.settings.focusAllIS1 = true;
    }
    // One-time (4 Dec 2026): Mummy: no Reading at all in exam practice right now, only Integrated Studies
    if (!out.settings.focusNoRead1) {
      if (out.settings.focus) { out.settings.focus.on = true; out.settings.focus.mix = { 'Integrated Studies': 100 }; }
      out.settings.focusNoRead1 = true;
    }
    // One-time (4 Dec 2026): Integrated Studies is done. Mummy: separate sections, 100% Maths, 100% Bible, 100% IT (not mixed), Maths first
    if (!out.settings.focusSections1) {
      out.settings.focus ||= { size: 20 };
      out.settings.focus.on = true;
      out.settings.focus.until = '2026-12-08';
      out.settings.focus.sections = ['Mathematics', 'Bible', 'Information Technology'];
      out.settings.focus.sec = 'Mathematics';
      out.settings.breakMinutes = 0;
      out.settings.focusSections1 = true;
    }
    // One-time (4 Dec 2026): Mummy chooses the subject in the Parent Zone. Start with Maths only.
    if (!out.settings.focusOnly1) {
      if (out.settings.focus) { out.settings.focus.only = 'Mathematics'; out.settings.focus.sec = 'Mathematics'; }
      out.settings.focusOnly1 = true;
    }
    // One-time (7 Dec 2026): Maths exam is done. Mummy: exam practice for Bible and IT (study guides). Nothing else is removed.
    if (!out.settings.focusBibleIT1) {
      out.settings.focus ||= { size: 20 };
      out.settings.focus.on = true;
      if (!out.settings.focus.until || out.settings.focus.until < '2026-12-08') out.settings.focus.until = '2026-12-08';
      out.settings.focus.sections = ['Bible', 'Information Technology'];
      out.settings.focus.only = null;
      out.settings.focus.sec = 'Bible';
      out.settings.focusBibleIT1 = true;
    }
    // One-time (7 Dec 2026): Mummy: 40-minute lessons with 40 or more questions
    if (!out.settings.focusLesson40) {
      out.settings.focus ||= {};
      out.settings.focus.size = 40;
      out.settings.focus.minutes = 40;
      out.settings.focusLesson40 = true;
    }
    // 🌴 Christmas holiday (from 12 Dec 2026): exams are over, so a gentle daily Holiday Mission instead of the big plan
    if (!out.settings.holidayOn1) {
      out.settings.holiday = { on: true, n: 15, newPct: 30 };
      if (out.settings.focus) out.settings.focus.on = false;
      out.settings.holidayOn1 = true;
    }
    return out;
  } catch (e) { return defaults(); }
}

export const store = load();

export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {}
}

export function resetAll() {
  const fresh = defaults();
  for (const k of Object.keys(store)) delete store[k];
  Object.assign(store, fresh);
  save();
}

// The tablet's own calendar day (local time), so the day ends at midnight in Jamaica, not 7 pm
export const dayKey = (t = new Date()) => {
  const d = new Date(t);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
export const today = () => dayKey();

export function skill(id) {
  if (!store.skills[id]) store.skills[id] = { seen: 0, right: 0, streak: 0, wrongRun: 0, level: 1, last: 0, history: [] };
  return store.skills[id];
}

// Record an answer and adapt difficulty (levels 1..3)
export function record(id, correct) {
  const s = skill(id);
  s.seen++; s.last = Date.now();
  s.history.push(correct ? 1 : 0);
  if (s.history.length > 20) s.history.shift();
  if (correct) {
    s.right++; s.streak++; s.wrongRun = 0;
    if (s.streak >= 3 && s.level < 3) { s.level++; s.streak = 0; }
  } else {
    s.streak = 0; s.wrongRun++;
    if (s.wrongRun >= 2 && s.level > 1) { s.level--; s.wrongRun = 0; }
  }
  const d = (store.daily[today()] ||= { secs: 0, right: 0, total: 0 });
  d.total++; if (correct) d.right++;
  save();
}

// Recent accuracy 0..1 (unknown skills count as 0.5)
export function mastery(id) {
  const h = store.skills[id]?.history || [];
  if (!h.length) return 0.5;
  const recent = h.slice(-10);
  return recent.reduce((a, b) => a + b, 0) / recent.length;
}

// Weight for picking practice: weak + not-seen-recently skills come up more
export function needWeight(id) {
  const s = store.skills[id];
  if (!s) return 1.2;
  const hoursAgo = (Date.now() - s.last) / 36e5;
  return (1.15 - mastery(id)) * 2 + Math.min(hoursAgo / 24, 1);
}

export function addTime(secs) {
  const d = (store.daily[today()] ||= { secs: 0, right: 0, total: 0 });
  d.secs += secs;
  save();
}
