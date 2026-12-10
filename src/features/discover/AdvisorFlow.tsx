import React, { useMemo, useState } from 'react';
import { m as motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, BadgeCheck, CheckCircle2, ChevronRight, FileText, Lightbulb, RotateCcw, Sparkles, Target } from 'lucide-react';
import { useLanguage } from '../../i18n';
import {
  type Answers, type Copy, type Interest, type Lang, type Product, type Question, type QuestionId, type Recommendation,
  COURSES, nextQuestion, plannedCount, recommend,
} from './recommender';

export interface AdvisorReport {
  version: 2;
  studentName?: string;
  interest: Interest;
  trail: Array<{ q: Copy; a: Copy }>;
  recommendation: Recommendation;
}

const PRODUCT_PATH: Record<Product, string> = {
  'SPI Core': '/program/spi-core',
  'SPI Lab': '/program/spi-lab',
  'SPI Engineering': '/program/spi-engineering',
  'SPI InSchool': '/program/spi-inschool',
};
const PRODUCT_TONE: Record<Product, string> = {
  'SPI Core': '#1870FF',
  'SPI Lab': '#6D4AFF',
  'SPI Engineering': '#E8590C',
  'SPI InSchool': '#0E9F6E',
};

const UI = {
  eyebrow: { id: 'Penasihat program SPI', en: 'SPI program advisor', zh: 'SPI 课程顾问' },
  step: { id: 'Pertanyaan {n} dari ±{t}', en: 'Question {n} of ~{t}', zh: '第 {n} 题，共约 {t} 题' },
  back: { id: 'Sebelumnya', en: 'Back', zh: '上一题' },
  restart: { id: 'Mulai ulang', en: 'Start over', zh: '重新开始' },
  resultEyebrow: { id: 'Rekomendasi untuk', en: 'Recommendation for', zh: '推荐给' },
  startWith: { id: 'Mulai dari kelas', en: 'Start with', zh: '起点课程' },
  match: { id: 'Kecocokan', en: 'Match', zh: '匹配度' },
  why: { id: 'Kenapa kelas ini', en: 'Why this class', zh: '为什么推荐这门课' },
  path: { id: 'Jalur belajar berikutnya', en: 'What comes next', zh: '接下来的学习路径' },
  now: { id: 'Sekarang', en: 'Now', zh: '现在' },
  alt: { id: 'Alternatif yang juga cocok', en: 'Also a good fit', zh: '同样合适的选择' },
  notes: { id: 'Catatan untuk keluarga', en: 'Good to know', zh: '温馨提示' },
  consult: { id: 'Tim SPI akan memastikan titik mulainya dalam sesi konsultasi gratis.', en: 'The SPI team will confirm the starting point in a free consultation.', zh: 'SPI 团队会在免费咨询中确认起点。' },
  trial: { id: 'Coba Kelas Gratis', en: 'Book a Free Trial', zh: '预约免费试课' },
  contactSchool: { id: 'Ajukan untuk Sekolah', en: 'Enquire for a School', zh: '学校合作咨询' },
  program: { id: 'Lihat program', en: 'See the program', zh: '查看课程' },
  report: { id: 'Lihat laporan lengkap', en: 'Full report', zh: '查看完整报告' },
  levelLabel: { id: 'Level terverifikasi', en: 'Verified level', zh: '验证后的水平' },
} satisfies Record<string, Copy>;

const LEVELS: Copy[] = [
  { id: 'Pemula', en: 'Beginner', zh: '入门' },
  { id: 'Mengenal blok', en: 'New to blocks', zh: '初识积木' },
  { id: 'Mandiri di blok', en: 'Confident with blocks', zh: '熟练积木' },
  { id: 'Kode teks', en: 'Text code', zh: '文本代码' },
  { id: 'Proyek lengkap', en: 'Full projects', zh: '完整项目' },
];

export const toAdvisorLang = (lang: string): Lang => (lang === 'zh' ? 'zh' : lang === 'id' || lang === 'ms' ? 'id' : 'en');

interface AdvisorFlowProps {
  interest: Interest;
  studentName: string;
  onExit: () => void;
  onOpenTrial?: (program: string) => void;
  onNavigate?: (path: string) => void;
}

