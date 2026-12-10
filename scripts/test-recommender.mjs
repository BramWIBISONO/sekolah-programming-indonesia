// Placement tests for the program advisor (src/features/discover/recommender.ts). Node runs the TypeScript directly.
import { recommend, nextQuestion, verifiedLevel } from '../src/features/discover/recommender.ts';
let pass = 0, fail = 0;
const ok = (name, cond, extra = '') => { if (cond) pass++; else { fail++; console.log('FAIL', name, extra); } };
const r = (interest, a) => recommend(interest, a);

// Ages 4–6 always start at Preschool, whatever the interest.
for (const i of ['game', 'coding', 'ai', 'robotics']) ok(`preschool ${i}`, r(i, { who: 'child', age: '4-6', focus: 'x' }).start === 'preschool');
// A 7-year-old beginner who loves robots must NOT be sent to Engineering.
let x = r('robotics', { who: 'child', age: '7-9', focus: 'build_robot', experience: '0', goal: 'fun', support: 'guided', time: 'weekly', mode: 'offline' });
ok('7-9 robotics beginner → Core block', x.product === 'SPI Core' && x.start === 'block', x.start);
x = r('robotics', { who: 'child', age: '10-12', focus: 'build_robot', experience: '0', goal: 'fun', support: 'balanced', time: 'weekly', mode: 'offline' });
ok('10-12 robotics beginner → Robotics 1.1', x.start === 'robotics', x.start);
// Over-claiming: says "writes text code" but hardest project is block-based and the code puzzle is wrong.
ok('overclaim capped', verifiedLevel({ experience: '4', evidence: '1', check_basic: '6', check_text: '8' }).level <= 2);
ok('wrong basic check caps at 1', verifiedLevel({ experience: '3', evidence: '3', check_basic: '5' }).level === 1);
ok('verified text coder', verifiedLevel({ experience: '3', evidence: '3', check_basic: '6', check_text: '16' }).verified);
// 7–9 never placed in text-code classes, even if they claim it.
x = r('coding', { who: 'child', age: '7-9', focus: 'web', experience: '4', evidence: '4', check_basic: '6', check_text: '16', goal: 'school', support: 'independent', time: 'twice', mode: 'online' });
ok('7-9 stays block-based', ['block', 'robotics', 'mobile', 'ai_appinv'].includes(x.start) && !x.next.some((n) => ['python', 'web', 'iot', 'data'].includes(n)), `${x.start} ${x.next}`);
// Verified 16-year-old aiming for a career → Engineering, AI focus → AI/ML/Data.
x = r('ai', { who: 'teen', age: '16-18', focus: 'vision', experience: '4', evidence: '4', check_basic: '6', check_text: '16', goal: 'career', support: 'independent', time: 'twice', mode: 'either' });
ok('16-18 verified AI career → Engineering ML', x.product === 'SPI Engineering' && x.start === 'eng_ml', x.start);
// Same teen, but failed the code check → stays in Core.
x = r('ai', { who: 'teen', age: '16-18', focus: 'vision', experience: '4', evidence: '4', check_basic: '6', check_text: '12', goal: 'career', support: 'independent', time: 'twice', mode: 'either' });
ok('failed check → Core', x.product === 'SPI Core', x.product);
// Teen beginner who wants web → starts with Web Development or Python, not block.
x = r('coding', { who: 'teen', age: '13-15', focus: 'web', experience: '0', goal: 'school', support: 'balanced', time: 'weekly', mode: 'online' });
ok('teen beginner web', x.start === 'web', x.start);
// Productivity goal → SPI Lab.
x = r('ai', { who: 'adult', focus: 'use_ai', experience: '0', goal: 'productivity', support: 'balanced', time: 'weekly', mode: 'online' });
ok('adult AI productivity → Lab AI for Work', x.product === 'SPI Lab' && x.start === 'lab_ai', x.start);
x = r('game', { who: 'teen', age: '16-18', focus: 'game_art', experience: '1', evidence: '1', check_basic: '6', goal: 'productivity', support: 'balanced', time: 'weekly', mode: 'online' });
ok('teen game art productivity → Lab Design', x.start === 'lab_design', x.start);
// Schools → InSchool by need.
x = r('robotics', { who: 'school', school_level: 'smp', school_need: 'lab' });
ok('school lab → InSchool lab', x.product === 'SPI InSchool' && x.start === 'ins_lab');
// The question flow ends, never loops, and asks the code check only of text coders who passed the basic check.
const walk = (interest, answers) => { const seen = []; let q; const a = {}; while ((q = nextQuestion(interest, a)) && seen.length < 20) { seen.push(q.id); a[q.id] = answers[q.id] ?? q.options[0].value; } return seen; };
const flowA = walk('coding', { who: 'child', age: '10-12', experience: '0' });
ok('beginner flow has no checks', !flowA.includes('check_basic') && flowA.length <= 8, flowA.join(','));
const flowB = walk('coding', { who: 'teen', age: '16-18', experience: '3', evidence: '3', check_basic: '6' });
ok('text coder gets code check', flowB.includes('check_text'), flowB.join(','));
const flowC = walk('coding', { who: 'teen', age: '16-18', experience: '3', evidence: '3', check_basic: '5' });
ok('failed basic check skips code check', !flowC.includes('check_text'), flowC.join(','));
ok('school flow is short', walk('ai', { who: 'school' }).length === 3);
// Every answer combination for a child produces a Core class within the age ceiling (exhaustive sweep).
let sweep = 0, bad = 0;
for (const interest of ['game', 'coding', 'ai', 'robotics']) for (const age of ['7-9', '10-12', '13-15', '16-18']) for (const exp of ['0', '1', '2', '3', '4']) for (const ev of ['0', '1', '2', '3', '4']) for (const cb of ['6', '5']) for (const ct of ['16', '8']) for (const goal of ['fun', 'school', 'compete', 'career', 'productivity']) for (const support of ['guided', 'balanced', 'independent']) {
  const who = age === '7-9' || age === '10-12' ? 'child' : 'teen';
  if (who === 'child' && ['career', 'productivity'].includes(goal)) continue;
  const res = r(interest, { who, age, focus: 'x', experience: exp, evidence: ev, check_basic: cb, check_text: ct, goal, support, time: 'weekly', mode: 'online' });
  sweep++;
  if (age === '7-9' && !['block', 'robotics', 'mobile', 'ai_appinv'].includes(res.start)) bad++;
  if (res.product === 'SPI Engineering' && (support === 'guided' || Number(exp) < 3 || ct !== '16' || cb !== '6')) bad++;
  if (res.confidence < 50 || res.confidence > 95) bad++;
  if (!res.reasons.length) bad++;
}
ok(`sweep of ${sweep} profiles keeps every rule`, bad === 0, `${bad} broken`);
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
