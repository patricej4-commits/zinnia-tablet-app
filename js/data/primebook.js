// Prime Mathematics Grade 1 (her own textbook, Term 1, pages 9 to 221): questions in the book's wording,
// with a few "make her think" ones like the exam. They appear only in Number Jungle and the Maths exam section.
import { pick, shuffle } from '../util.js';
import { numberLine, clockSVG, numberBond, tenFrames, vertical } from '../visuals.js';

const NL = (min, max, hops = []) => `<div class="nl-wrap">${numberLine({ min, max, hops })}</div>`;
const CLK = (h, m = 0) => `<div>${clockSVG(h, m, 200)}</div>`;
const DIG = t => `<div style="display:inline-block;background:#2b2250;color:#7CFC00;font:800 64px monospace;padding:10px 26px;border-radius:16px;letter-spacing:4px">${t}</div>`;
const ROW = (e, n, e2, n2) => `<div style="font-size:42px;line-height:1.3;max-width:560px;margin:auto">${e.repeat(n)}${e2 ? ` <b style="color:#5b3fd1">+</b> ${e2.repeat(n2)}` : ''}</div>`;
const TXT = s => `<div style="font:800 46px 'Baloo 2',sans-serif;color:#2b2250">${s}</div>`;
const BOND = (w, a, b) => numberBond(w, a, b);
const BAR = (w, a, b) => {
  const c = (v, bg) => `<div style="background:${v === '?' ? '#fff3b0' : bg};border:4px solid #2b2250;padding:6px 0">${v}</div>`;
  return `<div style="display:inline-grid;grid-template-columns:1fr 1fr;width:300px;font:800 40px 'Baloo 2',sans-serif;color:#2b2250;text-align:center"><div style="grid-column:1/3;background:${w === '?' ? '#fff3b0' : '#fff'};border:4px solid #2b2250;padding:6px 0">${w}</div>${c(a, '#ffe0ef')}${c(b, '#dff1ff')}</div>`;
};
const TENS = (t, o) => `<div style="display:flex;gap:14px;align-items:flex-end;justify-content:center">${t ? '<div style="width:40px;height:220px;background:#ff8c42;border:3px solid #2b2250;border-radius:4px;background-image:repeating-linear-gradient(#0000 0 19px,#2b2250 19px 22px)"></div>' : ''}<div style="display:flex;flex-wrap:wrap;width:110px;gap:6px">${'<div style="width:30px;height:30px;background:#3fa9f5;border:3px solid #2b2250;border-radius:4px"></div>'.repeat(o)}</div></div>`;