export const AdvisorFlow: React.FC<AdvisorFlowProps> = ({ interest, studentName, onExit, onOpenTrial, onNavigate }) => {
  const { lang: siteLang } = useLanguage();
  const lang = toAdvisorLang(siteLang);
  const [answers, setAnswers] = useState<Answers>({});
  const [order, setOrder] = useState<Array<{ q: Question; value: string }>>([]);

  const question = useMemo(() => nextQuestion(interest, answers), [interest, answers]);
  const result = useMemo(() => (question ? null : recommend(interest, answers)), [question, interest, answers]);
  const total = Math.max(plannedCount(answers), order.length + 1);
  const firstName = studentName.trim().split(/\s+/)[0] ?? '';

  const choose = (q: Question, value: string) => {
    setAnswers((prev) => ({ ...prev, [q.id]: value }));
    setOrder((prev) => [...prev, { q, value }]);
  };

  const goBack = () => {
    if (!order.length) return onExit();
    const last = order[order.length - 1];
    setOrder((prev) => prev.slice(0, -1));
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[last.q.id as QuestionId];
      return next;
    });
  };

  const restart = () => { setAnswers({}); setOrder([]); };

  const openReport = () => {
    if (!result) return;
    const report: AdvisorReport = {
      version: 2,
      studentName: studentName.trim() || undefined,
      interest,
      trail: order.map(({ q, value }) => ({ q: q.prompt, a: q.options.find((o) => o.value === value)?.label ?? { id: value, en: value, zh: value } })),
      recommendation: result,
    };
    sessionStorage.setItem('spi_discovery_report', JSON.stringify(report));
    onNavigate?.('/discover/report');
  };

  if (question) {
    const pct = Math.round((order.length / total) * 100);
    return (
      <div className="mx-auto max-w-3xl overflow-hidden rounded-[28px] border border-blue-100 bg-white shadow-[0_30px_70px_-40px_rgba(4,26,90,0.55)] dark:border-slate-800 dark:bg-slate-900">
        <div className="h-1.5 bg-blue-50 dark:bg-slate-800">
          <div className="h-full rounded-r-full bg-gradient-to-r from-[#1870FF] to-[#5AA2FF] transition-all duration-500" style={{ width: `${Math.max(6, pct)}%` }} />
        </div>
        <div className="p-6 sm:p-10">
          <div className="flex items-center justify-between gap-4 text-xs font-bold">
            <span className="inline-flex items-center gap-1.5 uppercase tracking-wider text-[#1870FF]"><Sparkles className="h-3.5 w-3.5" aria-hidden="true" />{UI.eyebrow[lang]}</span>
            <span className="text-slate-400">{UI.step[lang].replace('{n}', String(order.length + 1)).replace('{t}', String(total))}</span>
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={question.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22 }}>
              <h3 className="mt-5 text-balance text-xl font-black leading-snug text-[#0B2454] dark:text-white sm:text-2xl">{question.prompt[lang]}</h3>
              {question.help && <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{question.help[lang]}</p>}
              <div className={`mt-6 grid gap-3 ${question.options.length > 4 ? 'sm:grid-cols-1' : 'sm:grid-cols-2'}`}>
                {question.options.map((option, i) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => choose(question, option.value)}
                    className="group flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border-2 border-slate-200 bg-slate-50/60 px-4 py-3 text-left text-[15px] font-bold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-[#1870FF] hover:bg-blue-50 hover:text-[#1059D4] dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-100 dark:hover:bg-blue-950/30"
                  >
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-white text-xs font-black text-[#1870FF] shadow-sm ring-1 ring-blue-100 group-hover:bg-[#1870FF] group-hover:text-white dark:bg-slate-900 dark:ring-slate-700">{String.fromCharCode(65 + i)}</span>
                    <span className="flex-1">{option.label[lang]}</span>
                    <ChevronRight className="h-4 w-4 shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-[#1870FF]" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
            <button type="button" onClick={goBack} className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[#1870FF]">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />{UI.back[lang]}
            </button>
            {order.length > 0 && (
              <button type="button" onClick={restart} className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-slate-700 dark:hover:text-white">
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />{UI.restart[lang]}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (!result) return null;
  const start = COURSES[result.start];
  const tone = PRODUCT_TONE[result.product];
  const isSchool = result.product === 'SPI InSchool';
  const alt = result.alternative ? COURSES[result.alternative] : null;

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-5xl overflow-hidden rounded-[32px] border border-blue-100 bg-white shadow-[0_40px_90px_-50px_rgba(4,26,90,0.6)] dark:border-slate-800 dark:bg-slate-900">
      {/* Hero: the one answer */}
      <div className="relative overflow-hidden p-7 text-white sm:p-10" style={{ background: `linear-gradient(135deg, #041A5A 0%, ${tone} 120%)` }}>
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
        <div className="relative grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-white/70">{UI.resultEyebrow[lang]} {firstName}</p>
            <p className="mt-4 text-sm font-bold text-white/80">{UI.startWith[lang]}</p>
            <h3 className="mt-1 text-balance text-3xl font-black leading-tight sm:text-4xl">{start.name[lang]}</h3>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-black">
              <span className="rounded-full bg-white px-3 py-1" style={{ color: tone }}>{result.product}</span>
              {start.code && <span className="rounded-full bg-white/15 px-3 py-1 ring-1 ring-white/25">{start.code}</span>}
              {!isSchool && <span className="rounded-full bg-white/15 px-3 py-1 ring-1 ring-white/25">{UI.levelLabel[lang]}: {LEVELS[result.level][lang]}</span>}
            </div>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">{start.learn[lang]}</p>
          </div>
          <div className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 ring-1 ring-white/20 backdrop-blur lg:flex-col lg:items-center lg:px-6">
            <div className="relative grid h-20 w-20 place-items-center">
              <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90" aria-hidden="true">
                <circle cx="18" cy="18" r="15.5" fill="none" stroke="rgba(255,255,255,.2)" strokeWidth="3.5" />
                <circle cx="18" cy="18" r="15.5" fill="none" stroke="#FFD43B" strokeWidth="3.5" strokeLinecap="round" strokeDasharray={`${(result.confidence / 100) * 97.4} 97.4`} />
              </svg>
              <span className="text-xl font-black">{result.confidence}%</span>
            </div>
            <span className="text-xs font-black uppercase tracking-wider text-white/75">{UI.match[lang]}</span>
          </div>
        </div>
      </div>

      <div className="grid gap-6 p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr]">
        <div className="space-y-6">
          <section>
            <h4 className="flex items-center gap-2 text-sm font-black uppercase tracking-wider text-[#0B2454] dark:text-white"><Target className="h-4 w-4 text-[#1870FF]" aria-hidden="true" />{UI.why[lang]}</h4>
            <ul className="mt-3 space-y-2.5">
              {result.reasons.map((r, i) => (
                <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0E9F6E]" aria-hidden="true" />{r[lang]}
                </li>
              ))}
              {result.consult && (
                <li className="flex gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1870FF]" aria-hidden="true" />{UI.consult[lang]}
                </li>
              )}
            </ul>
          </section>
          {result.notes.length > 0 && (
            <section className="rounded-2xl bg-amber-50 p-4 ring-1 ring-amber-100 dark:bg-amber-950/20 dark:ring-amber-900/40">
              <h4 className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-800 dark:text-amber-300"><Lightbulb className="h-4 w-4" aria-hidden="true" />{UI.notes[lang]}</h4>
              <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-amber-900/90 dark:text-amber-100/80">
                {result.notes.map((n, i) => <li key={i}>• {n[lang]}</li>)}
              </ul>
            </section>
          )}
        </div>

        <div className="space-y-6">
          <section>
            <h4 className="text-sm font-black uppercase tracking-wider text-[#0B2454] dark:text-white">{UI.path[lang]}</h4>
            <ol className="relative mt-4 space-y-3 before:absolute before:bottom-4 before:left-[15px] before:top-4 before:w-0.5 before:bg-blue-100 dark:before:bg-slate-700">
              {[result.start, ...result.next].map((id, i) => {
                const course = COURSES[id];
                return (
                  <li key={id} className="relative flex items-start gap-3">
                    <span className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-black text-white" style={{ background: i === 0 ? tone : '#94A3B8' }}>{i + 1}</span>
                    <div className={`flex-1 rounded-2xl px-4 py-3 ${i === 0 ? 'bg-blue-50 ring-1 ring-blue-100 dark:bg-blue-950/30 dark:ring-blue-900' : 'bg-slate-50 dark:bg-slate-800/60'}`}>
                      <p className="text-sm font-black text-[#0B2454] dark:text-white">{course.name[lang]}{i === 0 && <span className="ml-2 rounded-full bg-[#1870FF] px-2 py-0.5 text-[10px] font-black uppercase text-white">{UI.now[lang]}</span>}</p>
                      <p className="mt-0.5 text-xs font-semibold text-slate-500">{course.product}{course.code ? ` · ${course.code}` : ''}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
          {alt && (
            <section className="rounded-2xl border border-dashed border-slate-300 p-4 dark:border-slate-700">
              <p className="text-xs font-black uppercase tracking-wider text-slate-500">{UI.alt[lang]}</p>
              <p className="mt-1 text-sm font-black text-[#0B2454] dark:text-white">{alt.name[lang]} <span className="font-semibold text-slate-500">· {alt.product}</span></p>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{alt.learn[lang]}</p>
            </section>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-slate-100 bg-slate-50/70 p-6 dark:border-slate-800 dark:bg-slate-900/60 sm:flex-row sm:flex-wrap sm:items-center sm:px-10">
        <button type="button" onClick={() => (isSchool ? onNavigate?.('/school-partnership') : onOpenTrial?.(result.product))} className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#1870FF] px-6 text-sm font-black text-white shadow-lg shadow-blue-500/25 transition-colors hover:bg-[#1059D4]">
          {isSchool ? UI.contactSchool[lang] : UI.trial[lang]}<ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
        <button type="button" onClick={() => onNavigate?.(PRODUCT_PATH[result.product])} className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-2xl border border-blue-200 bg-white px-5 text-sm font-bold text-[#1870FF] hover:border-[#1870FF] dark:border-slate-700 dark:bg-slate-900">
          {UI.program[lang]}
        </button>
        <button type="button" onClick={openReport} className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 text-sm font-bold text-slate-700 hover:border-[#1870FF] hover:text-[#1870FF] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
          <FileText className="h-4 w-4" aria-hidden="true" />{UI.report[lang]}
        </button>
        <button type="button" onClick={restart} className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 px-3 text-sm font-bold text-slate-500 hover:text-[#1870FF] sm:ml-auto">
          <RotateCcw className="h-4 w-4" aria-hidden="true" />{UI.restart[lang]}
        </button>
      </div>
    </motion.div>
  );
};
