// "Discovering Plants" — Discovering God's World (Abeka), pages 94–109, sent by her mother.
// Questions use the book's own words. (The Bible verse on page 107 is left out on purpose.)

// A plant like the one on page 109, with one part circled in red and an arrow pointing to it
const PART_AT = {
  flower: { cx: 100, cy: 38, r: 30, ax: 175, ay: 30 },
  leaves: { cx: 62, cy: 112, r: 26, ax: 175, ay: 105 },
  stem: { cx: 100, cy: 152, r: 14, ax: 175, ay: 160 },
  roots: { cx: 100, cy: 205, r: 30, ax: 175, ay: 215 },
};
function plantPic(part) {
  const p = PART_AT[part];
  return `<svg viewBox="0 0 200 250" width="210" role="img" aria-label="a plant">
    <rect x="0" y="170" width="200" height="80" fill="#8a5a33"/>
    <g stroke="#f3e3b5" stroke-width="3" fill="none" stroke-linecap="round">
      <path d="M100 170 L100 215"/><path d="M100 185 L78 210"/><path d="M100 185 L122 212"/><path d="M100 200 L84 232"/><path d="M100 200 L118 235"/><path d="M100 215 L100 240"/></g>
    <path d="M100 170 L100 62" stroke="#3f8f3a" stroke-width="6"/>
    <ellipse cx="68" cy="112" rx="28" ry="12" fill="#3aa14a" transform="rotate(-25 68 112)"/>
    <ellipse cx="132" cy="128" rx="28" ry="12" fill="#3aa14a" transform="rotate(25 132 128)"/>
    <g fill="#ffd23f">${[0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="100" cy="22" rx="10" ry="18" transform="rotate(${a} 100 40)"/>`).join('')}</g>
    <circle cx="100" cy="40" r="10" fill="#7a3fb0"/>
    <circle cx="${p.cx}" cy="${p.cy}" r="${p.r}" fill="none" stroke="#ff3b3b" stroke-width="5"/>
    <line x1="${p.ax}" y1="${p.ay}" x2="${p.cx + p.r}" y2="${p.cy}" stroke="#ff3b3b" stroke-width="5"/>
    <polygon points="${p.cx + p.r},${p.cy} ${p.cx + p.r + 14},${p.cy - 8} ${p.cx + p.r + 12},${p.cy + 9}" fill="#ff3b3b"/>
  </svg>`;
}
const PARTS = ['flower', 'leaves', 'stem', 'roots'];
const label = part => [`Look at the plant. What is the part with the red circle called?`, part, PARTS.filter(x => x !== part).slice(0, 3),
  { flower: 'This is the flower. It is the flower\'s job to make seeds for new plants.', leaves: 'These are the leaves. It is the leaves\' job to make food for the plant.',
    stem: 'This is the stem. The stem moves water up its tubes from the roots to the leaves.', roots: 'These are the roots. They grow underground, drink in water and minerals from the soil, and hold the plant in the ground.' }[part],
  plantPic(part)];

export const BOOK_PLANTS = {
  'w-plantbook': [
    // Label the parts (page 109)
    label('flower'), label('leaves'), label('stem'), label('roots'),
    // Do you remember? (page 108) — the book's own questions
    ['The ___ drinks water from the soil and keeps the plant from falling over.', 'root', ['stem', 'leaves', 'flower'], 'The root drinks water from the soil. It holds the plant in the ground so it does not fall over.', '🌱'],
    ['The ___ moves water from the roots to the leaves.', 'stem', ['root', 'leaf', 'flower'], 'A stem has long tubes inside. It moves water up the tubes from the roots to the leaves.', '🌿'],
    ['The ___ make the plant\'s food.', 'leaves', ['root', 'stem', 'flower'], 'It is the leaves\' job to make food for the plant.', '🍃'],
    ['The ___ makes the seeds.', 'flower', ['root', 'stem', 'leaves'], 'The flower is the part of the plant that makes the seeds.', '🌼'],
    ['A peach seed becomes a...', 'peach tree', ['apple tree', 'rose'], 'A seed grows into the same kind of plant it came from. A peach seed becomes a peach tree.', '🍑'],
    ['An apple seed becomes an...', 'apple tree', ['orange tree', 'rose'], 'A seed grows into the same kind of plant it came from.', '🍎'],
    ['A mango seed becomes a...', 'mango tree', ['peach tree', 'sunflower'], 'A seed grows into the same kind of plant it came from.', '🥭'],
    // Discovering Plants (pages 94–97)
    ['Plants are a very important part of whose plan for our world?', 'God\'s', ['the farmer\'s', 'the king\'s'], 'Plants are a very important part of God\'s plan for our world. We need plants to live.', '🌍'],
    ['Do we need plants to live?', 'yes', ['no'], 'We need plants to live. Without plants, there could be no life at all.', '🌳'],
    ['Without plants, there could be...', 'no life at all', ['more life', 'more cars'], 'We need plants to live. Without plants, there could be no life at all.', '🌱'],
    ['The cow eats grass. She needs this grass to make...', 'milk', ['wool', 'ham'], 'The cow needs grass to make milk. We need milk to grow strong.', '🐄'],
    ['Meg has a new cotton dress. Where does cotton come from?', 'a plant', ['a sheep', 'a pig'], 'Cotton comes from a plant.', '👗'],
    ['Peter has a coat made from wool. Where does wool come from?', 'sheep', ['cotton plants', 'cows'], 'Wool comes from sheep. The sheep must eat plants to make wool.', '🐑'],
    ['What must the sheep eat to make wool?', 'plants', ['rocks', 'sweets'], 'The sheep must eat plants to make wool.', '🐑'],
    ['Ham comes from...', 'pigs', ['cows', 'sheep'], 'Ham comes from pigs. Pigs need to eat plants.', '🐖'],
    ['Pigs need to eat...', 'plants', ['sand', 'paper'], 'Pigs need to eat plants, like corn.', '🌽'],
    ['Where does most of the food God gives us come from?', 'plants', ['shops only', 'the sea only'], 'Most food that God gives us comes from plants. Without them, we would not be very strong.', '🥕'],
    ['Some medicines are made from...', 'plants', ['plastic toys', 'rocks'], 'When we get sick, we need medicine to help us get well. Some medicines are made from plants.', '💊'],
    ['What do animals use plants to make?', 'homes', ['cars', 'phones'], 'Animals use plants to make homes. Birds use twigs and leaves to make nests.', '🪺'],
    ['We use plants to make our...', 'homes', ['phones', 'shoes only'], 'We use plants to make our homes too. Wood comes from trees.', '🏠'],
    ['Who needs who more?', 'we need plants more than they need us', ['plants need us more than we need them'], 'We need plants more than they need us.', '🌳'],
    ['How many kinds of plants are there?', 'hundreds of thousands', ['only ten', 'just one'], 'There are hundreds of thousands of kinds of plants.', '🌿'],
    ['Are all plants big?', 'no, some are huge and some are very tiny', ['yes, all plants are huge'], 'Some plants are huge. Some are so tiny you cannot see them.', '🔎'],
    // Parts of the Plant (page 98)
    ['Most common plants have roots, stems, leaves, and flowers or...', 'cones', ['wings', 'shells'], 'Most of the common plants have roots, stems, leaves, and flowers or cones.', '🌲'],
    ['Which parts move water from one part of the plant to another?', 'roots, stems and leaves', ['seeds only', 'flowers only'], 'Roots, stems and leaves move water from one part of the plant to another.', '💧'],
    ['Seeds need sunlight, water and ___ to grow into new plants.', 'soil', ['sugar', 'toys'], 'Seeds need sunlight, water and soil to grow into new plants.', '🌱'],
    ['What do seeds need to grow into new plants?', 'sunlight, water and soil', ['sweets, juice and toys', 'darkness and sand'], 'Seeds need sunlight, water and soil to grow into new plants.', '☀️'],
    ['Some plants, like pine trees, have cones instead of...', 'flowers', ['roots', 'stems'], 'Some plants, like pine trees, have cones instead of flowers.', '🌲'],
    ['Which tree has cones instead of flowers?', 'pine tree', ['mango tree', 'rose bush'], 'Pine trees have cones instead of flowers.', '🌲'],
    ['Is every part of the plant important?', 'yes', ['no'], 'Each part of the plant is important.', '🌻'],
    // Flowers, Seeds and Fruits (page 100)
    ['It is the flower\'s job to make...', 'seeds for new plants', ['food for the plant', 'water for the plant'], 'It is the flower\'s job to make seeds for new plants.', '🌸'],
    ['We eat many things that come from flowers. What are they called?', 'fruits', ['roots', 'stems'], 'We eat many things that come from flowers. They are called fruits.', '🍎'],
    ['Walnuts, almonds and peanuts are...', 'seeds', ['roots', 'leaves'], 'We also eat some seeds that flowers make: walnuts, almonds, white beans, peanuts and corn.', '🥜'],
    ['Which of these is a seed we eat?', 'peanuts', ['carrot', 'lettuce'], 'Peanuts are seeds. Carrots are roots and lettuce is leaves.', '🥜'],
    ['Which of these is a seed we eat?', 'corn', ['celery', 'spinach'], 'Corn is a seed the plant makes. Celery is a stem and spinach is leaves.', '🌽'],
    ['Which of these is a seed we eat?', 'white beans', ['beets', 'cabbage'], 'White beans are seeds. Beets are roots and cabbage is leaves.', '🫘'],
    ['In the apple life cycle, what grows from the apple seed?', 'a little seedling', ['an apple', 'a flower'], 'Apple seed, then a little seedling, then an apple tree, then flowers (blossoms), then apples with new seeds.', '🌱'],
    ['In the apple life cycle, what comes after the flowers (blossoms)?', 'apples', ['seeds in the soil', 'a seedling'], 'The flowers turn into apples. Inside the apples are seeds for new apple trees.', '🍎'],
    // Roots (pages 102–103)
    ['Roots are not very pretty, but they have a very...', 'big job', ['small job', 'funny job'], 'Roots are not very pretty, but they have a very big job.', '🌱'],
    ['Roots drink in water and ___ from the soil.', 'minerals', ['sunlight', 'seeds'], 'Roots grow underground and drink in water and minerals from the soil.', '💧'],
    ['Where do roots grow?', 'underground', ['in the sky', 'on the flower'], 'Roots grow underground. They hold the plant in the ground.', '🌱'],
    ['What holds the plant in the ground?', 'roots', ['flower', 'leaves'], 'The roots hold the plant in the ground.', '🌱'],
    ['When we eat a turnip, which part of the plant are we eating?', 'root', ['stem', 'leaves'], 'We eat the roots of many vegetables: turnips, radishes, beets and carrots.', ''],
    ['When we eat radishes, which part of the plant are we eating?', 'root', ['flower', 'stem'], 'Radishes are roots. We eat the roots of many vegetables.', ''],
    ['When we eat beets, which part of the plant are we eating?', 'root', ['leaves', 'stem'], 'Beets are roots. We eat the roots of many vegetables.', ''],
    ['Which of these vegetables is a root?', 'carrot', ['lettuce', 'celery'], 'A carrot is a root. Lettuce is leaves and celery is a stem.', '🥕'],
    ['Can you grow a new plant from part of a root?', 'yes', ['no'], 'Yes! God made many ways for plants to grow. You can grow a new plant from the top of a carrot root.', '🥕'],
    ['You put the top of a carrot in a dish of water. What grows from the top?', 'green leaves', ['a flower pot', 'rocks'], 'New green leaves grow from the top of the carrot, and little roots grow from the bottom.', '🥕'],
    // Stems (page 104)
    ['A stem has long ___ inside it.', 'tubes', ['seeds', 'flowers'], 'A stem has long tubes inside it. Stems move water up the tubes from the roots to the leaves.', '🌿'],
    ['Stems move water up the tubes from the roots to the...', 'leaves', ['soil', 'seeds'], 'Stems move water up the tubes from the roots to the leaves.', '🍃'],
    ['When we eat celery, which part of the plant are we eating?', 'stem', ['root', 'flower'], 'We eat some stems of plants, like celery and asparagus.', ''],
    ['When we eat asparagus, which part of the plant are we eating?', 'stem', ['root', 'seed'], 'We eat some stems of plants, like celery and asparagus.', ''],
    ['You put celery in red water. Where does the red water go?', 'up the stem to the leaves', ['down into the glass', 'nowhere'], 'The water moves up the tubes in the stem, all the way to the leaves.', '🥬'],
    // Leaves (page 105)
    ['It is the leaves\' job to...', 'make food for the plant', ['make seeds', 'hold the plant in the ground'], 'It is the leaves\' job to make food for the plant.', '🍃'],
    ['When we eat spinach, which part of the plant are we eating?', 'leaves', ['root', 'stem'], 'We eat some leaves of plants: spinach, cabbage and lettuce.', '🥬'],
    ['When we eat cabbage, which part of the plant are we eating?', 'leaves', ['root', 'seeds'], 'Cabbage is leaves. We eat some leaves of plants.', '🥬'],
    ['When we eat lettuce, which part of the plant are we eating?', 'leaves', ['stem', 'root'], 'Lettuce is leaves. We eat some leaves of plants.', '🥬'],
    ['How can you keep (preserve) a leaf?', 'press it under heavy books', ['put it in water', 'eat it'], 'You can preserve leaves by pressing them between paper towels under heavy books for 3 weeks.', '📚'],
    // Flowers for our enjoyment (pages 106–107)
    ['Can we eat all plants?', 'no', ['yes'], 'We cannot eat all plants. God made some of them just for us to enjoy.', '🌷'],
    ['Why did God make some plants, like flowers?', 'just for us to enjoy', ['for us to eat them all', 'to make us sad'], 'We cannot eat all plants. God made some of them just for us to enjoy.', '💐'],
    ['In the poem, kind hearts are the...', 'gardens', ['roots', 'fruits'], 'Kind hearts are the gardens, kind words are the roots, kind thoughts are the flowers, kind deeds are the fruits.', '🌼'],
    ['In the poem, kind words are the...', 'roots', ['gardens', 'flowers'], 'Kind hearts are the gardens, kind words are the roots, kind thoughts are the flowers, kind deeds are the fruits.', '🌼'],
    ['In the poem, kind thoughts are the...', 'flowers', ['roots', 'fruits'], 'Kind thoughts are the flowers. Kind deeds are the fruits.', '🌼'],
    ['In the poem, kind deeds are the...', 'fruits', ['gardens', 'roots'], 'Kind deeds are the fruits. Take care of your garden and keep out the weeds!', '🌼'],
  ],
};