// [question, right answer (or a list of right answers), wrong answers, explanation, picture (emoji or HTML)]
const NUM = [
  // Numbers to 19, number names, tens and ones (pp 31, 43, 46, 50, 51)
  ['Which is the number name for 15?', 'fifteen', ['fiveteen', 'fifty'], '15 is fifteen.', TXT('15')],
  ['Which is the number name for 18?', 'eighteen', ['eighth', 'eighty'], '18 is eighteen. Eighth is a position, like 8th place!', TXT('18')],
  ['Which is the number name for 13?', 'thirteen', ['thirty', 'threeteen'], '13 is thirteen.', TXT('13')],
  ['Which is the number name for 12?', 'twelve', ['twenty', 'twoteen'], '12 is twelve.', TXT('12')],
  ['Which is the number name for 19?', 'nineteen', ['ninety', 'ninth'], '19 is nineteen.', TXT('19')],
  ['Which is the number name for 11?', 'eleven', ['oneteen', 'seven'], '11 is eleven.', TXT('11')],
  ['Which is the number name for 14?', 'fourteen', ['forty', 'fourth'], '14 is fourteen.', TXT('14')],
  ['Which is the number name for 17?', 'seventeen', ['seventy', 'seventh'], '17 is seventeen.', TXT('17')],
  ['Which numeral is sixteen?', '16', ['60', '6'], 'Sixteen is 16: 1 ten and 6 ones.', '🔢'],
  ['Which numeral is twelve?', '12', ['20', '21'], 'Twelve is 12: 1 ten and 2 ones.', '🔢'],
  ['How many tens? How many ones? What number is it?', '12', ['3', '21'], '1 ten and 2 ones make 12.', TENS(1, 2)],
  ['How many tens? How many ones? What number is it?', '14', ['5', '41'], '1 ten and 4 ones make 14.', TENS(1, 4)],
  ['How many tens? How many ones? What number is it?', '15', ['6', '51'], '1 ten and 5 ones make 15.', TENS(1, 5)],
  ['How many tens? How many ones? What number is it?', '17', ['8', '71'], '1 ten and 7 ones make 17.', TENS(1, 7)],
  ['The number 13 has 1 ten and ___ ones.', '3', ['1', '13'], '13 = 1 ten and 3 ones.', TXT('13')],
  ['The number 18 has ___ ten and 8 ones.', '1', ['8', '18'], '18 = 1 ten and 8 ones.', TXT('18')],
  ['Which set does NOT show 9?', ['8 dots', '10 dots'], ['9 dots'], 'Count carefully! Only 9 dots show 9.', '🔴'],
  ['How many dots?', '9', ['8', '10'], 'Count them: there are 9 dots.', ROW('🟠', 9)],
  ['How many dots?', '11', ['10', '12'], 'Count them: there are 11.', ROW('🔵', 11)],
  ['Choose a number greater than 12 and less than 20.', '14', ['12', '20'], '14 is more than 12 and less than 20. 12 and 20 are not in between.', '🤔'],
  // Ordinals and position (pp 47, 48, 49, 51)
  ['In sports, the athlete that comes first gets a ___ medal.', 'gold', ['silver', 'bronze'], 'First gets gold, second gets silver, third gets bronze.', '🥇'],
  ['The person in second place gets a ___ medal.', 'silver', ['gold', 'bronze'], 'Second place gets silver.', '🥈'],
  ['The person who comes third gets a ___ medal.', 'bronze', ['gold', 'silver'], 'Third place gets bronze.', '🥉'],
  ['First, second and third are called ordinal numbers. Ordinals tell us the ___ of a person or object.', 'position', ['colour', 'size'], 'Ordinals tell us the position.', '🏁'],
  ['How do we write "fourth" as an ordinal?', '4th', ['4st', '4nd'], 'Fourth is 4th.', '4️⃣'],
  ['How do we write "second" as an ordinal?', '2nd', ['2th', '2st'], 'Second is 2nd.', '2️⃣'],
  ['How do we write "third" as an ordinal?', '3rd', ['3th', '3nd'], 'Third is 3rd.', '3️⃣'],
  ['Which word is 9th?', 'ninth', ['nineth', 'nine'], '9th is spelt ninth (no e!).', '9️⃣'],
  ['Which word is 10th?', 'tenth', ['ten', 'tens'], '10th is tenth.', '🔟'],
  ['A is the first letter of the alphabet. B comes second. Which letter is fifth?', 'E', ['F', 'D'], 'A 1st, B 2nd, C 3rd, D 4th, E 5th.', '🔤'],
  ['Which letter of the alphabet is eighth?', 'H', ['G', 'I'], 'A B C D E F G H: H is 8th.', '🔤'],
  ['Which position is the letter C?', 'third', ['second', 'fourth'], 'A first, B second, C third.', '🔤'],
  ['Sarah\'s row: circle, star, triangle, moon, cloud, square, sun, leaf, drop, heart. Which shape is third?', 'triangle', ['star', 'moon'], 'Circle 1st, star 2nd, triangle 3rd.', '<div style="font-size:40px">⚫⭐🔺🌙☁️🟥☀️🍃💧💜</div>'],
  ['Sarah\'s row: circle, star, triangle, moon, cloud, square, sun, leaf, drop, heart. Which shape is tenth?', 'heart', ['drop', 'circle'], 'The heart is last. It is 10th.', '<div style="font-size:40px">⚫⭐🔺🌙☁️🟥☀️🍃💧💜</div>'],
  ['Sarah\'s row: circle, star, triangle, moon, cloud, square, sun, leaf, drop, heart. Which position is the moon?', 'fourth', ['third', 'fifth'], 'Circle, star, triangle, moon: the moon is 4th.', '<div style="font-size:40px">⚫⭐🔺🌙☁️🟥☀️🍃💧💜</div>'],
  ['Sarah\'s row: circle, star, triangle, moon, cloud, square, sun, leaf, drop, heart. Which position is the cloud?', 'fifth', ['fourth', 'sixth'], 'The cloud is 5th.', '<div style="font-size:40px">⚫⭐🔺🌙☁️🟥☀️🍃💧💜</div>'],
  ['Sarah\'s row: circle, star, triangle, moon, cloud, square, sun, leaf, drop, heart. Which position is the leaf?', 'eighth', ['seventh', 'ninth'], 'Count: circle 1, star 2, triangle 3, moon 4, cloud 5, square 6, sun 7, leaf 8. The leaf is 8th.', '<div style="font-size:40px">⚫⭐🔺🌙☁️🟥☀️🍃💧💜</div>'],
  ['In a boat race, the boats finish in this order: pink, blue, orange, yellow, purple, green. Which boat is in third place?', 'orange', ['blue', 'yellow'], 'Pink 1st, blue 2nd, orange 3rd.', '⛵'],
  ['Boats finish: pink, blue, orange, yellow, purple, green. Which boat is just in front of the fifth boat?', 'yellow', ['green', 'orange'], 'The fifth boat is purple. Just in front of it is yellow (4th).', '⛵'],
  ['Boats finish: pink, blue, orange, yellow, purple, green. Which boat is just behind the first boat?', 'blue', ['orange', 'green'], 'Pink is first. Just behind it is blue (2nd).', '⛵'],
  ['Ten cars are in a race. Which car comes just after the 6th car?', '7th', ['5th', '8th'], 'After 6th comes 7th.', '🏎️'],
  ['Ten cars are in a race. Which car comes just before the 10th car?', '9th', ['11th', '8th'], 'Before 10th comes 9th.', '🏎️'],
  // Comparing numbers (pp 112 to 120)
  ['Circle the greatest number: 10, 15, 12', '15', ['10', '12'], '15 is the greatest.', TXT('10 &nbsp; 15 &nbsp; 12')],
  ['Circle the greatest number: 13, 11, 14', '14', ['13', '11'], '14 is the greatest.', TXT('13 &nbsp; 11 &nbsp; 14')],
  ['Circle the greatest number: 16, 17, 19', '19', ['17', '16'], '19 is the greatest.', TXT('16 &nbsp; 17 &nbsp; 19')],
  ['Circle the greatest number: 13, 10, 15, 9, 11', '15', ['13', '11'], '15 is the greatest.', TXT('13 10 15 9 11')],
  ['Circle the least number: 14, 10, 12', '10', ['14', '12'], '10 is the least.', TXT('14 &nbsp; 10 &nbsp; 12')],
  ['Circle the least number: 13, 9, 18', '9', ['13', '18'], '9 is the least. It has no tens!', TXT('13 &nbsp; 9 &nbsp; 18')],
  ['Circle the least number: 9, 19, 12', '9', ['19', '12'], '9 is the least.', TXT('9 &nbsp; 19 &nbsp; 12')],
  ['Circle the least number: 17, 8, 9, 4, 15', '4', ['8', '9'], '4 is the least.', TXT('17 8 9 4 15')],
  ['Circle the least number: 14, 12, 6, 18', '6', ['12', '14'], '6 is the least.', TXT('14 12 6 18')],
  ['The greatest number is also called the...', 'highest number', ['lowest number', 'middle number'], 'The greatest number is also called the highest number.', '🏔️'],
  ['When we are counting, the greatest number comes...', 'last', ['first', 'in the middle'], 'The greatest number comes last when we count.', '🔢'],
  ['When we count numbers in order, we count from least to...', 'greatest', ['least', 'zero'], 'In order means from least to greatest.', '🔢'],
  ['Look at 8, 9, 10, 11. Which numbers are more than 8?', '9, 10 and 11', ['8 and 9', 'only 8'], '9, 10 and 11 are all more than 8.', TXT('8 9 10 11')],
  ['Look at 8, 9, 10, 11. Which numbers are less than 11?', '8, 9 and 10', ['10 and 11', 'only 11'], '8, 9 and 10 are less than 11.', TXT('8 9 10 11')],
  ['9 comes ___ 8.', 'after', ['before'], 'When we count, 9 comes after 8.', TXT('8 9 10')],
  ['8 comes ___ 9.', 'before', ['after'], '8 comes before 9.', TXT('8 9 10')],
  ['Greater numbers come ___ lesser numbers.', 'after', ['before'], 'Greater numbers come after lesser numbers.', '🔢'],
  ['Lesser numbers come ___ greater numbers.', 'before', ['after'], 'Lesser numbers come before greater numbers.', '🔢'],
  ['The number after 11 is...', '12', ['10', '13'], 'After 11 comes 12.', '🔢'],
  ['The number before 18 is...', '17', ['19', '16'], 'Before 18 comes 17.', '🔢'],
  ['Eleven is one more than...', '10', ['12', '11'], '10 and one more makes 11.', '🔢'],
  ['Which number is one less than 13?', '12', ['14', '11'], 'One less than 13 is 12.', '🔢'],
  ['Write the numbers between 14 and 17.', '15 and 16', ['14 and 15', '16 and 17'], 'Between 14 and 17 are 15 and 16.', '🔢'],
  ['Which three numbers come before 4, in order?', '1, 2, 3', ['5, 6, 7', '3, 2, 1'], '1, 2, 3 come before 4.', '🔢'],
  ['Which number is missing? 15, 16, ___, 18', '17', ['19', '14'], '15, 16, 17, 18.', '🔢'],
  ['Compare: 13 ___ 3', '>', ['<', '='], '13 is greater than 3, so 13 > 3.', TXT('13 ? 3')],
  ['Compare: 17 ___ 19', '<', ['>', '='], '17 is less than 19, so 17 < 19.', TXT('17 ? 19')],
  ['Compare: 6 ___ 15', '<', ['>', '='], '6 is less than 15.', TXT('6 ? 15')],
  ['Compare: 18 ___ 9', '>', ['<', '='], '18 is greater than 9.', TXT('18 ? 9')],
  ['Compare: 4 + 3 ___ 8', '<', ['>', '='], '4 + 3 = 7, and 7 is less than 8.', TXT('4 + 3 ? 8')],
  ['Compare: 5 + 6 ___ 11', '=', ['<', '>'], '5 + 6 = 11, so they are equal.', TXT('5 + 6 ? 11')],
  ['Compare: 15 ___ 7 + 8', '=', ['<', '>'], '7 + 8 = 15, so they are equal.', TXT('15 ? 7 + 8')],
  ['Compare: 9 − 1 ___ 10', '<', ['>', '='], '9 − 1 = 8, and 8 is less than 10.', TXT('9 − 1 ? 10')],
  ['Compare: 14 − 5 ___ 9', '=', ['<', '>'], '14 − 5 = 9, so they are equal.', TXT('14 − 5 ? 9')],
  ['Compare: 18 − 8 ___ 9', '>', ['<', '='], '18 − 8 = 10, and 10 is greater than 9.', TXT('18 − 8 ? 9')],
  ['What does this sign mean: ≠', 'is not equal to', ['is equal to', 'plus'], '≠ means is not equal to.', TXT('≠')],
  ['Equal or unequal? 10 ___ 5 + 5', '=', ['≠'], '5 + 5 = 10, so they are equal.', TXT('10 ? 5 + 5')],
  ['Equal or unequal? 14 ___ 5 + 10', '≠', ['='], '5 + 10 = 15, not 14. So they are not equal.', TXT('14 ? 5 + 10')],
  ['Equal or unequal? 2 + 12 ___ 10', '≠', ['='], '2 + 12 = 14, not 10.', TXT('2 + 12 ? 10')],
  ['Equal or unequal? 17 − 2 ___ 15', '=', ['≠'], '17 − 2 = 15. Equal!', TXT('17 − 2 ? 15')],
  ['Equal or unequal? 12 − 1 ___ 11', '=', ['≠'], '12 − 1 = 11. Equal!', TXT('12 − 1 ? 11')],
  // Ordering numbers
  ['To order numbers means to put them in order of...', 'size', ['colour', 'shape'], 'We order numbers by size: least to greatest, or greatest to least.', '📏'],
  ['Write 8, 2, 5 in order from least to greatest.', '2, 5, 8', ['8, 5, 2', '5, 2, 8'], 'Least first: 2, 5, 8.', TXT('8 2 5')],
  ['Write 10, 19, 1 in order from least to greatest.', '1, 10, 19', ['19, 10, 1', '10, 1, 19'], 'Least first: 1, 10, 19.', TXT('10 19 1')],
  ['Write 7, 13, 11, 3, 9 from least to greatest.', '3, 7, 9, 11, 13', ['13, 11, 9, 7, 3', '3, 7, 11, 9, 13'], '3, 7, 9, 11, 13.', TXT('7 13 11 3 9')],
  ['Write 18, 20, 4, 13, 12 from least to greatest.', '4, 12, 13, 18, 20', ['4, 13, 12, 18, 20', '20, 18, 13, 12, 4'], '4, 12, 13, 18, 20.', TXT('18 20 4 13 12')],
  ['Write 18, 11, 15, 13, 14, 10 from least to greatest.', '10, 11, 13, 14, 15, 18', ['10, 11, 15, 13, 14, 18', '18, 15, 14, 13, 11, 10'], '10, 11, 13, 14, 15, 18.', TXT('18 11 15 13 14 10')],
  ['Write 4, 3, 9, 8, 2 from least to greatest.', '2, 3, 4, 8, 9', ['9, 8, 4, 3, 2', '2, 3, 4, 9, 8'], '2, 3, 4, 8, 9.', TXT('4 3 9 8 2')],
  ['Write 14, 19, 11, 16, 7 from least to greatest.', '7, 11, 14, 16, 19', ['19, 16, 14, 11, 7', '7, 11, 16, 14, 19'], '7, 11, 14, 16, 19.', TXT('14 19 11 16 7')],
  ['Write 12, 8, 4, 15, 9 from greatest to least.', '15, 12, 9, 8, 4', ['4, 8, 9, 12, 15', '15, 12, 8, 9, 4'], 'Greatest first: 15, 12, 9, 8, 4.', TXT('12 8 4 15 9')],
  // Problem solving
  ['At the water park, area A is for 2 to 5 years. What is the youngest age children should be to enter the water park?', '2', ['5', '10'], 'Area A starts at 2 years. That is the youngest.', '🏊'],
  ['Area A is for 2 to 5 years. What is the oldest age allowed in area A?', '5', ['2', '10'], 'Area A is 2 to 5 years, so 5 is the oldest.', '🏊'],
  ['Area C is only for children age 10 to 16. What is the youngest age in area C?', '10', ['16', '2'], '10 to 16: the youngest is 10.', '🏊'],
  ['Area C is only for children age 10 to 16. What is the oldest age in area C?', '16', ['10', '5'], '10 to 16: the oldest is 16.', '🏊'],
  ['Area A is 2 to 5 years. Area B is 5 years and over. Area C is 10 to 16. Zinnia is 6. Which area is she allowed in?', 'area B', ['area A', 'area C'], '6 is too old for A (2 to 5) and too young for C (10 to 16). B is 5 and over, so 6 fits!', '🏊'],
  ['Emma is 12 years old. Her friend Ellie is 5 years younger than her. How old is Ellie?', '7', ['17', '5'], 'Younger means take away: 12 − 5 = 7.', '👧'],
  ['Emma is 12. Cassie is 4 years older than Emma. How old is Cassie?', '16', ['8', '4'], 'Older means add: 12 + 4 = 16.', '👧'],
  ['Ellie is 7, Emma is 12 and Cassie is 16. Who is the youngest?', 'Ellie', ['Emma', 'Cassie'], 'Ellie is 7, the youngest.', '👧'],
  ['Write the names from youngest to oldest: Emma 12, Ellie 7, Cassie 16.', 'Ellie, Emma, Cassie', ['Cassie, Emma, Ellie', 'Emma, Ellie, Cassie'], '7, 12, 16: Ellie, Emma, Cassie.', '👧'],
  ['Sarah caught 17 fish. She has more than five fish in each of her two buckets. What is the greatest number of fish she can have in one bucket?', '11', ['12', '16'], 'The other bucket needs at least 6 (more than five). 17 − 6 = 11.', '🪣'],
  // One more (pp 76, 77)
  ['7 birds. Draw one more. Now there are...', '8', ['7', '6'], 'One more than 7 is 8.', ROW('🐦', 7)],
  ['9 birds. Draw one more. Now there are...', '10', ['9', '11'], 'One more than 9 is 10.', ROW('🐤', 9)],
  ['Draw one more banana. How many are there now?', '6', ['5', '4'], '5 bananas and one more makes 6.', ROW('🍌', 5)],
  ['Draw one more orange. How many are there now?', '7', ['6', '8'], '6 oranges and one more makes 7.', ROW('🍊', 6)],
  ['Draw one more pencil. How many are there now?', '8', ['7', '9'], '7 pencils and one more makes 8.', ROW('✏️', 7)],
];

