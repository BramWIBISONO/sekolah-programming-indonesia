import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowRight, Bot, Box, ExternalLink, Gamepad2, Gem, Play, Puzzle } from 'lucide-react';
import { asset } from '../../constants/assets';
import { RoboRushBoard } from './RoboRushBoard';
import { WorldCover } from './WorldCover';
import { levels, start } from './roboRushEngine';
import { worlds, type World } from './codeverseWorlds';
import { describe, initialActivity } from './activityEngine';

const CodeverseWorld = lazy(() => import('./CodeverseWorld'));
const ThinkingChallenges = lazy(() => import('./ComputationalThinkingMiniGames').then(({ ComputationalThinkingMiniGames }) => ({ default: ComputationalThinkingMiniGames })));
const RoboRush = lazy(() => import('./RoboRush'));
const featured = levels[4];
const roborush3dUrl = asset('spi_codeverse_3d_roborush_the_robot_adventure.html');
const roadmap = [
  { name: 'Cyber Defender', category: 'Logika', concept: 'Pola dan keputusan defensif' },
];
const categories = ['Semua', 'Logika', 'Simulasi', 'Data & AI', 'Kreasi', 'Urutan', 'Pola & debugging'];
const stages = [
  ['Play', 'Amati aturan dan tujuan misi.'],
  ['Think', 'Rencanakan langkah dan cari pola.'],
  ['Block Code', 'Susun, jalankan, dan perbaiki blok.'],
  ['Python', 'Jalankan perintah Python yang didukung di game yang mendukungnya.'],
  ['Create', 'Rancang dan uji level sendiri.', 'Dalam rencana'],
];
const primary = 'inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#FFC928] px-5 font-bold text-[#041A5A] hover:bg-yellow-300';

class GameLoadBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  declare readonly props: { children: ReactNode };
  state = { failed: false };

  static getDerivedStateFromError() { return { failed: true }; }

  render() {
    return this.state.failed ? (
      <div role="alert" className="mx-auto max-w-6xl px-4 py-6">
        <p>Game gagal dimuat.</p>
        <button type="button" className={primary + ' mt-3'} onClick={() => window.location.reload()}>Muat ulang halaman</button>
      </div>
    ) : this.props.children;
  }
}

/** A short looping demo of the featured mission: the robot jumps the gap, collects crystals, and reaches the flag. */
const DEMO_STEPS: { position: number; gems: number[] }[] = [
  { position: 0, gems: [] },
  { position: 2, gems: [2] },
  { position: 3, gems: [2] },
  { position: 4, gems: [2, 4] },
  { position: 5, gems: [2, 4] },
];

const TEASER_POINTS = [
  { icon: Puzzle, title: 'Susun blok kode', text: 'Tanpa mengetik. Cocok untuk pemula.' },
  { icon: Bot, title: 'Pandu robot', text: 'Lompati jurang dan hindari jebakan.' },
  { icon: Gem, title: 'Kumpulkan kristal', text: 'Buka portal di akhir setiap misi.' },
];
const TEASER_BLOCKS = ['Maju', 'Lompat', 'Ambil', 'Ulang'];

