// "Many ways to remember": the same Bible and IT exam facts asked in lots of different ways
// (riddles, spot the mistake, what is missing, little stories, moving blanks, put in order),
// so the facts stick for her theory exams. Bible: verses Aa to Ii. IT: her study guide.
import { pick, shuffle, sample, esc } from '../util.js';

const mk = (q, a, wrong, explain, pic = '') => {
  const long = [a, ...wrong].some(x => String(x).length > 30);
  return {
    say: q.replace(/_{3}/g, 'blank'), text: q,
    visual: pic ? (pic.startsWith('<') ? pic : `<div style="font-size:90px">${pic}</div>`) : '',
    options: shuffle([a, ...wrong]).map(x => ({ html: `<span class="lbl" style="font-size:${long ? 20 : 26}px">${esc(x)}</span>`, value: x, say: x })),
    cols: wrong.length === 1 ? 'two' : '', answer: a, explain,
  };
};
const big = t => `<div class="sentence" style="font-size:clamp(24px,4vw,36px)">${esc(t)}</div>`;
// Silly words that can never make a real verse or a true sentence
const SILLY = ['banana', 'spoon', 'pillow', 'bucket', 'sock', 'puddle', 'crayon', 'teapot', 'button', 'carrot'];
const cap = w => w[0].toUpperCase() + w.slice(1);
const sillyFor = (word, n, not = []) => sample(SILLY.filter(w => !not.includes(w)), n).map(w => (/^[A-Z]/.test(word) ? cap(w) : w));