const ADD = [
  // Joining and separating sets (pp 52 to 58)
  ['When you join sets together and find the total altogether, you are doing...', 'addition', ['subtraction', 'counting back'], 'Joining sets is addition.', '➕'],
  ['Joining sets is called...', 'adding', ['taking away', 'sharing'], 'Joining sets is called adding.', '➕'],
  ['+ is the ___ sign. It tells you to add.', 'plus', ['minus', 'equal'], '+ is the plus sign.', TXT('+')],
  ['= means...', 'equal to', ['take away', 'plus'], '= means equal to.', TXT('=')],
  ['The − sign means...', 'take away', ['plus', 'equal to'], '− means take away (subtract).', TXT('−')],
  ['You can add sets to make a total. The total is also called the...', 'sum', ['set', 'part'], 'The total is also called the sum.', '🧮'],
  ['When you subtract, you take away ___ of a set.', 'part', ['all', 'none'], 'When you subtract, you take away part of a set.', '➖'],
  ['How do we say 2 + 1 = 3?', '2 plus 1 equals 3', ['2 take away 1 equals 3', '2 and 1 is 21'], 'Say: 2 plus 1 equals 3.', TXT('2 + 1 = 3')],
  ['How do we say 5 − 2 = 3?', '5 minus 2 is equal to 3', ['5 plus 2 is 3', '5 and 2 is 52'], 'Say: 5 minus 2 is equal to 3.', TXT('5 − 2 = 3')],
  ['2 sweetsops and 3 pineapples. How many fruits altogether?', '5', ['6', '4'], '2 + 3 = 5 fruits.', ROW('🍈', 2, '🍍', 3)],
  ['4 bananas and 2 mangoes. How many fruits altogether?', '6', ['5', '7'], '4 + 2 = 6 fruits.', ROW('🍌', 4, '🥭', 2)],
  ['Write the number sentence for this domino.', '1 + 4 = 5', ['1 + 4 = 6', '4 − 1 = 5'], '1 dot and 4 dots: 1 + 4 = 5.', ROW('⚪', 1, '⚪', 4)],
  ['Write the number sentence for this domino.', '2 + 5 = 7', ['2 + 5 = 8', '5 − 2 = 7'], '2 dots and 5 dots: 2 + 5 = 7.', ROW('⚪', 2, '⚪', 5)],
  ['Write the number sentence for this domino.', '3 + 3 = 6', ['3 + 3 = 33', '3 − 3 = 6'], '3 dots and 3 dots: 3 + 3 = 6.', ROW('🟠', 3, '🟠', 3)],
  ['How many shapes altogether?', '7', ['6', '8'], '3 + 4 = 7.', ROW('🟥', 3, '🔵', 4)],
  ['How many shapes altogether?', '5', ['4', '6'], '4 + 1 = 5.', ROW('🔴', 4, '🔵', 1)],
  ['Seven mangoes fell off a tree. Five more mangoes fell off the tree. How many mangoes fell off the tree?', '7 + 5 = 12', ['7 − 4 = 3', '6 − 4 = 2'], 'Five MORE fell, so we add: 7 + 5 = 12.', '🥭'],
  ['There are six birds in a tree. Two birds fly away. How many are left in the tree?', '4', ['8', '2'], 'Fly away means take away: 6 − 2 = 4.', '🐦'],
  ['Eight children are at the beach. Five are playing in the sea. The rest are building sandcastles. How many children stay on the sand?', '3', ['13', '5'], '8 − 5 = 3 children on the sand.', '🏖️'],
  ['The children build five sandcastles. The sea washes two sandcastles away. How many are left?', '3', ['7', '2'], '5 − 2 = 3 sandcastles left.', '🏰'],
  ['There are four white horses and five brown horses. How many horses in total? Do you add or subtract?', 'add', ['subtract'], '"In total" means add: 4 + 5 = 9.', '🐎'],
  ['There are eight ducks. Five are swimming. How many ducks are NOT swimming? Do you add or subtract?', 'subtract', ['add'], 'We take away the swimming ducks: 8 − 5 = 3.', '🦆'],
  ['Take away the shapes that are crossed out: 6 − 2 = ?', '4', ['8', '3'], '6 − 2 = 4.', ROW('🔵', 4, '❌', 2).replace('+', '')],
  ['3 + ___ = 8', '5', ['11', '4'], '3 + 5 = 8.', ROW('🔴', 3, '🔺', 5)],
  ['8 − 3 = ?', '5', ['11', '6'], '8 − 3 = 5.', '🔺'],
  ['5 + 2 = ?', '7', ['3', '8'], '5 + 2 = 7.', '➕'],
  ['7 + 3 = ?', '10', ['4', '9'], '7 + 3 = 10.', '➕'],
  ['5 + 4 = ?', '9', ['1', '8'], '5 + 4 = 9.', '➕'],
  ['7 − 3 = ?', '4', ['10', '5'], '7 − 3 = 4.', '➖'],
  ['5 − 4 = ?', '1', ['9', '2'], '5 − 4 = 1.', '➖'],
  ['3 − 3 = ?', '0', ['6', '3'], 'Take away all 3, and 0 are left.', '➖'],
  // Adding (pp 78 to 81)
  ['We use the = sign to say how much the whole group is...', 'equal to', ['less than', 'take away'], '= tells us what the whole group is equal to.', TXT('=')],
  ['2 fish and 1 fish. How many fish altogether?', '3', ['2', '21'], '2 + 1 = 3 fish. We say 2 plus 1 is equal to 3.', ROW('🐟', 2, '🐠', 1)],
  ['How many shells altogether?', '5', ['4', '6'], '3 + 2 = 5 shells.', ROW('🐚', 3, '🐚', 2)],
  ['Each sum shows the joining of two sets. 4 triangles and how many more make 7?', '3', ['11', '4'], '4 + 3 = 7.', ROW('🔺', 4)],
  ['4 squares and how many more make 8?', '4', ['12', '3'], '4 + 4 = 8.', ROW('🟪', 4)],
  ['5 circles and how many more make 9?', '4', ['14', '5'], '5 + 4 = 9.', ROW('🔴', 5)],
  // Facts to ten (pp 82, 92, 93)
  ['This frame has ten blocks. How many more counters must you draw to fill all ten blocks?', '7', ['3', '10'], '3 + 7 = 10.', tenFrames(3)],
  ['How many more counters to fill all 10 blocks?', '5', ['4', '10'], '5 + 5 = 10.', tenFrames(5)],
  ['How many more counters to fill all 10 blocks?', '2', ['8', '3'], '8 + 2 = 10.', tenFrames(8)],
  ['How many more counters to fill all 10 blocks?', '6', ['4', '5'], '4 + 6 = 10.', tenFrames(4)],
  ['How many more counters to fill all 10 blocks?', '4', ['6', '3'], '6 + 4 = 10.', tenFrames(6)],
  ['Mike has 10 coins altogether. He has 6 coins in one hand. How many are in his other hand?', '4', ['16', '6'], '6 + 4 = 10.', '🪙'],
  ['Mike has 10 coins altogether. He has 1 coin in one hand. How many are in his other hand?', '9', ['11', '10'], '1 + 9 = 10.', '🪙'],
  ['10 − 6 = ?', '4', ['16', '5'], '6 + 4 = 10, so 10 − 6 = 4.', '🔟'],
  ['10 − 3 = ?', '7', ['13', '6'], '3 + 7 = 10, so 10 − 3 = 7.', '🔟'],
  ['10 − 2 = ?', '8', ['12', '7'], '10 − 2 = 8.', '🔟'],
  ['10 − 5 = ?', '5', ['15', '4'], '5 + 5 = 10, so 10 − 5 = 5.', '🔟'],
  ['10 − 9 = ?', '1', ['19', '2'], '9 + 1 = 10, so 10 − 9 = 1.', '🔟'],
  ['Which pair makes 10?', '7 and 3', ['6 and 3', '5 and 4'], '7 + 3 = 10.', '🔟'],
  ['Which pair makes 10?', '8 and 2', ['8 and 1', '7 and 2'], '8 + 2 = 10.', '🔟'],
  ['Which pair does NOT make 10?', '6 and 3', ['4 and 6', '9 and 1'], '6 + 3 = 9, not 10.', '🔟'],
  ['If 6 + 4 = 10, then 10 − 4 = ...', '6', ['14', '4'], 'Same three numbers: 6 + 4 = 10 and 10 − 4 = 6.', '🔁'],
  ['If 2 + 8 = 10, then 10 − 8 = ...', '2', ['18', '8'], '10 − 8 = 2.', '🔁'],
  // Counting on and number lines (pp 83, 85, 91, 221)
  ['When you count on, you start with one number and then count on to the number you want to...', 'add', ['take away', 'forget'], 'Counting on is a way to add.', '👉'],
  ['Dana counted 2 + 3 on her fingers. She started with two fingers. Then she counted on...', 'three more fingers', ['two more fingers', 'five more fingers'], 'Start with 2, count on 3 more: 3, 4, 5.', '🖐️'],
  ['Evan counted to two. Then he counted on three more. He finished on...', '5', ['3', '6'], '2, then 3, 4, 5. He finished on five.', NL(0, 10, [[2, 3], [3, 4], [4, 5]])],
  ['Count on: 4 + 2 = ?', '6', ['5', '7'], 'Start at 4, count on 2: 5, 6.', NL(0, 10, [[4, 5], [5, 6]])],
  ['Count on: 6 + 4 = ?', '10', ['9', '2'], 'Start at 6, count on 4: 7, 8, 9, 10.', NL(0, 10, [[6, 7], [7, 8], [8, 9], [9, 10]])],
  ['Use the number line: 5 + 2 = ?', '7', ['3', '8'], 'Start at 5 and hop on 2: 6, 7.', NL(0, 10, [[5, 6], [6, 7]])],
  ['Use the number line: 3 + 3 = ?', '6', ['5', '9'], 'Start at 3 and hop on 3: 4, 5, 6.', NL(0, 10, [[3, 4], [4, 5], [5, 6]])],
  ['3 + 5 + 1 = ?', '9', ['8', '10'], '3 + 5 = 8, and 1 more is 9.', '➕'],
  ['6 + 2 + 1 = ?', '9', ['8', '10'], '6 + 2 = 8, and 1 more is 9.', '➕'],
  ['1 + 1 + 4 = ?', '6', ['5', '7'], '1 + 1 = 2, and 2 + 4 = 6.', '➕'],
  ['2 + 3 + 4 = ?', '9', ['8', '7'], '2 + 3 = 5, and 5 + 4 = 9.', '➕'],
  ['3 + 3 + 3 = ?', '9', ['6', '12'], '3 + 3 = 6, and 6 + 3 = 9.', '➕'],
  ['A number line sets out numbers in...', 'order', ['colours', 'shapes'], 'A number line sets out numbers in order.', NL(0, 10)],
  ['8 and 1 more makes...', '9', ['7', '81'], '8 and 1 more makes 9.', '➕'],
  ['10 and 5 more makes...', '15', ['5', '105'], '10 and 5 more makes 15.', '➕'],
  ['9 + 2 makes...', '11', ['7', '12'], '9 + 2 = 11.', '➕'],
  ['11 plus 7 makes...', '18', ['4', '17'], '11 + 7 = 18.', '➕'],
  ['12 plus 6 makes...', '18', ['6', '16'], '12 + 6 = 18.', '➕'],
  ['June sets out nine counters along the number line, starting at 0. She says there are 10. What is her mistake?', 'She started counting at 0, not at 1', ['She counted too fast', 'She used the wrong colour'], 'The first counter is number 1, not 0. Start counting at 1!', NL(0, 10)],
  ['7 − ___ = 4', '3', ['11', '4'], '7 − 3 = 4.', '➖'],
  ['___ − 9 = 5', '14', ['4', '13'], '9 + 5 = 14, so 14 − 9 = 5.', '➖'],
  ['How many must you count on from 10 to get to 15?', '5', ['25', '4'], '11, 12, 13, 14, 15: that is 5 hops.', NL(10, 20)],
  ['How many must you take away from 13 to get to 8?', '5', ['21', '4'], '13 − 5 = 8.', NL(5, 15)],
  ['To add on a number line, we count...', 'on', ['back', 'down'], 'To add, count on. To take away, count back.', NL(0, 10, [[4, 5]])],
  ['To take away on a number line, we count...', 'back', ['on', 'up'], 'To take away, count back.', NL(0, 10, [[8, 7]])],
  ['4 + 5 = ? Start at 4. Count on 5.', '9', ['8', '1'], 'Start at 4, count on 5: 5, 6, 7, 8, 9.', NL(0, 14, [[4, 5], [5, 6], [6, 7], [7, 8], [8, 9]])],
  ['8 − 2 = ? Start at 8. Count back 2.', '6', ['10', '5'], 'Start at 8, count back 2: 7, 6.', NL(0, 14, [[8, 7], [7, 6]])],
  ['10 + 7 = ?', '17', ['3', '18'], '10 + 7 = 17.', NL(0, 20)],
  ['20 + 7 = ?', '27', ['13', '17'], '20 + 7 = 27.', '➕'],
  ['20 − 5 = ?', '15', ['25', '5'], '20 − 5 = 15.', '➖'],
  ['44 − ___ = 40', '4', ['44', '40'], '44 − 4 = 40.', '➖'],
  ['35 − ___ = 30', '5', ['3', '30'], '35 − 5 = 30.', '➖'],
  ['I start with a number and take away 7. I am left with 14. What did I start with?', '21', ['7', '14'], 'Go backwards: 14 + 7 = 21. Check: 21 − 7 = 14.', NL(10, 25)],
  // Number bonds and bar models (pp 89, 98)
  ['We use number bonds and bar models to show the ___ that make up a whole number.', 'parts', ['colours', 'shapes'], 'They show the parts that make up a whole.', BOND(7, 3, 4)],
  ['Complete the number bond.', '1', ['13', '2'], '6 + 1 = 7.', BOND(7, 6, null)],
  ['Complete the number bond.', '2', ['12', '3'], '5 + 2 = 7.', BOND(7, 5, null)],
  ['Complete the number bond.', '4', ['12', '3'], '4 + 4 = 8.', BOND(8, 4, null)],
  ['Complete the number bond.', '8', ['2', '7'], '3 + 5 = 8. The whole is 8.', BOND(null, 3, 5)],
  ['Complete the number bond.', '6', ['10', '5'], '2 + 6 = 8.', BOND(8, 2, null)],
  ['Complete the number bond for 10.', '9', ['11', '8'], '1 + 9 = 10.', BOND(10, 1, null)],
  ['Complete the bar model.', '3', ['11', '4'], '4 + 3 = 7.', BAR(7, 4, '?')],
  ['Complete the bar model.', '8', ['2', '7'], '3 + 5 = 8. The whole is 8.', BAR('?', 3, 5)],
  ['Which subtraction sentence goes with this bar model?', '12 − 4 = 8', ['12 + 4 = 8', '8 − 4 = 12'], 'The whole is 12. Take away a part (4) and the other part (8) is left.', BAR(12, 8, 4)],
  ['Which subtraction sentence goes with this bar model?', '9 − 5 = 4', ['9 + 5 = 4', '5 − 9 = 4'], 'Whole 9, take away 5, leaves 4.', BAR(9, 4, 5)],
  ['Count the dots. Which number comes just before it?', '11', ['13', '10'], 'There are 12 dots. 11 comes before 12.', ROW('🟠', 12)],
];

