// Generates the six placeholder book covers (SVG, 3:4) and six placeholder PDFs (A4, 4 pages) for Free Resources.
//   npm run resources:generate
// Reads src/data/resources.json. Existing PDFs are NOT overwritten unless you pass --force, so a real SPI guide that was
// dropped in with the same filename is never replaced by accident.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import PDFDocument from 'pdfkit';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'src/data/resources.json'), 'utf8'));
const force = process.argv.includes('--force');

const NAVY = '#041A5A';
const BLUE = '#176DF8';
const YELLOW = '#FFC928';

const TOPICS = {
  scratch: ['Sequences, loops, and events with colorful blocks', 'Designing a first animation and a small game', 'Breaking a big idea into small steps (computational thinking)', 'Sharing and improving a project with friends'],
  robotics: ['How sensors, motors, and controllers work together', 'Reading a simple circuit and a build plan', 'Testing, measuring, and fixing a prototype', 'Teamwork roles in an engineering project'],
  'ai-automation': ['What AI can and cannot do in everyday tasks', 'Spotting repetitive work that can be automated', 'Writing clear instructions for an AI assistant', 'Using AI responsibly: privacy, accuracy, and checking results'],
  'ai-learning': ['Asking better questions with AI as a study partner', 'Using AI to explain, practise, and get feedback', 'Keeping creativity and independent thinking in the lead', 'Healthy habits: verify, cite, and reflect'],
  python: ['Variables, input, and output', 'Decisions with if and loops with for', 'Functions and small reusable programs', 'A first project: a quiz or a simple calculator'],
  'web-development': ['How a web page is built: HTML structure', 'Styling with CSS: colors, layout, and spacing', 'Adding interaction with JavaScript', 'Publishing a first personal page'],
};

const motif = (id, c) => {
  switch (id) {
    case 'scratch':
      return `<g transform="translate(150 300)"><rect x="0" y="0" width="300" height="70" rx="14" fill="#fff" fill-opacity=".95"/><rect x="40" y="86" width="260" height="70" rx="14" fill="${YELLOW}"/><rect x="0" y="172" width="300" height="70" rx="14" fill="#fff" fill-opacity=".85"/><circle cx="38" cy="35" r="12" fill="${c}"/><circle cx="78" cy="121" r="12" fill="${NAVY}"/><circle cx="38" cy="207" r="12" fill="${c}"/></g>`;
    case 'robotics':
      return `<g transform="translate(180 300)"><rect x="0" y="40" width="240" height="190" rx="36" fill="#fff" fill-opacity=".95"/><rect x="40" y="90" width="60" height="60" rx="30" fill="${c}"/><rect x="140" y="90" width="60" height="60" rx="30" fill="${c}"/><rect x="70" y="180" width="100" height="14" rx="7" fill="${NAVY}"/><rect x="116" y="0" width="8" height="44" fill="${YELLOW}"/><circle cx="120" cy="0" r="14" fill="${YELLOW}"/></g>`;
    case 'ai-automation':
      return `<g transform="translate(120 300)" stroke="#fff" stroke-width="6" stroke-linecap="round"><path d="M60 40 L240 120 M60 40 L90 230 M240 120 L90 230 M240 120 L330 230 M90 230 L330 230" fill="none" stroke-opacity=".7"/><circle cx="60" cy="40" r="26" fill="#fff" stroke="none"/><circle cx="240" cy="120" r="34" fill="${YELLOW}" stroke="none"/><circle cx="90" cy="230" r="28" fill="#fff" stroke="none"/><circle cx="330" cy="230" r="22" fill="#fff" stroke="none"/></g>`;
    case 'ai-learning':
      return `<g transform="translate(130 300)"><path d="M170 20 C60 -10 10 40 20 120 C30 190 90 230 170 230 C250 230 310 190 320 120 C330 40 280 -10 170 20 Z" fill="#fff" fill-opacity=".95"/><path d="M170 30 L170 225" stroke="${c}" stroke-width="6"/><g fill="${c}"><circle cx="110" cy="90" r="12"/><circle cx="230" cy="90" r="12"/><circle cx="100" cy="160" r="12"/><circle cx="240" cy="160" r="12"/></g><circle cx="170" cy="125" r="20" fill="${YELLOW}"/></g>`;
    case 'python':
      return `<g transform="translate(140 300)" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M90 20 L20 120 L90 220" stroke="#fff" stroke-width="30"/><path d="M250 20 L320 120 L250 220" stroke="#fff" stroke-width="30"/><path d="M200 10 L140 230" stroke="${YELLOW}" stroke-width="26"/></g>`;
    default:
      return `<g transform="translate(130 300)"><rect x="0" y="0" width="340" height="250" rx="22" fill="#fff" fill-opacity=".95"/><rect x="0" y="0" width="340" height="52" rx="22" fill="${NAVY}" fill-opacity=".9"/><circle cx="30" cy="26" r="8" fill="${YELLOW}"/><circle cx="56" cy="26" r="8" fill="#fff"/><circle cx="82" cy="26" r="8" fill="#fff" fill-opacity=".6"/><rect x="28" y="82" width="170" height="22" rx="8" fill="${c}"/><rect x="28" y="120" width="284" height="14" rx="7" fill="${NAVY}" fill-opacity=".25"/><rect x="28" y="146" width="240" height="14" rx="7" fill="${NAVY}" fill-opacity=".25"/><rect x="28" y="184" width="110" height="38" rx="12" fill="${YELLOW}"/></g>`;
  }
};