// ---------------- Bible: verses Aa to Ii ----------------
// letter, verse, book, chapter, verse number, parts (for put-in-order), what it is about, little stories, questions about it
const V = [
  { l: 'A', v: 'All have sinned and come short of the glory of God.', book: 'Romans', ch: 3, n: 23, parts: ['All have sinned,', 'and come short', 'of the glory of God.'], about: 'everyone has done wrong things',
    stories: ['Sam says, "I have never done anything wrong." Which verse tells us that everyone has sinned?'],
    qs: [['Who has sinned?', 'all of us', ['nobody', 'only grown-ups']], ['We all come short of the glory of...', 'God', ['the king', 'the sun']]] },
  { l: 'B', v: 'Believe on the Lord Jesus Christ, and thou shalt be saved.', book: 'Acts', ch: 16, n: 31, parts: ['Believe on', 'the Lord Jesus Christ,', 'and thou shalt be saved.'], about: 'how to be saved',
    stories: ['Zinnia\'s friend asks, "How can I be saved?" Which verse can Zinnia tell her?'],
    qs: [['Who must we believe on?', 'the Lord Jesus Christ', ['Moses', 'the king']], ['What happens when we believe on Jesus?', 'we shall be saved', ['we get a new toy', 'we fall asleep']]] },
  { l: 'C', v: 'Children, obey your parents in the Lord: for this is right.', book: 'Ephesians', ch: 6, n: 1, parts: ['Children,', 'obey your parents in the Lord:', 'for this is right.'], about: 'children obeying their parents',
    stories: ['Mummy says, "Time to brush your teeth." Zinnia goes right away. Which verse is she obeying?', 'Daddy asks Zinnia to put away her toys. Which verse tells her to do it?'],
    qs: [['Who must obey?', 'children', ['parents', 'pets']], ['Children must obey their...', 'parents', ['friends', 'toys']], ['Why should children obey their parents?', 'for this is right', ['to get a sweet', 'because it is fun']]] },
  { l: 'D', v: 'Depart from evil, and do good.', book: 'Psalms', ch: 34, n: 14, parts: ['Depart', 'from evil,', 'and do good.'], about: 'staying away from bad things and doing good',
    stories: ['Some children are being unkind to a new girl. Zinnia walks away and helps the new girl. Which verse is she doing?'],
    qs: [['Depart means...', 'go away from', ['come close to', 'sing about']], ['What should we go away from?', 'evil (bad things)', ['good things', 'our family']], ['What should we do instead?', 'good', ['evil', 'nothing']]] },
  { l: 'E', v: 'Even a child is known by his doings.', book: 'Proverbs', ch: 20, n: 11, parts: ['Even a child', 'is known', 'by his doings.'], about: 'people knowing us by what we do',
    stories: ['Zinnia always shares and says thank you. Her teacher can see she is kind. Which verse is this?'],
    qs: [['Who is known by his doings?', 'a child', ['a king', 'a dog']], ['Doings means...', 'the things we do', ['the things we eat', 'our shoes']]] },
  { l: 'F', v: 'Fear not: for I am with thee.', book: 'Isaiah', ch: 43, n: 5, parts: ['Fear not:', 'for I am', 'with thee.'], about: 'not being afraid, because God is with us',
    stories: ['It is dark and there is loud thunder. Zinnia feels scared. Which verse can she say?', 'Zinnia is going to a new class and feels afraid. Which verse can help her?'],
    qs: [['Fear not means...', 'do not be afraid', ['be afraid', 'run away']], ['Who is with us?', 'God', ['nobody', 'a stranger']]] },
  { l: 'G', v: 'God is love.', book: '1st John', ch: 4, n: 8, parts: ['God', 'is', 'love.'], about: 'God\'s love',
    stories: ['Zinnia wants to tell her friend how much God loves her. Which short verse can she say?'],
    qs: [['What is God?', 'love', ['tired', 'small']], ['How many words are in this verse: God is love?', 'three', ['five', 'ten']]] },
  { l: 'H', v: 'Honour thy father and thy mother.', book: 'Exodus', ch: 20, n: 12, parts: ['Honour', 'thy father', 'and thy mother.'], about: 'respecting our father and mother',
    stories: ['Zinnia speaks kindly to Mummy and Daddy and listens to them. Which verse is she doing?'],
    qs: [['Honour means...', 'respect and obey', ['shout at', 'run away from']], ['Who should we honour?', 'our father and mother', ['only our friends', 'our toys']], ['Thy means...', 'your', ['my', 'their']]] },
  { l: 'I', v: 'If ye shall ask anything in My name, I will do it.', book: 'John', ch: 14, n: 14, parts: ['If ye shall ask', 'anything in My name,', 'I will do it.'], about: 'praying and asking in Jesus\' name',
    stories: ['Zinnia\'s grandma is sick. Zinnia prays and asks Jesus to help her. Which verse tells us we can ask?'],
    qs: [['In whose name do we ask?', 'Jesus\' name', ['our own name', 'the teacher\'s name']], ['How do we ask God for things?', 'we pray', ['we shout', 'we hide']]] },
];
const ref = x => `${x.book} ${x.ch}:${x.n}`;
const STOP = new Set('a an and the of is on in for be from his my any thy thou ye i am by do it with this your shall have'.split(' '));
const words = x => x.v.replace(/[.,:;]/g, '').split(' ');
const keyWords = x => words(x).filter(w => w.length > 2 && !STOP.has(w.toLowerCase()));
const others = (x, n) => sample(V.filter(y => y !== x), n);