const TIME = [
  ['We use a ___ to tell the time.', 'clock', ['ruler', 'calendar'], 'We use a clock to tell the time.', '🕰️'],
  ['A clock has two hands. The long hand is called the...', 'minute hand', ['hour hand', 'big hand only'], 'The long hand is the minute hand.', CLK(10)],
  ['A clock has two hands. The short hand is called the...', 'hour hand', ['minute hand', 'second hand'], 'The short hand is the hour hand.', CLK(10)],
  ['When the long hand points to the 12, the time is on the hour. We say...', "o'clock", ['half past', 'midday'], "Long hand on 12 means o'clock.", CLK(3)],
  ['This clock shows 10 o\'clock. The short hand is pointing to...', '10', ['12', '2'], 'The short hand points to the hour: 10.', CLK(10)],
  ['This clock shows 10 o\'clock. The long hand is pointing to...', '12', ['10', '6'], "The long hand points to 12 for o'clock.", CLK(10)],
  ['What time is shown on this clock?', "4 o'clock", ["12 o'clock", "5 o'clock"], "Short hand on 4, long hand on 12: 4 o'clock.", CLK(4)],
  ['What time is shown on this clock?', "3 o'clock", ["12 o'clock", "9 o'clock"], "Short hand on 3: 3 o'clock.", CLK(3)],
  ['What time is shown on this clock?', "6 o'clock", ["12 o'clock", "7 o'clock"], "Short hand on 6: 6 o'clock.", CLK(6)],
  ['What time is shown on this clock?', "9 o'clock", ["3 o'clock", "12 o'clock"], "Short hand on 9: 9 o'clock.", CLK(9)],
  ['What time is shown on this clock?', "11 o'clock", ["12 o'clock", "1 o'clock"], "Short hand on 11: 11 o'clock.", CLK(11)],
  ['What time is shown on this clock?', "2 o'clock", ["12 o'clock", "10 o'clock"], "Short hand on 2: 2 o'clock.", CLK(2)],
  ['What time is shown on this clock?', 'half past 12', ["12 o'clock", "6 o'clock"], 'Long hand on 6 means half past. Short hand just after 12: half past 12.', CLK(12, 30)],
  ['What time is shown on this clock?', 'half past 3', ["3 o'clock", "6 o'clock"], 'Long hand on 6 means half past. Half past 3.', CLK(3, 30)],
  ['What time does this clock show?', "10 o'clock", ['half past 10', "12 o'clock"], "10:00 is 10 o'clock.", DIG('10:00')],
  ['What time does this clock show?', 'half past 12', ["12 o'clock", "3 o'clock"], '12:30 is half past 12.', DIG('12:30')],
  ['What time does this clock show?', "9 o'clock", ['half past 9', "12 o'clock"], "09:00 is 9 o'clock.", DIG('09:00')],
  ['What time does this clock show?', "3 o'clock", ["12 o'clock", 'half past 3'], "03:00 is 3 o'clock.", DIG('03:00')],
  ['Which clock shows half past 6?', '6:30', ['6:00', '3:06'], 'Half past 6 is 6:30.', '⏰'],
  ['Kaira and Aiden were playing tennis at 11 o\'clock. The long hand was on 12. The short hand was on...', '11', ['12', '1'], "11 o'clock: short hand on 11.", CLK(11)],
  ['At midday, Kaira and Aiden had...', 'lunch', ['breakfast', 'dinner'], "Midday is 12 o'clock in the middle of the day. That is lunch time.", '🥪'],
  ['Midday is...', "12 o'clock in the day", ["12 o'clock at night", "6 o'clock"], "Midday is 12 o'clock in the middle of the day.", CLK(12)],
  ['What is the same about these two clocks?', 'they both tell the time', ['they both have hands', 'they both have a screen'], 'Both clocks tell the time.', '<div style="font-size:70px">⏰ 📟</div>'],
  ['What is different about a clock with hands and a digital clock?', 'one has hands, one shows numbers on a screen', ['they show different days', 'nothing is different'], 'A digital clock shows the time with numbers.', '<div style="font-size:70px">⏰ 📟</div>'],
  ['We wake up in the...', 'morning', ['afternoon', 'night'], 'We wake up in the morning.', '🌅'],
  ['We go to bed at...', 'night', ['morning', 'midday'], 'We go to bed at night.', '🛏️'],
  ['When do you see the moon and stars?', 'at night', ['in the morning', 'at midday'], 'We see the moon and stars at night.', '🌙'],
  ['When do we eat breakfast?', 'in the morning', ['at night', 'in the afternoon'], 'Breakfast is in the morning.', '🍳'],
  ['Which takes longer?', 'sleeping at night', ['brushing your teeth', 'clapping your hands'], 'We sleep for many hours. Clapping takes a second!', '⏳'],
  ['Which can you do very quickly?', 'blink your eyes', ['sleep', 'go to school'], 'Blinking takes no time at all!', '⏳'],
  // Days of the week (pp 126 to 131)
  ['How many days are in a week?', '7', ['5', '12'], 'There are seven days in a week.', '📅'],
  ['The day after Sunday is...', 'Monday', ['Saturday', 'Tuesday'], 'Sunday, then Monday.', '📅'],
  ['The day after Tuesday is...', 'Wednesday', ['Monday', 'Thursday'], 'Tuesday, then Wednesday.', '📅'],
  ['The day before Saturday is...', 'Friday', ['Sunday', 'Thursday'], 'Friday comes before Saturday.', '📅'],
  ['The day before Friday is...', 'Thursday', ['Saturday', 'Wednesday'], 'Thursday comes before Friday.', '📅'],
  ['The day after Friday is...', 'Saturday', ['Thursday', 'Sunday'], 'Saturday comes after Friday.', '📅'],
  ['The day after Monday is...', 'Tuesday', ['Sunday', 'Wednesday'], 'Monday, then Tuesday.', '📅'],
  ['Which day has the longest name?', 'Wednesday', ['Monday', 'Friday'], 'W-e-d-n-e-s-d-a-y has 9 letters.', '📅'],
  ['I do not go to school on a Saturday or a...', 'Sunday', ['Monday', 'Friday'], 'Saturday and Sunday are the weekend.', '🏠'],
  ['The second day of the weekend is...', 'Sunday', ['Saturday', 'Monday'], 'The weekend is Saturday, then Sunday.', '⛪'],
  ['Which list is in the right order?', 'Monday, Tuesday, Wednesday', ['Monday, Wednesday, Tuesday', 'Tuesday, Monday, Wednesday'], 'Monday, Tuesday, Wednesday, Thursday, Friday.', '📅'],
  ['A month starts on a Monday. What day is the 8th?', 'Monday', ['Tuesday', 'Sunday'], 'A week is 7 days. 1 + 7 = 8, so the 8th is also a Monday.', '📅'],
  ['Mondays are on the 5th, 12th, 19th and 26th. How many Mondays are in this month?', '4', ['5', '3'], 'Count them: 5th, 12th, 19th, 26th. That is 4.', '📅'],
  ['Kezia goes to visit her cousin for one week. She gets home on the 10th. What date did she leave?', 'the 3rd', ['the 17th', 'the 9th'], 'One week is 7 days. 10 − 7 = 3, so she left on the 3rd.', '🧳'],
  // Months of the year
  ['How many months are in the year?', '12', ['7', '10'], 'There are 12 months in the year.', '🗓️'],
  ['A month is about ___ weeks long.', 'four', ['two', 'ten'], 'A month is about four weeks, plus a few extra days.', '🗓️'],
  ['The first month of the year is...', 'January', ['December', 'March'], 'January is the first month.', '🗓️'],
  ['The only month with exactly 28 days is...', 'February', ['January', 'June'], 'February has 28 days. It has the fewest days.', '🗓️'],
  ['The month with the fewest days is...', 'February', ['December', 'April'], 'February is the shortest month.', '🗓️'],
  ['The third month of the year is...', 'March', ['May', 'February'], 'January, February, March.', '🗓️'],
  ['Which months have 30 days?', 'April, June, September and November', ['January, March, May and July', 'February, April, June and August'], '30 days: April, June, September and November.', '🗓️'],
  ['Which of these months has 30 days?', 'June', ['July', 'January'], 'April, June, September and November have 30 days.', '🗓️'],
  ['All the other months (not February, April, June, September or November) have ___ days.', '31', ['30', '28'], 'All the other months have 31 days.', '🗓️'],
  ['School starts in...', 'September', ['January', 'December'], 'School starts in September.', '🏫'],
  ['The month before July is...', 'June', ['August', 'May'], 'June comes before July.', '🗓️'],
  ['The month before October is...', 'September', ['November', 'August'], 'September comes before October.', '🗓️'],
  ['The month after October is...', 'November', ['September', 'December'], 'November comes after October.', '🗓️'],
  ['The month we celebrate Christmas is...', 'December', ['January', 'November'], 'Christmas is on 25 December, when we celebrate Jesus\' birth.', '🎄'],
  ['The month we celebrate New Year\'s Day is...', 'January', ['December', 'February'], 'New Year\'s Day is 1 January.', '🎉'],
  ['The month of Emancipation Day is...', 'August', ['April', 'October'], 'Emancipation Day is 1 August.', '🇯🇲'],
  ['The month that has Labour Day in it is...', 'May', ['March', 'July'], 'Labour Day is in May.', '🧹'],
  ['Which month comes last in the year?', 'December', ['January', 'November'], 'December is the 12th and last month.', '🗓️'],
];