const escapeXml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const coverSvg = (r) => {
  const title = escapeXml(r.title);
  const lines = title.length > 22 ? title.split(' ').reduce((acc, w) => {
    const last = acc[acc.length - 1];
    if (last !== undefined && (last + ' ' + w).length <= 22) acc[acc.length - 1] = `${last} ${w}`;
    else acc.push(w);
    return acc;
  }, []) : [title];
  const titleTspans = lines.map((l, i) => `<tspan x="60" dy="${i === 0 ? 0 : 54}">${l}</tspan>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" role="img" aria-label="${title} cover">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${r.accent}"/><stop offset="1" stop-color="${NAVY}"/></linearGradient></defs>
<rect width="600" height="800" fill="url(#g)"/>
<circle cx="560" cy="60" r="150" fill="#fff" fill-opacity=".07"/>
<text x="60" y="84" font-family="Poppins, Inter, Arial, sans-serif" font-size="22" font-weight="700" letter-spacing="3" fill="${YELLOW}">SPI FREE GUIDE</text>
<text x="60" y="${lines.length > 1 ? 150 : 160}" font-family="Poppins, Inter, Arial, sans-serif" font-size="46" font-weight="700" fill="#fff">${titleTspans}</text>
<text x="60" y="${lines.length > 1 ? 262 : 214}" font-family="Poppins, Inter, Arial, sans-serif" font-size="24" fill="#fff" fill-opacity=".9">${escapeXml(r.subtitle)}</text>
${motif(r.id, r.accent)}
<rect x="60" y="700" width="480" height="2" fill="#fff" fill-opacity=".35"/>
<text x="60" y="742" font-family="Poppins, Inter, Arial, sans-serif" font-size="20" font-weight="600" fill="#fff">Sekolah Programming Indonesia</text>
<text x="60" y="770" font-family="Poppins, Inter, Arial, sans-serif" font-size="16" fill="#fff" fill-opacity=".8">${escapeXml(r.level)} · ${escapeXml(r.audience)}</text>
</svg>
`;
};

const pdfFor = (r, outFile) => new Promise((resolve, reject) => {
  const doc = new PDFDocument({ size: 'A4', margins: { top: 56, left: 56, right: 56, bottom: 16 }, info: { Title: `${r.title}: ${r.subtitle}`, Author: 'Sekolah Programming Indonesia', Subject: 'SPI free learning guide (placeholder)' } });
  const stream = fs.createWriteStream(outFile);
  doc.pipe(stream);
  stream.on('finish', resolve);
  stream.on('error', reject);

  const W = doc.page.width;
  const H = doc.page.height;
  const notice = 'Temporary preview. The official SPI learning guide will be uploaded soon.';

  // Page 1: cover
  doc.rect(0, 0, W, H).fill(NAVY);
  doc.rect(0, 0, W, 330).fill(r.accent);
  doc.fillColor(YELLOW).font('Helvetica-Bold').fontSize(13).text('SPI FREE LEARNING GUIDE', 56, 70, { characterSpacing: 2 });
  doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(40).text(r.title, 56, 110, { width: W - 112 });
  doc.font('Helvetica').fontSize(20).text(r.subtitle, 56, doc.y + 10, { width: W - 112 });
  doc.fillColor('#FFFFFF').fontSize(12).text(`${r.level}  |  ${r.audience}`, 56, 290);
  doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(22).text('Sekolah Programming Indonesia', 56, 520);
  doc.font('Helvetica').fontSize(13).fillColor('#C9D6F5').text('Developing Computational Thinking for the AI-Native Generation', 56, 552, { width: W - 112 });
  doc.roundedRect(56, 690, W - 112, 70, 10).fill(YELLOW);
  doc.fillColor(NAVY).font('Helvetica-Bold').fontSize(12).text(notice, 76, 712, { width: W - 152 });

  const header = (n, title) => {
    doc.addPage();
    doc.rect(0, 0, W, 8).fill(r.accent);
    doc.fillColor('#6B7A99').font('Helvetica').fontSize(9).text(`${r.title}  |  SPI Free Learning Guide`, 56, 30);
    doc.fillColor(NAVY).font('Helvetica-Bold').fontSize(26).text(title, 56, 70, { width: W - 112 });
    doc.rect(56, doc.y + 8, 56, 4).fill(BLUE);
    const startY = doc.y + 34;
    // The footer sits inside the bottom margin; draw it without moving the text cursor.
    doc.fillColor('#6B7A99').font('Helvetica').fontSize(9).text(`Page ${n}`, 56, H - 48, { lineBreak: false });
    doc.fillColor('#1F2A44').font('Helvetica').fontSize(12);
    doc.x = 56;
    doc.y = startY;
  };

  // Page 2: introduction
  header(2, 'Introduction');
  doc.text(r.description, 56, doc.y, { width: W - 112, lineGap: 4 });
  doc.moveDown(1.2);
  doc.font('Helvetica-Bold').fillColor(NAVY).fontSize(14).text('Who this guide is for');
  doc.font('Helvetica').fillColor('#1F2A44').fontSize(12).moveDown(0.4)
    .text(`Level: ${r.level}. Audience: ${r.audience}. No prior experience is needed. Parents and children can read it together.`, { width: W - 112, lineGap: 4 });
  doc.moveDown(1.2);
  doc.font('Helvetica-Bold').fillColor(NAVY).fontSize(14).text('About Sekolah Programming Indonesia');
  doc.font('Helvetica').fillColor('#1F2A44').fontSize(12).moveDown(0.4)
    .text('SPI helps children and young people build computational thinking, so they can create with technology and not only use it. This guide is a free first step.', { width: W - 112, lineGap: 4 });

  // Page 3: what you will explore
  header(3, 'What you will explore');
  TOPICS[r.id].forEach((t, i) => {
    const y = doc.y;
    doc.circle(70, y + 9, 12).fill(r.accent);
    doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(11).text(String(i + 1), 64, y + 4, { width: 12, align: 'center' });
    doc.fillColor('#1F2A44').font('Helvetica').fontSize(13).text(t, 96, y + 2, { width: W - 152, lineGap: 3 });
    doc.y = Math.max(doc.y, y + 28) + 14;
  });
  doc.moveDown(0.5);
  const noteY = doc.y;
  doc.roundedRect(56, noteY, W - 112, 84, 10).fill('#EEF3FF');
  doc.fillColor(NAVY).font('Helvetica-Bold').fontSize(12).text('A note on this document', 76, noteY + 14);
  doc.font('Helvetica').fontSize(11).fillColor('#1F2A44').text('The topics above show the direction of the official guide. Activities, examples, and exercises will be added in the final version.', 76, noteY + 34, { width: W - 152, lineGap: 3 });

  // Page 4: next steps
  header(4, 'Keep going with SPI');
  doc.text('Want to see your child try this hands-on with a mentor? Ask the SPI team about a class near you or an online trial.', 56, doc.y, { width: W - 112, lineGap: 4 });
  doc.moveDown(1.5);
  const tempY = doc.y;
  doc.roundedRect(56, tempY, W - 112, 76, 10).fill(YELLOW);
  doc.fillColor(NAVY).font('Helvetica-Bold').fontSize(13).text('Temporary preview', 76, tempY + 16);
  doc.font('Helvetica').fontSize(12).text('The official SPI learning guide will be uploaded soon.', 76, tempY + 40, { width: W - 152 });
  doc.fillColor('#6B7A99').font('Helvetica').fontSize(10).text('Sekolah Programming Indonesia  |  Developing Computational Thinking for the AI-Native Generation', 56, H - 80, { width: W - 112 });

  doc.end();
});

fs.mkdirSync(path.join(root, 'public/resources/covers'), { recursive: true });
fs.mkdirSync(path.join(root, 'public/resources/pdfs'), { recursive: true });

for (const r of catalog.resources) {
  fs.writeFileSync(path.join(root, 'public', r.cover), coverSvg(r), 'utf8');
  const pdf = path.join(root, 'public', r.pdf);
  if (fs.existsSync(pdf) && !force) {
    console.log(`kept existing ${r.pdf} (use --force to regenerate)`);
    continue;
  }
  await pdfFor(r, pdf);
  console.log(`wrote ${r.cover} and ${r.pdf}`);
}