/** The featured mission playing itself: the robot jumps the gap, collects both crystals and reaches the flag. */
function DemoWindow() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStep(DEMO_STEPS.length - 1);
      return;
    }
    const id = window.setInterval(() => setStep((s) => (s + 1) % (DEMO_STEPS.length + 1)), 900);
    return () => window.clearInterval(id);
  }, []);
  const current = DEMO_STEPS[Math.min(step, DEMO_STEPS.length - 1)];
  const frame = { ...start(), ...current };

  return (
    <div className="relative">
      <div aria-hidden="true" className="absolute -inset-3 -z-10 rounded-[28px] bg-white/10 blur-xl" />
      <div className="overflow-hidden rounded-2xl border border-white/30 bg-[#0C46B8] shadow-[0_34px_60px_-28px_rgba(4,26,90,0.7)]">
        <div className="flex items-center gap-3 border-b border-white/10 bg-white/5 px-4 py-3" aria-hidden="true">
          <span className="text-sm font-black text-white">RoboRush</span>
          <span className="text-xs font-semibold text-blue-200">{featured[0]}</span>
          <span className="ml-auto flex items-center gap-1.5 rounded-full bg-black/25 px-2.5 py-1 text-xs font-black text-[#FFC928]">
            <Gem className="size-3.5" /> {current.gems.length}/2
          </span>
        </div>
        <div className="p-3 sm:p-4">
          <RoboRushBoard name={featured[0]} map={featured[1]} frame={frame} />
          <div className="mt-4 flex items-center gap-1.5" aria-hidden="true">
            {Array.from({ length: 10 }, (_, i) => (
              <span key={i} className={`h-1.5 flex-1 rounded-full ${i < 5 ? 'bg-[#FFC928]' : 'bg-white/20'}`} />
            ))}
            <span className="ml-2 text-xs font-bold text-blue-200">Misi 5/10</span>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2" aria-hidden="true">
            {TEASER_BLOCKS.map((block) => (
              <span key={block} className="rounded-lg bg-[#FFC928] px-3.5 py-1.5 text-sm font-black text-[#041A5A] shadow-[0_4px_0_#C79A00]">{block}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const HERO_BG = 'bg-gradient-to-br from-[#1059D4] to-[#1870FF]';
const DOTS = { backgroundImage: 'radial-gradient(rgba(255,255,255,0.7) 1px, transparent 1px)', backgroundSize: '22px 22px' };
const ghost = 'inline-flex min-h-12 items-center gap-2 rounded-xl border-2 border-white/40 px-5 font-bold text-white transition-colors hover:bg-white hover:text-[#041A5A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B2A8C]';
const solid = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#1870FF] px-5 font-bold text-white shadow-[0_14px_28px_-14px_rgba(24,112,255,0.9)] transition-colors hover:bg-[#1059D4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF] focus-visible:ring-offset-2';
const badge = 'rounded-full px-2.5 py-1 text-xs font-bold';

export function CodeverseTeaser({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-16" aria-labelledby="codeverse-teaser-title">
      {/* Phones: one small banner, like a promo tile in a shopping app */}
      <button
        type="button"
        data-track="HP - Codeverse"
        onClick={() => onNavigate('/discover')}
        className="relative flex w-full cursor-pointer items-center gap-3.5 overflow-hidden rounded-2xl bg-gradient-to-br from-[#0B3C95] to-[#1870FF] p-4 text-left text-white sm:hidden"
      >
        <span aria-hidden="true" className="absolute inset-0 opacity-20 [mask-image:linear-gradient(to_left,black,transparent_70%)]" style={DOTS} />
        <span className="relative grid size-12 shrink-0 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/25">
          <Gamepad2 className="size-6 text-[#FFC928]" aria-hidden="true" />
        </span>
        <span className="relative min-w-0 flex-1">
          <span className="block text-[10.5px] font-bold uppercase tracking-wider text-blue-200">Game belajar gratis</span>
          <span className="block text-[15.5px] font-black leading-tight">SPI Codeverse</span>
          <span className="mt-0.5 block text-[12px] leading-snug text-blue-100">10 misi RoboRush, tanpa akun.</span>
        </span>
        <span className="relative shrink-0 rounded-full bg-white px-3 py-1.5 text-[12px] font-bold text-[#1870FF]">Main</span>
      </button>

      <div className={`relative isolate hidden overflow-hidden rounded-[32px] sm:block ${HERO_BG} text-white shadow-[0_44px_80px_-40px_rgba(24,112,255,0.8)]`}>
        <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-30 [mask-image:linear-gradient(to_bottom_right,black,transparent_70%)]" style={DOTS} />
        <div aria-hidden="true" className="absolute -right-16 -top-20 -z-10 size-80 rounded-full bg-[#1870FF]/30 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-24 left-1/4 -z-10 size-72 rounded-full bg-[#FFC928]/20 blur-3xl" />

        <div className="grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-12 lg:p-12">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-[#FFC928] px-3 py-1.5 text-xs font-black uppercase tracking-[0.14em] text-[#041A5A]">
              <Gamepad2 size={16} aria-hidden="true" /> Game belajar gratis
            </p>
            <h2 id="codeverse-teaser-title" className="mt-5 text-4xl font-black leading-[1.05] tracking-tight text-balance sm:text-5xl">
              Mainkan <span className="text-[#FFC928]">SPI Codeverse</span>
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-blue-100 sm:text-lg">
              Belajar berpikir seperti programmer lewat 10 misi RoboRush. Tanpa akun, langsung main di browser.
            </p>
            <ul className="mt-6 space-y-3">
              {TEASER_POINTS.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25"><Icon className="size-5 text-[#FFC928]" aria-hidden="true" /></span>
                  <span className="text-sm leading-snug text-blue-100"><strong className="block text-base text-white">{title}</strong>{text}</span>
                </li>
              ))}
            </ul>
            <button type="button" className={`${primary} mt-8`} onClick={() => onNavigate('/discover')}>
              Mulai bermain <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
          <DemoWindow />
        </div>
      </div>
    </section>
  );
}

export function CodeversePage({ onOpenTrial }: { onOpenTrial: () => void }) {
  const [category, setCategory] = useState('Semua');
  const [world, setWorld] = useState<World | null>(null);
  const worldTrigger = useRef<HTMLButtonElement>(null);
  const worldHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (world) worldHeading.current?.focus();
  }, [world]);

  function closeWorld() {
    setWorld(null);
    const trigger = worldTrigger.current;
    if (trigger?.isConnected) trigger.focus();
    else document.getElementById('codeverse-library')?.focus();
  }
  const [playing, setPlaying] = useState(false);
  const [playing3d, setPlaying3d] = useState(false);
  const [challengesOpen, setChallengesOpen] = useState(()=>window.location.hash==='#thinking-challenges');
  const [age, setAge] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const canPlay = (!age || age === '7–12') && (!difficulty || difficulty === 'Pemula');
  const showRoboRush = canPlay && (category === 'Semua' || category === 'Logika' || category === 'Urutan');
  const showChallenges = canPlay && (category === 'Semua' || category === 'Logika' || category === 'Pola & debugging');
  const prototypes = difficulty === 'Pemula' ? [] : worlds.filter(game => category === 'Semua' || game.category === category);
  const upcoming = age || difficulty ? [] : roadmap.filter(game => category === 'Semua' || game.category === category);
  const select = 'min-h-11 rounded-xl border border-[#DCE7FB] bg-white px-3 text-sm font-semibold text-[#041A5A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF]';
  const open = playing || playing3d;
  const countFor = (item: string) => item === 'Semua'
    ? worlds.length + 2
    : worlds.filter(game => game.category === item).length + (['Logika', 'Urutan'].includes(item) ? 1 : 0) + (['Logika', 'Pola & debugging'].includes(item) ? 1 : 0);
  const shown = (showRoboRush ? 1 : 0) + (showChallenges ? 1 : 0) + prototypes.length;

  return (
    <>
      {/* Hero */}
      <section className={`relative isolate overflow-hidden ${HERO_BG} pb-24 pt-28 text-white sm:pb-28 sm:pt-32`}>
        <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-30 [mask-image:linear-gradient(to_bottom_right,black,transparent_70%)]" style={DOTS} />
        <div aria-hidden="true" className="absolute -right-20 -top-24 -z-10 size-96 rounded-full bg-[#1870FF]/30 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-32 left-1/4 -z-10 size-80 rounded-full bg-[#FFC928]/20 blur-3xl" />
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-[#FFC928] px-3 py-1.5 text-xs font-black uppercase tracking-[0.14em] text-[#041A5A]">
              <Gamepad2 size={16} aria-hidden="true" /> SPI Codeverse
            </p>
            <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Bermain dengan Ide. Menang dengan <span className="text-[#FFC928]">Logika.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-blue-100">
              Susun blok, lihat robot menjalankan programmu, lalu coba misi berikutnya dengan Python.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a className={primary} href="#main-roborush" onClick={() => setPlaying(true)}>Mulai Bermain <ArrowRight size={18} aria-hidden="true" /></a>
              <a className={ghost} href="#codeverse-library">Lihat semua game</a>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-white/20 pt-6">
              {[[String(worlds.length + 2), 'game gratis'], ['10', 'misi RoboRush'], ['0', 'akun diperlukan']].map(([n, l]) => (
                <div key={l}><dt className="sr-only">{l}</dt><dd className="text-3xl font-black text-[#FFC928]">{n}<span className="mt-1 block text-xs font-semibold text-blue-100">{l}</span></dd></div>
              ))}
            </dl>
          </div>
          <DemoWindow />
        </div>
      </section>

      {/* The two games that can be played right now */}
      <div className={`relative z-10 mx-auto -mt-14 grid max-w-6xl gap-5 px-4 sm:px-6 ${open ? '' : 'md:grid-cols-2'}`}>
        <section id="main-roborush" className={`scroll-mt-24 overflow-hidden rounded-3xl shadow-[0_30px_60px_-40px_rgba(4,26,90,0.6)] ${playing ? 'bg-[#041A5A] text-white' : 'border border-[#E3EAF8] bg-white'}`}>
          {playing ? <GameLoadBoundary><Suspense fallback={<p role="status" className="p-8">Memuat RoboRush…</p>}><RoboRush /></Suspense></GameLoadBoundary> : (
            <div className="flex h-full flex-col p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-[#FFC928] text-[#041A5A]"><Gamepad2 size={28} aria-hidden="true" /></span>
                <div>
                  <h2 className="text-2xl font-black text-[#041A5A]">RoboRush 2D</h2>
                  <span className="mt-1 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700"><span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" /> Bisa dimainkan sekarang</span>
                </div>
              </div>
              <p className="mt-4 leading-relaxed text-slate-600">Bawa robot ke portal sambil mengumpulkan kristal. Belajar urutan dan pengulangan lewat blok.</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {['10 misi', 'Usia 7–12', 'Pemula'].map(t => <li key={t} className={`${badge} bg-[#EAF1FF] text-[#1870FF]`}>{t}</li>)}
              </ul>
              <button type="button" className={`${solid} mt-6 w-full sm:w-fit`} onClick={() => setPlaying(true)}><Play size={16} aria-hidden="true" /> Mainkan RoboRush</button>
            </div>
          )}
        </section>
        <section id="main-roborush-3d" className="scroll-mt-24 overflow-hidden rounded-3xl border border-[#E3EAF8] bg-white shadow-[0_30px_60px_-40px_rgba(4,26,90,0.6)]" aria-labelledby="roborush-3d-title">
          <div className="p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-[#1870FF] text-white"><Box size={28} aria-hidden="true" /></span>
              <div>
                <h2 id="roborush-3d-title" className="text-2xl font-black text-[#041A5A]">RoboRush 3D</h2>
                <span className="mt-1 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700"><span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" /> Bisa dimainkan sekarang</span>
              </div>
            </div>
            <p className="mt-4 leading-relaxed text-slate-600">Kendalikan robot di dunia 3D dengan blok gerak, pengulangan, dan kondisi sensor.</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {['3D', 'Sensor', 'Pengulangan'].map(t => <li key={t} className={`${badge} bg-[#EAF1FF] text-[#1870FF]`}>{t}</li>)}
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button type="button" className={solid} aria-expanded={playing3d} aria-controls="roborush-3d-player" onClick={() => setPlaying3d(o => !o)}>
                <Play size={16} aria-hidden="true" /> {playing3d ? 'Tutup RoboRush 3D' : 'Mainkan RoboRush 3D'}
              </button>
              <a href={roborush3dUrl} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#1870FF] hover:underline">
                Buka di tab baru <ExternalLink size={16} aria-hidden="true" />
              </a>
            </div>
            <div id="roborush-3d-player">
              {playing3d && <iframe title="RoboRush 3D: The Robot Adventure" src={roborush3dUrl} allow="clipboard-write; fullscreen" allowFullScreen
                className="mt-5 block h-[78dvh] min-h-[440px] w-full rounded-xl border border-[#DCE7FB] bg-[#041A5A]" />}
            </div>
          </div>
        </section>
      </div>

      {/* Catalog */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20" aria-labelledby="codeverse-library">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.14em] text-[#1870FF]">Katalog</p>
            <h2 id="codeverse-library" tabIndex={-1} className="mt-2 scroll-mt-24 text-3xl font-black tracking-tight text-[#041A5A] sm:text-4xl">Pilih game, latih satu konsep</h2>
            <p className="mt-3 max-w-2xl text-slate-600">Setiap game melatih satu konsep coding. Mulai dari yang ramah pemula, lalu naik ke arena 3D dengan tiga level dan rekor skor.</p>
          </div>
          <p className="rounded-full bg-[#EAF1FF] px-4 py-2 text-sm font-black text-[#1870FF]" role="status">{shown} game ditampilkan</p>
        </div>

        <div className="mt-6 rounded-2xl border border-[#E3EAF8] bg-white p-4 shadow-sm sm:p-5 lg:flex lg:items-end lg:justify-between lg:gap-6">
          <div role="group" aria-label="Kategori dan keterampilan game" className="flex flex-wrap gap-2">
            {categories.map(item => <button type="button" key={item} aria-pressed={item === category} onClick={() => setCategory(item)}
              className="group inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-[#DCE7FB] pl-4 pr-2 text-sm font-bold text-[#041A5A] transition-colors hover:border-[#1870FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1870FF] aria-pressed:border-[#1870FF] aria-pressed:bg-[#1870FF] aria-pressed:text-white">
              {item}<span className="grid min-w-6 place-items-center rounded-full bg-[#F0F5FF] px-1.5 text-xs font-black text-[#1870FF] group-aria-pressed:bg-white/20 group-aria-pressed:text-white">{countFor(item)}</span>
            </button>)}
          </div>
          <div className="mt-4 flex flex-wrap gap-4 border-t border-slate-100 pt-4 lg:mt-0 lg:shrink-0 lg:border-0 lg:pt-0">
            <label className="grid gap-1 text-xs font-bold uppercase tracking-wider text-slate-500">Usia
              <select value={age} onChange={event => setAge(event.target.value)} className={select}>
                <option value="">Semua usia</option><option>7–12</option><option>13+</option>
              </select>
            </label>
            <label className="grid gap-1 text-xs font-bold uppercase tracking-wider text-slate-500">Tingkat kesulitan
              <select value={difficulty} onChange={event => setDifficulty(event.target.value)} className={select}>
                <option value="">Semua tingkat</option><option>Pemula</option><option>Menengah</option>
              </select>
            </label>
          </div>
        </div>

        {!showRoboRush && !showChallenges && !prototypes.length && !upcoming.length && <p role="status" className="mt-6 text-slate-600">Belum ada game untuk kombinasi filter ini.</p>}
        <div id="codeverse-world" className={world ? 'mt-6 scroll-mt-24' : undefined}>
          {world && (
            <section aria-labelledby="codeverse-world-title" className="rounded-3xl bg-[#041A5A] p-4 text-white sm:p-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h2 id="codeverse-world-title" ref={worldHeading} tabIndex={-1} className="scroll-mt-28 text-2xl font-bold">{world.name}</h2>
                <button type="button" className="min-h-11 rounded-lg border border-white/50 px-3 font-semibold" onClick={closeWorld}>Tutup game</button>
              </div>
              <GameLoadBoundary key={world.id}>
                <Suspense fallback={<p role="status" className="p-4">Memuat misi…</p>}>
                  <CodeverseWorld world={world} />
                </Suspense>
              </GameLoadBoundary>
            </section>
          )}
        </div>

        {(showRoboRush || showChallenges) && <h3 className="mt-10 flex items-center gap-3 text-lg font-black text-[#041A5A]"><span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-black uppercase tracking-wider text-emerald-700">Pemula · 7–12</span>Mulai dari sini</h3>}
        <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {showRoboRush && (
            <li className="flex min-w-0 flex-col overflow-hidden rounded-3xl border border-[#E3EAF8] bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_26px_44px_-28px_rgba(4,26,90,0.5)]">
              <div className={`${HERO_BG} p-5 text-white`}>
                <span className={`${badge} bg-[#FFC928] text-[#041A5A]`}>Bisa dimainkan</span>
                <div className="mt-4"><RoboRushBoard name={featured[0]} map={featured[1]} /></div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-xl font-black text-[#041A5A]">RoboRush</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">Bawa robot ke portal sambil mengumpulkan kristal. 10 misi, bisa pakai blok atau Python.</p>
                <p className="mt-3 text-xs font-bold text-slate-500">Konsep: <span className="rounded-md bg-[#EAF1FF] px-2 py-0.5 font-black text-[#1870FF]">Urutan dan pengulangan</span></p>
                <a className={`${solid} mt-5 w-full`} href="#main-roborush" onClick={() => setPlaying(true)}><Play size={14} aria-hidden="true" /> Mainkan RoboRush</a>
              </div>
            </li>
          )}
          {showChallenges && (
            <li className="flex min-w-0 flex-col overflow-hidden rounded-3xl border border-[#E3EAF8] bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_26px_44px_-28px_rgba(4,26,90,0.5)]">
              <div className={`${HERO_BG} p-5 text-white`}>
                <span className={`${badge} bg-[#FFC928] text-[#041A5A]`}>Bisa dimainkan · 6 tantangan</span>
                <div className="mt-5 flex min-h-32 items-center justify-center gap-3" aria-hidden="true">
                  <Puzzle className="size-14 text-[#FFC928]" />
                  <div className="grid grid-cols-3 gap-2">{['●', '▲', '■', '▲', '■', '?'].map((symbol, i) => <span key={i} className="grid size-10 place-items-center rounded-xl bg-white/15 text-xl font-black">{symbol}</span>)}</div>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-xl font-black text-[#041A5A]">Tantangan berpikir komputasional</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">Siapa pulang dulu dari dermaga? Baca peta, telusuri antrean, dan pecahkan enam soal orisinal SPI ala Bebras.</p>
                <p className="mt-3 text-xs font-bold text-slate-500">Konsep: <span className="rounded-md bg-[#EAF1FF] px-2 py-0.5 font-black text-[#1870FF]">Pola dan penalaran</span></p>
                <button type="button" className={`${solid} mt-5 w-full`} aria-expanded={challengesOpen} aria-controls="thinking-challenges" onClick={() => {
                  const next = !challengesOpen;
                  setChallengesOpen(next);
                  if (next) window.setTimeout(() => document.getElementById('thinking-challenges')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }), 50);
                }}>
                  <Play size={14} aria-hidden="true" /> {challengesOpen ? 'Tutup tantangan' : 'Mainkan tantangan'}
                </button>
              </div>
            </li>
          )}
        </ul>
        {showChallenges && <div id="thinking-challenges" className="scroll-mt-24">
          {challengesOpen && <GameLoadBoundary><Suspense fallback={<p role="status">Memuat tantangan…</p>}><ThinkingChallenges /></Suspense></GameLoadBoundary>}
        </div>}

        {(prototypes.length > 0 || upcoming.length > 0) && <h3 className="mt-12 flex items-center gap-3 text-lg font-black text-[#041A5A]"><span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-black uppercase tracking-wider text-violet-700">Menengah · 9+</span>Arena 3D</h3>}
        <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {prototypes.map(game => (
            <li key={game.id} className="group flex min-w-0 flex-col overflow-hidden rounded-3xl border border-[#E3EAF8] bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_26px_44px_-28px_rgba(4,26,90,0.5)]">
              <div className="p-4" style={{ background: `linear-gradient(140deg, ${game.color}, ${game.color}cc 60%, ${game.sky})` }}>
                <div className="flex items-center justify-between gap-2">
                  <span className={`${badge} bg-white/20 text-white`}>{game.icon} {game.category}</span>
                  <span className={`${badge} bg-black/20 text-white/90`}>3D · 3 level</span>
                </div>
                <div className="mt-3 overflow-hidden rounded-2xl ring-1 ring-white/25 transition-transform duration-300 group-hover:scale-[1.02]"><WorldCover world={game} /></div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="break-words text-xl font-black text-[#041A5A]">{game.name}</h3>
                  <span className="shrink-0 pt-1 text-xs font-bold text-slate-400">Usia 9+</span>
                </div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{describe(game.id,0,initialActivity(game.id,0)).brief}</p>
                <p className="mt-3 text-xs font-bold text-slate-500">Konsep: <span className="rounded-md px-2 py-0.5 font-black" style={{ color: game.color, background: `${game.sky}55` }}>{game.skill}</span></p>
                <button type="button" onClick={event => {
                  worldTrigger.current = event.currentTarget;
                  if (world === game) worldHeading.current?.focus();
                  else setWorld(game);
                }} className="mt-5 inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 font-bold text-white transition-[filter] hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2" style={{ background: game.color }}>
                  <Play size={14} aria-hidden="true" /> Mainkan
                </button>
              </div>
            </li>
          ))}
          {upcoming.map(game => (
            <li key={game.name} className="flex min-w-0 flex-col rounded-3xl border-2 border-dashed border-[#C9DAF7] bg-[#F7F9FE] p-5">
              <span className={`${badge} w-fit bg-slate-200 text-slate-600`}>Dalam rencana · {game.category}</span>
              <h3 className="mt-4 text-xl font-black text-[#041A5A]">{game.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{game.concept}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Learning path */}
      <section id="cara-belajar" className="scroll-mt-24 border-t border-[#E3EAF8] bg-[#F4F8FF] py-16 text-[#041A5A] sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-xs font-black uppercase tracking-[0.14em] text-[#1870FF]">Cara belajar</p>
          <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Dari bermain sampai membuat game</h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">Mulai dengan mencoba misi, lalu susun dan uji instruksi. Setiap tahap memberi ruang untuk berpikir dan memperbaiki ide.</p>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {stages.map(([title, description, status], i) => (
              <li key={title} className="flex flex-col rounded-2xl border border-[#E3EAF8] bg-white p-6 shadow-sm">
                <span className={`flex size-10 items-center justify-center rounded-xl text-base font-black ${status ? 'bg-slate-200 text-slate-600' : 'bg-[#1870FF] text-white'}`}>{i + 1}</span>
                <h3 className="mt-4 text-lg font-black">{title}</h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">{description}</p>
                {status && <p className="mt-3 w-fit rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600">{status}</p>}
              </li>
            ))}
          </ol>
          <button type="button" className={`${solid} mt-10`} onClick={onOpenTrial}>Coba kelas gratis SPI <ArrowRight size={18} aria-hidden="true" /></button>
        </div>
      </section>
    </>
  );
}