const SHAPES = [
  // Shapes around us (pp 9 to 13)
  ['Natural shapes simply grow or occur in...', 'nature', ['a factory', 'a shop'], 'Natural shapes grow or occur in nature.', '🌿'],
  ['Human-made shapes are things that people have...', 'made or built', ['grown', 'found in the sea'], 'Human-made means people made or built it.', '🔨'],
  ['Which one is a natural shape?', 'a leaf', ['a shoe', 'a cup'], 'A leaf grows in nature.', '🍃'],
  ['Which one is a natural shape?', 'a shell', ['a watch', 'scissors'], 'A shell is found in nature.', '🐚'],
  ['Which one is a natural shape?', 'the sun', ['a toilet roll', 'a book'], 'The Sun, Moon and stars form natural shapes.', '☀️'],
  ['Which one is a natural shape?', 'a rainbow', ['a ruler', 'a box'], 'God made the rainbow. It is natural.', '🌈'],
  ['Which one is NOT a natural shape?', 'scissors', ['a flower', 'a bird'], 'People make scissors. They are human-made.', '✂️'],
  ['Which one is NOT a natural shape?', 'a teacup', ['an orange', 'a seed'], 'A teacup is made by people.', '☕'],
  ['Which one is a human-made shape?', 'a ruler', ['a leaf', 'a mountain'], 'People make rulers.', '📏'],
  ['Which one is a human-made shape?', 'a picture frame', ['an eye', 'a leaf'], 'People make picture frames.', '🖼️'],
  ['Which one is a human-made shape?', 'a truck', ['a cat', 'a bat'], 'A truck is made by people. A cat and a bat are natural.', '🚚'],
  ['Is a tree natural or human-made?', 'natural', ['human-made'], 'A tree grows. It is natural.', '🌳'],
  ['Is a bowl natural or human-made?', 'human-made', ['natural'], 'People make bowls.', '🥣'],
  ['Is a fish natural or human-made?', 'natural', ['human-made'], 'Fish are animals. They are natural.', '🐟'],
  ['Is a box natural or human-made?', 'human-made', ['natural'], 'People make boxes.', '📦'],
  ['Is a cloud natural or human-made?', 'natural', ['human-made'], 'Clouds occur in nature.', '☁️'],
  ['Is a ball natural or human-made?', 'human-made', ['natural'], 'People make balls.', '⚽'],
  ['Which thing will NOT roll?', 'a box', ['a wheel', 'a toilet roll'], 'A box has flat sides, so it does not roll.', '📦'],
  ['Which thing will NOT roll?', 'a brick', ['a ball', 'a pencil'], 'A brick is flat, so it slides. It does not roll.', '🧱'],
  ['Which object does NOT match a triangle?', 'a flower', ['a pizza slice', 'a mountain'], 'A pizza slice and a mountain look like triangles. The flower does not.', '🔺'],
  ['Which object does NOT match a circle?', 'a ruler', ['the sun', 'a doughnut'], 'A ruler is long and straight. It is not round.', '⚫'],
  ['Which object does NOT match a rectangle?', 'an orange', ['a door', 'a book'], 'An orange is round. Doors and books are rectangles.', '▭'],
  ['Harry put two circles together. What number shape did he make?', '8', ['0', '6'], 'Two circles on top of each other look like 8.', '⭕'],
  ['Which natural thing looks like a circle?', 'the full moon', ['a mountain', 'a leaf'], 'The full moon is round like a circle.', '🌕'],
  // Patterns (pp 68 to 73)
  ['We can make patterns by ___ shapes.', 'repeating', ['hiding', 'breaking'], 'A pattern repeats.', '🔁'],
  ['We can make patterns using shapes, colours, numbers and even...', 'sounds', ['smells', 'nothing'], 'Clapping games make sound patterns!', '👏'],
  ['The core is the part of the pattern that...', 'repeats', ['stops', 'is the biggest'], 'The core is the part that repeats.', '🔁'],
  ['What comes next? square, triangle, circle, square, triangle, circle, square, ___', 'triangle', ['circle', 'square'], 'The core is square, triangle, circle. After square comes triangle.', '<div style="font-size:44px">🟩🔺🟣🟩🔺🟣🟩❓</div>'],
  ['What comes next? circle, square, circle, square, circle, ___', 'square', ['circle', 'triangle'], 'Circle, square repeats. Next is square.', '<div style="font-size:44px">⚪⬜⚪⬜⚪❓</div>'],
  ['What comes next? circle, triangle, circle, triangle, circle, ___', 'triangle', ['circle', 'star'], 'Circle, triangle repeats.', '<div style="font-size:44px">⭕🔺⭕🔺⭕❓</div>'],
  ['What comes next? triangle up, triangle down, triangle up, triangle down, ___', 'triangle up', ['triangle down', 'circle'], 'Up, down, up, down, so next is up.', '<div style="font-size:44px">🔺🔻🔺🔻❓</div>'],
  ['What is the core of this pattern? circle, circle, star, circle, circle, star', 'circle, circle, star', ['circle, star', 'star, star'], 'Circle, circle, star repeats.', '<div style="font-size:44px">⚪⚪⭐⚪⚪⭐</div>'],
  ['What comes next? circle, circle, star, circle, circle, star, circle, circle, ___', 'star', ['circle', 'square'], 'Circle, circle, star. After two circles comes a star.', '<div style="font-size:44px">⚪⚪⭐⚪⚪⭐⚪⚪❓</div>'],
  ['What comes next? square, triangle, circle, square, triangle, circle, square, triangle, ___', 'circle', ['square', 'triangle'], 'The core is square, triangle, circle.', '<div style="font-size:44px">🟧🔺🟢🟧🔺🟢🟧🔺❓</div>'],
  ['What is the core of: triangle, square, triangle, square, triangle, square?', 'triangle, square', ['triangle, triangle', 'square, square, triangle'], 'Triangle, square repeats.', '<div style="font-size:44px">🔺🟥🔺🟥🔺🟥</div>'],
  ['What pattern do you see in the honeycomb?', 'shapes with six sides, repeating', ['circles', 'stars'], 'Bees make shapes with six sides, again and again!', '🐝'],
  // Lines and paths (pp 109 to 111)
  ['Which path is shorter between two points: straight or curved?', 'straight', ['curved'], 'A straight line is the shortest way between two points.', '📏'],
  ['Points A and B are the same distance apart as points C and D. A to B is straight. C to D is curved. Which path is longer?', 'C to D, because it is curved', ['A to B, because it is straight', 'they are the same'], 'A curved path goes up and around, so it is longer.', '<svg viewBox="0 0 300 120" width="300"><line x1="20" y1="100" x2="130" y2="100" stroke="#ff5964" stroke-width="6"/><path d="M170 100 Q225 0 280 100" fill="none" stroke="#3fa9f5" stroke-width="6"/></svg>'],
  ['The bigger the curve, the ___ the line.', 'longer', ['shorter', 'straighter'], 'A bigger curve makes a longer line.', '〰️'],
  ['Which statement is NOT true?', 'If I make the line curved, it will be shorter than if I make it straight', ['A straight line is the shortest way between two points', 'The bigger the curve, the longer the line'], 'A curved line is LONGER, not shorter!', '🤔'],
  ['Is this line straight or curved?', 'curved', ['straight'], 'It bends, so it is curved.', '<div>__CURVED__</div>'],
  ['Is this line straight or curved?', 'straight', ['curved'], 'It does not bend, so it is straight.', '<div>__STRAIGHT__</div>'],
  ['A zigzag path is made of...', 'straight lines', ['curved lines', 'circles'], 'A zigzag has straight lines with corners.', '<div>__ZIGZAG__</div>'],
  ['A wavy path is made of...', 'curved lines', ['straight lines', 'squares'], 'A wavy path bends, so it uses curved lines.', '<div>__WAVY__</div>'],
  ['Does the number 4 use straight lines or curved lines?', 'straight lines', ['curved lines'], '4 is made of straight lines.', TXT('4')],
  ['Does the number 6 use straight lines or curved lines?', 'curved lines', ['straight lines'], '6 is made of a curved line.', TXT('6')],
  ['Does a star use straight lines or curved lines?', 'straight lines', ['curved lines'], 'A star has straight sides.', '⭐'],
  ['Does a ball use straight lines or curved lines?', 'curved lines', ['straight lines'], 'A ball is round, so it is curved.', '⚽'],
];