const BIBLE_WAYS = [
  // Riddle
  () => { const x = pick(V); return mk(`Riddle! I am a memory verse. I start with the letter ${x.l}. I am about ${x.about}. Which verse am I?`, x.v, others(x, 2).map(y => y.v), `${x.l}: ${x.v} (${ref(x)})`, '🕵️'); },
  // A blank that moves to a different word each time
  () => { const x = pick(V), w = pick(keyWords(x)); const shown = x.v.replace(new RegExp(`\\b${w}\\b`), '___');
    return mk(`Which word is missing? ${shown}`, w, sillyFor(w, 2), `${x.v} (${ref(x)})`, big(shown)); },
  // Spot the mistake
  () => { const x = pick(V), w = pick(keyWords(x)), bad = sillyFor(w, 1)[0]; const wrongV = x.v.replace(new RegExp(`\\b${w}\\b`), bad);
    const kw = keyWords(x).filter(k => k !== w), real = kw.length >= 2 ? sample(kw, 2) : sample([...new Set(words(x).filter(k => k !== w))], 2);
    return mk(`Oops! Ollie said the verse wrong: "${wrongV}" Which word is wrong?`, bad, real, `It should say: ${x.v}`, '🙊'); },
  // Which is the right way to say it?
  () => { const x = pick(V), w = pick(keyWords(x)); const one = x.v.replace(new RegExp(`\\b${w}\\b`), sillyFor(w, 1)[0]);
    const mixed = [...x.parts].reverse().join(' ').replace(/[.,:]$/, '') + '.';
    return mk(`Which one is the RIGHT way to say the ${x.l} verse?`, x.v, [one, mixed === x.v ? one + ' ' : mixed], `${x.l}: ${x.v}`, '✅'); },
  // What comes next?
  () => { const x = pick(V), cut = 1 + Math.floor(Math.random() * (x.parts.length - 1)); const start = x.parts.slice(0, cut).join(' '), rest = x.parts.slice(cut).join(' ');
    const wrongs = others(x, 2).map(y => y.parts.slice(-1)[0]);
    return mk(`Finish the verse: "${start} ..." What comes next?`, rest, wrongs.filter(t => t !== rest).length === 2 ? wrongs : ['and do good.', 'with thee.'].filter(t => t !== rest).slice(0, 2), x.v, big(start + ' ...')); },
  // How does it start?
  () => { const x = pick(V), end = x.parts.slice(-1)[0];
    return mk(`A verse ends with "...${end}" How does it start?`, x.parts[0], others(x, 2).map(y => y.parts[0]), x.v, big('... ' + end)); },
  // Missing number in the reference
  () => { const x = pick(V), nums = [...new Set(V.map(y => y.n).filter(n => n !== x.n))];
    return mk(`"${x.v}" is found in ${x.book} ${x.ch}:___. Which number is missing?`, String(x.n), sample(nums, 2).map(String), `${x.v} is ${ref(x)}.`, big(`${x.book} ${x.ch}:___`)); },
  // Missing book
  () => { const x = pick(V);
    return mk(`"${x.v}" is found in ___ ${x.ch}:${x.n}. Which book is missing?`, x.book, others(x, 2).map(y => y.book).filter(b => b !== x.book).concat(['Genesis', 'Matthew']).slice(0, 2), `${x.v} is ${ref(x)}.`, big(`___ ${x.ch}:${x.n}`)); },
  // Reference to letter
  () => { const x = pick(V);
    return mk(`The verse in ${ref(x)} starts with which letter?`, x.l, sample(V.filter(y => y !== x).map(y => y.l), 2), `${ref(x)}: ${x.v} It starts with ${x.l}.`, big('📖 ' + ref(x))); },
  // Letter to reference
  () => { const x = pick(V);
    return mk(`Where is the ${x.l} verse found?`, ref(x), others(x, 2).map(ref), `The ${x.l} verse, "${x.v}", is ${ref(x)}.`, big(x.l)); },
  // A little story
  () => { const x = pick(V);
    return mk(pick(x.stories), x.v, others(x, 2).map(y => y.v), `${x.v} (${ref(x)})`, '📖'); },
  // Understand the verse
  () => { const x = pick(V), [q, a, w] = pick(x.qs);
    return mk(`${x.v} ${q}`, a, w, `${x.v} ${q} ${cap(a)}.`, big(x.v)); },
  // True or false: the place
  () => { const x = pick(V), right = Math.random() < 0.5, shownRef = right ? ref(x) : ref(others(x, 1)[0]);
    return mk(`True or false: "${x.v}" is found in ${shownRef}.`, right ? 'true' : 'false', [right ? 'false' : 'true'], `${x.v} is ${ref(x)}.`, right ? '✅' : '🤔'); },
  // True or false: the meaning
  () => { const x = pick(V), y = others(x, 1)[0], right = Math.random() < 0.5;
    return mk(`True or false: The verse "${x.v}" is about ${right ? x.about : y.about}.`, right ? 'true' : 'false', [right ? 'false' : 'true'], `"${x.v}" is about ${x.about}.`, right ? '✅' : '🤔'); },
  // Which letter comes next?
  () => { const i = Math.floor(Math.random() * (V.length - 1)), x = V[i], y = V[i + 1];
    return mk(`After the ${x.l} verse, "${x.v}", which verse comes next?`, y.v, sample(V.filter(z => z !== y && z !== x), 2).map(z => z.v), `${x.l} then ${y.l}: ${y.v}`, '🔠'); },
];

// Doctrinal drill answers turned around: true or false
export function bibleRememberSkills(DRILLS) {
  const drillTF = () => { const [q, a, wrongs, reason] = pick(DRILLS), right = Math.random() < 0.5, said = right ? a : pick(wrongs);
    return mk(`${q} Ollie says: "${said}" Is Ollie right?`, right ? 'yes, Ollie is right' : 'no, Ollie is wrong', [right ? 'no, Ollie is wrong' : 'yes, Ollie is right'], `${q} ${a} ${reason}`, '🦉'); };
  return [
    { id: 'b-ways', name: 'Bible: remember it many ways', emoji: '🧠', gen: () => (Math.random() < 0.15 ? drillTF() : pick(BIBLE_WAYS)()) },
    { id: 'b-order', name: 'Put the verse in order', emoji: '🧩', type: 'order',
      gen() {
        if (Math.random() < 0.3) { // put three verses in A B C order
          const i = Math.floor(Math.random() * (V.length - 2)), three = V.slice(i, i + 3).map(x => x.parts[0].replace(/[,:]$/, '') + ' ...');
          return { type: 'order', say: 'Put these verses in A B C order. Tap the first one, then the next.', text: 'Put the verses in A B C order.', items: shuffle(three), answer: three,
            explain: `${V[i].l}, ${V[i + 1].l}, ${V[i + 2].l}: ${V.slice(i, i + 3).map(x => x.v).join(' ')}` };
        }
        const x = pick(V);
        return { type: 'order', say: `Put the ${x.l} verse in order. Tap the first part, then the next part.`, text: `Put the ${x.l} verse in order (${ref(x)}).`, items: shuffle(x.parts), answer: x.parts,
          explain: `${x.v} (${ref(x)})` };
      } },
  ];
}

// ---------------- Information Technology: the study guide ----------------
const PARTS = [
  { n: 'screen', e: '🖥️', io: 'output', does: 'I show pictures and words. My other name is the monitor.' },
  { n: 'keyboard', e: '⌨️', io: 'input', does: 'I have keys with letters and numbers. You type on me.' },
  { n: 'mouse', e: '🖱️', io: 'input', does: 'You move me with your hand to point and click.' },
  { n: 'system unit', e: '🗄️', io: 'process', does: 'I am the box that thinks, like the brain of the computer.' },
];
const TYPES = [
  { n: 'laptop', e: '💻', does: 'I fold shut. You can carry me in a bag and use me on your lap.' },
  { n: 'tablet', e: '📲', does: 'I am a flat touch screen. You tap me with your fingers. I have no keyboard.' },
  { n: 'desktop', e: '🖥️', does: 'I stay on a desk. My screen, keyboard, mouse and system unit are all apart.' },
  { n: 'smartphone', e: '📱', does: 'I am a phone that is also a computer. I fit in your pocket.' },
];
// Software examples from the teacher's "Hardware and Software" slides
const SOFT = ['Roblox', 'Scratch', 'YouTube Kids', 'Microsoft Word', 'Google Chrome', 'a game app', 'a drawing app'];
const HARD = ['the mouse', 'the keyboard', 'the screen', 'the system unit', 'a printer'];
const IO_MEAN = { input: 'puts information inside the computer', output: 'shows information', process: 'thinks' };
const ACTIONS = [
  ['Zinnia types her name.', 'keyboard', 'input'], ['Zinnia clicks on a picture.', 'mouse', 'input'], ['Zinnia watches a video of her class.', 'screen', 'output'],
  ['The computer thinks about what Zinnia clicked.', 'system unit', 'process'], ['Zinnia moves the arrow to the game.', 'mouse', 'input'], ['Zinnia sees her drawing come up.', 'screen', 'output'],
  ['Zinnia presses the letter Z.', 'keyboard', 'input'],
];
const DEFS = [
  ['A computer is an electronic device that can input, process, store and output information.', ['electronic', 'input', 'process', 'store', 'output', 'information']],
  ['Hardware is the part of the computer that you can touch.', ['touch', 'Hardware']],
  ['Software is a set of instructions that tells the computer how to do a task.', ['instructions', 'Software', 'task']],
  ['A computer needs step-by-step instructions to complete a task.', ['step-by-step', 'instructions']],
  ['Input puts information inside the computer.', ['Input', 'inside']],
  ['Output shows information.', ['Output', 'shows']],
  ['Process means the computer thinks.', ['thinks', 'Process']],
];
const ITW = ['input', 'output', 'process'];
const theP = p => 'the ' + p.n;