const LENGTH = [
  ['When two objects are the same length, we say they are ___ in length.', 'equal', ['unequal', 'long'], 'Same length means equal.', '✏️'],
  ['If one object is shorter or longer than the other, we say they are ___ in length.', 'unequal', ['equal', 'the same'], 'Not the same length means unequal.', '✏️'],
  ['Two candles are the same length. They are...', 'equal', ['unequal'], 'Same length: equal.', '🕯️🕯️'],
  ['One tree is tall and one tree is short. Their lengths are...', 'unequal', ['equal'], 'Different lengths are unequal.', '🌲🌳'],
  ['Which word means NOT the same length?', 'unequal', ['equal', 'same'], 'Unequal means not the same.', '📏'],
  ['A handspan is the width across your...', 'hand', ['foot', 'head'], 'A handspan is across your hand, from thumb to little finger.', '✋'],
  ['A cubit is the length of your forearm from your elbow to your...', 'fingertips', ['shoulder', 'toes'], 'A cubit goes from the elbow to the fingertips.', '💪'],
  ['Which is longer?', 'a cubit', ['a handspan'], 'Your arm from elbow to fingertips is longer than your hand.', '💪'],
  ['1 cubit is about ___ handspans.', '2', ['10', '1'], 'One cubit is about 2 handspans.', '✋'],
  ['2 cubits is about ___ handspans.', '4', ['2', '3'], '1 cubit is about 2 handspans, so 2 cubits is about 4.', '✋'],
  ['Half a cubit is about ___ handspan.', '1', ['2', '4'], 'Half of 2 handspans is 1 handspan.', '✋'],
  ['Children walk ten paces from the starting line. Who has the longest pace?', 'the one who goes the furthest', ['the one who stops first', 'the one who is shortest'], 'The same number of paces, but the longest paces go furthest.', '👣'],
  ['Mummy measures the table with her handspan. Zinnia measures it with her handspan. Who needs MORE handspans?', 'Zinnia', ['Mummy', 'they need the same'], 'Zinnia\'s hand is smaller, so she needs more handspans.', '✋'],
  ['Which is the best thing to measure a pencil with?', 'paper clips', ['cars', 'buses'], 'Paper clips are small, like a pencil.', '📎'],
  ['When we measure with paper clips, we put them end to end, without any...', 'gaps', ['colours', 'clips'], 'No gaps and no overlaps!', '📎'],
];