const IT_WAYS = [
  // Part riddle
  () => { const p = pick(PARTS); return mk(`Riddle! ${p.does} I am a part of the computer. What am I?`, theP(p), sample(PARTS.filter(x => x !== p), 2).map(theP), `I am the ${p.n}. ${p.does}`, '🕵️'); },
  // Type riddle
  () => { const t = pick(TYPES); return mk(`Riddle! ${t.does} I am a type of computer. What am I?`, t.n, sample(TYPES.filter(x => x !== t), 2).map(x => x.n), `I am a ${t.n}. ${t.does}`, '🕵️'); },
  // I am X: input, output or process?
  () => { const p = pick(PARTS); return mk(`"I am the ${p.n}." Am I input, output or process?`, p.io, ITW.filter(x => x !== p.io), `The ${p.n} is ${p.io}: it ${IO_MEAN[p.io]}.`, p.e); },
  // Sort into a box
  () => { const p = pick(PARTS.filter(x => x.io !== 'process')); return mk(`Sorting time! Does the ${p.n} go in the INPUT box or the OUTPUT box?`, p.io.toUpperCase(), [p.io === 'input' ? 'OUTPUT' : 'INPUT'], `The ${p.n} ${IO_MEAN[p.io]}, so it is ${p.io}.`, p.e); },
  // Fix the mistake
  () => { const p = pick(PARTS), wrong = pick(ITW.filter(x => x !== p.io)); return mk(`Ben says: "The ${p.n} is ${wrong}." Ben is wrong. What should he say?`, `The ${p.n} is ${p.io}.`, ITW.filter(x => x !== p.io && x !== wrong).map(x => `The ${p.n} is ${x}.`).concat([`The ${p.n} is software.`]).slice(0, 2), `The ${p.n} ${IO_MEAN[p.io]}, so it is ${p.io}.`, '🙋‍♂️'); },
  // What does it mean?
  () => { const w = pick(ITW); return mk(`When a part is ${w.toUpperCase()}, it...`, IO_MEAN[w], ITW.filter(x => x !== w).map(x => IO_MEAN[x]), `${cap(w)} ${IO_MEAN[w]}.`, '💡'); },
  // The same kind
  () => { const p = pick(PARTS.filter(x => x.io === 'input')), mate = PARTS.find(x => x.io === 'input' && x !== p);
    return mk(`The ${p.n} is input. Which other part is ALSO input?`, theP(mate), PARTS.filter(x => x.io !== 'input').map(theP), `The keyboard and the mouse are both input.`, p.e); },
  () => { const t = pick(TYPES), other = pick(TYPES.filter(x => x !== t));
    return mk(`A ${t.n} is a type of computer. Which one is ALSO a type of computer?`, other.n, sample(PARTS, 2).map(x => x.n), `Laptop, tablet, desktop and smartphone are the four types. The ${PARTS.map(x => x.n).join(', ')} are parts.`, t.e); },
  // What is missing from the list of four?
  () => { const p = pick(PARTS), rest = PARTS.filter(x => x !== p).map(x => x.n);
    return mk(`The four parts of the computer: ${rest.join(', ')} and ___. What is missing?`, p.n, sample(TYPES, 2).map(x => x.n), `The four parts are the screen, keyboard, mouse and system unit.`, p.e); },
  () => { const t = pick(TYPES), rest = TYPES.filter(x => x !== t).map(x => x.n);
    return mk(`The four types of computers: ${rest.join(', ')} and ___. What is missing?`, t.n, sample(PARTS, 2).map(x => x.n), `The four types are laptop, tablet, desktop and smartphone.`, t.e); },
  // Type or part?
  () => { const isType = Math.random() < 0.5, x = isType ? pick(TYPES) : pick(PARTS);
    return mk(`Is the ${x.n} a TYPE of computer or a PART of the computer?`, isType ? 'a type of computer' : 'a part of the computer', [isType ? 'a part of the computer' : 'a type of computer'], `The ${x.n} is ${isType ? 'a type of computer' : 'a part of the computer'}.`, x.e); },
  // Can you touch it?
  () => { const soft = Math.random() < 0.5, x = soft ? pick(SOFT) : pick(HARD);
    return mk(`Can you touch ${x}? So is it hardware or software?`, soft ? 'no, so it is software' : 'yes, so it is hardware', [soft ? 'yes, so it is hardware' : 'no, so it is software'], soft ? `You cannot touch ${x}, but you can use it. It is software.` : `You can touch ${x}. It is hardware.`, soft ? '📲' : '✋'); },
  // Odd one out
  () => { const r = Math.random();
    if (r < 0.33) { const t = pick(TYPES); return mk(`Odd one out: ${shuffle([...PARTS.slice(0, 3).map(x => x.n), t.n]).join(', ')}`, t.n, sample(PARTS.slice(0, 3), 2).map(x => x.n), `The ${t.n} is a type of computer. The others are parts.`, '🔎'); }
    if (r < 0.66) { const p = pick(PARTS), three = sample(TYPES, 3).map(x => x.n); return mk(`Odd one out: ${shuffle([...three, p.n]).join(', ')}`, p.n, sample(three, 2), `The ${p.n} is a part. The others are types of computers.`, '🔎'); }
    const s = pick(SOFT), three = sample(HARD, 3); return mk(`Odd one out: ${shuffle([...three, s]).join(', ')}`, s, sample(three, 2), `${cap(s)} is software. The others are hardware.`, '🔎'); },
  // A little story: which part?
  () => { const [act, part] = pick(ACTIONS), p = PARTS.find(x => x.n === part);
    return mk(`${act} Which part is doing that?`, theP(p), sample(PARTS.filter(x => x !== p), 2).map(theP), `${act} That is the ${p.n}.`, p.e); },
  // A little story: input, output or process?
  () => { const [act, part, io] = pick(ACTIONS);
    return mk(`${act} Is that input, output or process?`, io, ITW.filter(x => x !== io), `${act} The ${part} is ${io}: it ${IO_MEAN[io]}.`, PARTS.find(x => x.n === part).e); },
  // A blank that moves to a different word each time
  () => { const [d, ws] = pick(DEFS), w = pick(ws), shown = d.replace(new RegExp(`\\b${w}\\b`), '___');
    const pool = ['input', 'output', 'process', 'store', 'touch', 'instructions', 'electronic', 'information', 'task', 'thinks', 'shows', 'inside', 'Hardware', 'Software', 'Input', 'Output', 'Process', 'step-by-step'];
    const wrong = sample(pool.filter(x => x.toLowerCase() !== w.toLowerCase() && (/^[A-Z]/.test(x) === /^[A-Z]/.test(w)) && !ws.includes(x)), 2);
    return mk(`Which word is missing? ${shown}`, w, wrong, d, big(shown)); },
  // True or false, made from the facts
  () => { const p = pick(PARTS), io = Math.random() < 0.5 ? p.io : pick(ITW.filter(x => x !== p.io));
    return mk(`True or false: The ${p.n} is ${io}.`, io === p.io ? 'true' : 'false', [io === p.io ? 'false' : 'true'], `The ${p.n} is ${p.io}: it ${IO_MEAN[p.io]}.`, p.e); },
  () => { const soft = Math.random() < 0.5, x = soft ? pick(SOFT) : pick(HARD), say = Math.random() < 0.5 ? 'hardware' : 'software', ok = (say === 'software') === soft;
    return mk(`True or false: ${cap(x)} is ${say}.`, ok ? 'true' : 'false', [ok ? 'false' : 'true'], `${cap(x)} is ${soft ? 'software (you cannot touch it)' : 'hardware (you can touch it)'}.`, soft ? '📲' : '✋'); },
  // Step-by-step instructions (the teacher's notes)
  () => pick([
    mk('A set of instructions in a fixed order is called a...', 'sequence', ['computer', 'mouse'], 'A set of instructions in a fixed order is called a sequence.', '🔢'),
    mk('Which word do we use to describe the instructions that tell a computer how to work?', 'Software', ['Laptop', 'Calculator'], 'Software is a set of instructions that tells the computer how to do a task.', '📲'),
    mk('Can a computer guess what we want it to do?', 'no, we must tell it what to do', ['yes, it always knows', 'yes, if we smile at it'], 'Computers cannot guess what we want them to do. We must tell computers what to do.', '🤔'),
    mk('Computers follow instructions in the ___ we give them.', 'order', ['colour', 'size'], 'Computers follow instructions in the order we give them.', '🔢'),
    mk('Instructions tell us...', 'what to do', ['what to eat', 'what colour to wear'], 'Instructions tell us what to do. They help us complete a task.', '📋'),
    mk('Instructions help us complete a...', 'task', ['nap', 'snack'], 'Instructions help us complete a task.', '📋'),
    mk('Step-by-step means doing things one at a time and in the correct...', 'order', ['colour', 'size'], 'Step-by-step means doing things one at a time and in the correct order.', '🪜'),
    mk('What does the computer need to complete a task?', 'step-by-step instructions', ['a sandwich', 'a nap'], 'The computer needs step-by-step instructions to complete a task.', '🪜'),
    mk('Why is the order of the instructions important?', 'the task only works if the steps are in the right order', ['it is not important', 'so the computer can sleep'], 'The order of the instructions is important. A set of instructions in a fixed order is called a sequence.', '🔢'),
    mk('Making a sandwich: what is the FIRST step?', 'get the bread, peanut butter, jam and a knife', ['put the two slices together', 'spread the jam'], 'First get everything, then spread the peanut butter, then the jam, then put the slices together.', '🥪'),
    mk('Making a sandwich: what is the LAST step?', 'put the two slices together', ['get the bread', 'spread the peanut butter'], 'Get everything, spread peanut butter, spread jam, then put the two slices together.', '🥪'),
    mk('Growing a plant: what comes right after putting the seed in the soil?', 'water it', ['it grows into a plant', 'pick the flowers'], 'Seed in the soil, water it, give it sunlight, then it grows.', '🌱'),
    mk('Growing a plant: what is the LAST step?', 'it grows into a plant', ['put the seed in the soil', 'water it'], 'Seed in the soil, water it, give it sunlight, then it grows into a plant.', '🌱'),
  ]),
  // Pictures in order, like workbook page 11
  () => { const right = HOUSE_ORDER.join(', '), w1 = 'a, b, c, d, e, f', w2 = 'd, f, e, c, a, b';
    return mk('Javel\'s house pictures are in the wrong order. Which letters show the correct order?', right, [w1, w2], `First the sky (d), then the grass (f), then the yellow square (c), then the roof (e), then the door (a), then the windows (b): ${right}.`, houseRow()); },
  () => { const i = Math.floor(Math.random() * 5), x = HOUSE_ORDER[i], y = HOUSE_ORDER[i + 1];
    return mk(`Look at Javel's house pictures. Which picture comes right after picture ${x}?`, y, sample(HOUSE_ORDER.filter(z => z !== x && z !== y), 2), `The order is ${HOUSE_ORDER.join(', ')}. After ${x} comes ${y}.`, houseRow()); },
  () => mk('Look at Javel\'s house pictures. Which picture comes FIRST?', 'd', ['a', 'b'], 'First the blue sky: picture d.', houseRow()),
  () => mk('Look at Javel\'s house pictures. Which picture comes LAST?', 'b', ['a', 'd'], 'Last the windows go on: picture b.', houseRow()),
  () => { const k = pick(['plant', 'sandwich']), set = TEACH_STEPS[k];
    return mk(`${set.title}: which letters show the correct order?`, set.order.join(', '), set.wrong, `${set.order.map(l => `${l}: ${set.cards[l]}`).join(', then ')}.`, `<div style="font-size:22px;text-align:left;display:inline-block">${'ABCD'.split('').map(l => `<div><b>${l}</b> ${esc(set.cards[l])}</div>`).join('')}</div>`); },
];
// Workbook page 11, question 6: Javel's house from shapes. Picture letters as in the book.
const houseSVG = n => {
  const sky = '<rect width="100" height="100" fill="#4fb3e8"/>', grass = '<rect y="70" width="100" height="30" fill="#8cc152"/>',
    sq = '<rect x="30" y="42" width="40" height="38" fill="#f6c93b"/>', roof = '<polygon points="24,44 50,22 76,44" fill="#e0452f"/>',
    door = '<rect x="54" y="58" width="10" height="22" fill="#e0452f"/>', win = '<rect x="36" y="48" width="8" height="8" fill="#1f3f8f"/><rect x="48" y="48" width="8" height="8" fill="#1f3f8f"/><rect x="36" y="60" width="8" height="8" fill="#1f3f8f"/>';
  return `<svg viewBox="0 0 100 100" width="84" height="84" style="border-radius:6px">${[sky, grass, sq, roof, door, win].slice(0, n).join('')}</svg>`;
};
const HOUSE = { d: 1, f: 2, c: 3, e: 4, a: 5, b: 6 }, HOUSE_ORDER = ['d', 'f', 'c', 'e', 'a', 'b'];
const houseRow = () => `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">${'abcdef'.split('').map(l => `<div style="text-align:center;font:700 20px sans-serif">${l}<br>${houseSVG(HOUSE[l])}</div>`).join('')}</div>`;
// The teacher's "Giving step-by-step instructions" slides (her letters and answers)
const TEACH_STEPS = {
  plant: { title: 'Growing a plant', cards: { A: '🚿 Water the seed', B: '🌱 It grows into a plant', C: '🌰 Put the seed in the soil', D: '☀️ Give it sunlight' }, order: ['C', 'A', 'D', 'B'], wrong: ['A, B, C, D', 'C, D, A, B'] },
  sandwich: { title: 'Making a sandwich', cards: { A: '🥪 Put the two slices together', B: '🍇 Spread jam on the other slice', C: '🍞 Get the bread, peanut butter, jam and a knife', D: '🥜 Spread peanut butter on one slice' }, order: ['C', 'D', 'B', 'A'], wrong: ['A, B, C, D', 'C, B, D, A'] },
};
const IO_STEPS = [
  ['Input: Zinnia types her name on the keyboard', 'Process: the system unit thinks', 'Output: her name shows on the screen'],
  ['Input: Zinnia clicks the game with the mouse', 'Process: the system unit thinks', 'Output: the game opens on the screen'],
];
export const itRememberSkills = [
  { id: 'w-itways', name: 'Computers: remember it many ways', emoji: '🧠', gen: () => pick(IT_WAYS)() },
  { id: 'w-itorder', name: 'Computers: put it in order', emoji: '🧩', type: 'order',
    gen() {
      const r = Math.random();
      if (r < 0.3) { // Javel's house pictures (workbook page 11)
        const pics = HOUSE_ORDER.map(l => houseSVG(HOUSE[l]));
        return { type: 'order', say: 'Javel wants to make a picture of a house from shapes. Tap the pictures in the correct order. Tap the first one first.', text: 'Tap the house pictures in the correct order.',
          items: shuffle(pics), answer: pics, explain: 'First the sky, then the grass, then the yellow square, then the red roof, then the door, then the windows.' };
      }
      if (r < 0.55) { // the teacher's slides: growing a plant, making a sandwich
        const set = TEACH_STEPS[pick(['plant', 'sandwich'])], steps = set.order.map(l => set.cards[l]);
        return { type: 'order', say: `${set.title}. Tap the steps in the correct order to teach the computer.`, text: `${set.title}: tap the steps in the correct order.`,
          items: shuffle(steps), answer: steps, explain: `${steps.join(', then ')}.` };
      }
      if (r < 0.75) {
        const s = ['input', 'process', 'store', 'output'];
        return { type: 'order', say: 'A computer can input, process, store and output information. Tap the words in that order.', text: 'A computer can ___, ___, ___ and ___ information. Tap them in order.',
          items: shuffle(s), answer: s, explain: 'A computer is an electronic device that can input, process, store and output information.' };
      }
      const s = pick(IO_STEPS);
      return { type: 'order', say: 'What happens first, next and last when we use a computer? Tap them in order.', text: 'Input, process, output: tap them in order.', items: shuffle(s), answer: s,
        explain: 'First input (we put information in), then process (the system unit thinks), then output (the screen shows it).' };
    } },
];