// Lines drawn with the shared line pictures
import { lineSVG } from '../visuals.js';
const LINES = { __CURVED__: lineSVG('curved'), __STRAIGHT__: lineSVG('straight'), __ZIGZAG__: lineSVG('zigzag'), __WAVY__: lineSVG('wavy') };
for (const r of SHAPES) if (typeof r[4] === 'string') r[4] = r[4].replace(/__[A-Z]+__/g, m => LINES[m] || m);

const SAY = { '<': 'less than', '>': 'greater than', '=': 'equal to', '≠': 'not equal to' };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const ask = q => (q.includes('___') ? `${q} Tap the answer that goes in the blank.` : q.endsWith('...') ? `${q} Tap the answer that finishes the sentence.` : `${q} Tap the answer.`);
const speak = s => s.replace(/ − /g, ' take away ').replace(/ \+ /g, ' plus ').replace(/ = /g, ' equals ').replace(/≠/g, 'not equal to').replace(/o'clock/g, 'o clock');

export const PRIME = { 'm-pbnum': NUM, 'm-pbadd': ADD, 'm-pbtime': TIME, 'm-pbshape': SHAPES, 'm-pblength': LENGTH };
const META = {
  'm-pbnum': ['My maths book: numbers to 19 & comparing', '🔢'],
  'm-pbadd': ['My maths book: adding & taking away', '➕'],
  'm-pbtime': ['My maths book: time, days & months', '🗓️'],
  'm-pbshape': ['My maths book: shapes, patterns & lines', '🔺'],
  'm-pblength': ['My maths book: length', '📏'],
};
export const primeSkills = Object.entries(PRIME).map(([id, list]) => ({
  id, name: META[id][0], emoji: META[id][1],
  gen(l) {
    const [q, ans, wrong, ex, pic] = pick(list);
    const a = Array.isArray(ans) ? pick(ans) : ans;
    const text = ask(q);
    return {
      text, say: speak(text), readFirst: l === 3,
      visual: !pic ? '' : pic.startsWith('<') ? `<div style="max-width:100%;overflow-x:auto">${pic}</div>` : `<div style="font-size:100px">${pic}</div>`,
      options: shuffle([a, ...wrong]).map(x => ({ html: `<span class="lbl">${esc(x)}</span>`, value: x, say: SAY[x] || speak(x) })),
      cols: wrong.length === 1 ? 'two' : '', answer: a, explain: ex,
    };
  },
}));

// Up-and-down (vertical) sums, the way she writes them in class: 5 − 4, 10 + 5, 10 + 10. Up to 20, never carrying or borrowing.
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
function vertQ() {
  const k = pick(['ss+', 'ss-', 't+', 't-', '10+10', 't-10', 'ss+', 't+', 't-']);
  let top, bot, op;
  if (k === 'ss+') { top = rnd(1, 9); bot = rnd(0, 9 - top); op = '+'; }
  else if (k === 'ss-') { top = rnd(2, 10); bot = rnd(0, top); op = '−'; }
  else if (k === 't+') { top = rnd(10, 18); bot = rnd(0, 9 - (top % 10)); op = '+'; }
  else if (k === 't-') { top = rnd(11, 19); bot = rnd(0, top % 10); op = '−'; }
  else if (k === '10+10') { top = 10; bot = 10; op = '+'; }
  else { top = rnd(11, 20); bot = 10; op = '−'; }
  const ans = op === '+' ? top + bot : top - bot;
  const words = op === '+' ? 'plus' : 'take away';
  const pool = new Set([ans]);
  for (const d of shuffle([1, -1, 2, -2, 10, -10, 3])) { const v = ans + d; if (v >= 0 && v <= 20 && pool.size < 3) pool.add(v); }
  if (op === '−' && top + bot <= 20 && pool.size < 4 && !pool.has(top + bot)) pool.add(top + bot); // the "I added instead" mistake
  const two = top >= 10 || bot >= 10;
  const explain = !two ? (op === '+' ? `${top} plus ${bot} is ${ans}. Start at ${top} and count on ${bot}.` : `${top} take away ${bot} is ${ans}. Start at ${top} and count back ${bot}.`)
    : `Start with the ones: ${top % 10} ${words} ${bot % 10} is ${op === '+' ? top % 10 + bot % 10 : top % 10 - bot % 10}. Then the tens: ${Math.floor(top / 10)} ${words} ${Math.floor(bot / 10)} is ${op === '+' ? Math.floor(top / 10) + Math.floor(bot / 10) : Math.floor(top / 10) - Math.floor(bot / 10)}. So the answer is ${ans}.`;
  const text = `Work out the sum: ${top} ${op} ${bot}. Tap the answer.`;
  return {
    text, say: `Work out this sum. ${top} ${words} ${bot}. Start with the ones. Tap the answer.`,
    visual: vertical(top, op, bot),
    options: shuffle([...pool]).map(v => ({ html: `<span class="lbl">${v}</span>`, value: v, say: String(v) })),
    answer: ans, explain,
  };
}
primeSkills.push({ id: 'm-vert', name: 'Up-and-down sums', emoji: '🧮', gen: () => vertQ() });
