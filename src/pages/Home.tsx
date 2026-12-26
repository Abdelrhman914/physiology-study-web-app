import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight, Flame, Layers, Minus, Plus, ChevronRight, Goal, Timer, Zap, BookOpen, FileText, Gift,
} from "lucide-react";
import { useApp } from "../lib/store";
import { Eyebrow, Corners, StatBox } from "../components/ui";
import { TOTAL_QUESTIONS, SECTIONS } from "../data/questions";
import { ESSAYS } from "../data/essays";
import { TOTAL_LESSONS, TOTAL_MINUTES } from "../data/lessons";
import platesData from "../data/plates.json";
import rmpPlate from "../assets/plates/rmp-voltmeter.webp";

const PLATE_COUNT = platesData.length;

const CHAPTER_OPTIONS = [
  { id: "all" as const, label: "Full course", hint: "145 questions · mixed" },
  ...SECTIONS.map((s) => ({ id: s.id, label: s.short, hint: `${s.count} questions · workbook pp. ${s.pages}` })),
];

export default function Home() {
  const { navigate, examConfig, setExamConfig, bestScore, attempts, readSections, essaysDone, toast } = useApp();
  const [count, setCount] = useState(examConfig.count);
  const maxForSection = useMemo(
    () => (examConfig.section === "all" ? TOTAL_QUESTIONS : SECTIONS.find((s) => s.id === examConfig.section)!.count),
    [examConfig.section]
  );

  useEffect(() => {
    setCount((c) => Math.min(c, maxForSection));
  }, [maxForSection]);

  const clampCount = (n: number) => Math.max(1, Math.min(maxForSection, Math.round(n) || 1));
  const start = () => {
    setExamConfig({ ...examConfig, count: clampCount(count) });
    toast(`Session queued — ${clampCount(count)} questions · ${examConfig.section === "all" ? "full course" : SECTIONS.find((s) => s.id === examConfig.section)!.short}`);
    navigate("exam");
  };

  const stats = [
    { label: "Lessons written", value: String(TOTAL_LESSONS), icon: BookOpen },
    { label: "Figure plates", value: String(PLATE_COUNT), icon: Layers },
    { label: "Workbook MCQs", value: "145", icon: Goal },
    { label: "Essay prompts", value: String(ESSAYS.length), icon: FileText },
  ];

  const readPct = Math.round((readSections.filter((id) => id.startsWith("intro") || id.startsWith("nerve") || id.startsWith("muscle") || id.startsWith("ans") || id.startsWith("blood")).length / TOTAL_LESSONS) * 100);

  return (
    <div className="rise">
      {/* Page header */}
      <header className="pt-7 pb-6 max-w-[1080px]">
        <Eyebrow>Physiology 1 · First term · Course atlas</Eyebrow>
        <h1 className="font-serif-app heading mt-2" style={{ fontSize: "clamp(39px, 4.4vw, 58px)", letterSpacing: "-2.7px", lineHeight: 1.04 }}>
          Read the lesson,<br />not somebody else’s summary.
        </h1>
        <p className="mt-4 text-[14px] leading-6" style={{ color: "var(--body)" }}>
          One private source archive — <em className="font-serif-app">physiology data.zip</em> — rewritten here as{" "}
          {TOTAL_LESSONS} clean lessons, with its figures kept exactly as drawn, 145 workbook MCQs, 54 true/false questions and comparison tables.
          No scanned pages are included, so nothing printed on them travels with this app.
        </p>
      </header>

      {/* Main panel */}
      <section className="card overflow-hidden grid lg:grid-cols-[1.3fr_1fr]">
        {/* Left: soft green dot grid with the plate */}
        <div className="dot-grid relative border-b lg:border-b-0 lg:border-r" style={{ borderColor: "var(--divider)" }}>
          <div className="mono absolute top-4 left-5 text-[10px] tracking-[0.22em] label-text uppercase">
            PLATE&nbsp;01&nbsp;/&nbsp;{PLATE_COUNT}
          </div>
          <div className="mono absolute top-4 right-5 text-[10px] tracking-[0.22em] secondary uppercase">
            FIG.&nbsp;01
          </div>
          <div className="px-6 pt-14 pb-6 sm:px-10 sm:pt-12">
            <figure className="plate plate-hover max-w-[560px] mx-auto lg:mx-0" style={{ borderRadius: 9 }}>
              <Corners />
              <img
                src={rmpPlate}
                alt="Voltmeter recording the resting membrane potential of a nerve fiber"
                className="plate-img"
              />
              <figcaption className="caption-row">
                <span className="cap">
                  <span className="mono label-text text-[9px] uppercase tracking-[0.18em] block mb-1">Fig. 01 | The resting axon, by voltmeter</span>
                  The two-microelectrode recording of the RMP — one electrode inside the fiber, one on the surface.
                </span>
                <span className="mono text-[9px] uppercase tracking-[0.18em] secondary text-right whitespace-nowrap">Extracted<br />plate</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Right: settings */}
        <div className="p-6 sm:p-7 flex flex-col">
          <h2 className="font-serif-app heading" style={{ fontSize: "clamp(27px, 2vw, 33px)", letterSpacing: "-1.3px", lineHeight: 1.12 }}>
            Sit a workbook<br />exam session
          </h2>
          <p className="mt-2 text-[13px] leading-5 secondary">
            Choose a scope, set the length, and answer against the printed answer keys — introduction, nerve &amp; muscle, autonomic NS and blood.
          </p>

          {/* Scope */}
          <div className="mt-5">
            <div className="mono text-[9px] uppercase tracking-[0.2em] secondary mb-2">01 — Scope</div>
            <div className="flex flex-wrap gap-2">
              {CHAPTER_OPTIONS.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setExamConfig({ ...examConfig, section: c.id })}
                  className={`chip ${examConfig.section === c.id ? "on" : ""}`}
                  aria-pressed={examConfig.section === c.id}
                  title={c.hint}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* Count */}
          <div className="mt-4">
            <div className="mono text-[9px] uppercase tracking-[0.2em] secondary mb-2">02 — Questions</div>
            <div className="flex items-center gap-3">
              <div className="numbox flex items-center" role="group" aria-label="Question count">
                <button onClick={() => setCount((c) => clampCount(c - 5))} aria-label="Five fewer questions"><Minus size={16} strokeWidth={1.65} /></button>
                <input
                  type="number" min={1} max={maxForSection} value={count}
                  onChange={(e) => setCount(clampCount(Number(e.target.value)))}
                  aria-label="Number of questions"
                />
                <button onClick={() => setCount((c) => clampCount(c + 5))} aria-label="Five more questions"><Plus size={16} strokeWidth={1.65} /></button>
              </div>
              <span className="text-[11.5px] secondary">of {maxForSection} in this scope</span>
            </div>
          </div>

          {/* Mode */}
          <div className="mt-4">
            <div className="mono text-[9px] uppercase tracking-[0.2em] secondary mb-2">03 — Mode</div>
            <div className="grid grid-cols-2 gap-2">
              <button
                className="card-flat px-3 h-[42px] flex items-center justify-center gap-2 text-[12px] font-semibold transition-colors"
                style={examConfig.timed ? { borderColor: "var(--label)", background: "var(--soft-2)", boxShadow: "inset 0 0 0 1px var(--label)", color: "var(--heading)" } : { color: "var(--body)" }}
                onClick={() => setExamConfig({ ...examConfig, timed: true })}
                aria-pressed={examConfig.timed}
              >
                <Timer size={15} strokeWidth={1.65} /> Timed · 15 min
              </button>
              <button
                className="card-flat px-3 h-[42px] flex items-center justify-center gap-2 text-[12px] font-semibold transition-colors"
                style={!examConfig.timed ? { borderColor: "var(--label)", background: "var(--soft-2)", boxShadow: "inset 0 0 0 1px var(--label)", color: "var(--heading)" } : { color: "var(--body)" }}
                onClick={() => setExamConfig({ ...examConfig, timed: false })}
                aria-pressed={!examConfig.timed}
              >
                <Zap size={15} strokeWidth={1.65} /> Practice
              </button>
            </div>
            <label className="mt-2 flex items-center gap-2 text-[12px]" style={{ color: "var(--body)" }}>
              <input
                type="checkbox"
                checked={examConfig.immediate}
                onChange={(e) => setExamConfig({ ...examConfig, immediate: e.target.checked })}
                className="accent-[#2D513C] h-4 w-4"
              />
              Show the printed key right after each answer (Practice mode learning)
            </label>
          </div>

          {/* Detail rows */}
          <div className="mt-5">
            <StatBox label="Questions in the workbook" value="145" sub="Transcribed from workbook pp. 115–136" />
            <div className="row-line py-3 grid grid-cols-2 gap-4">
              <div>
                <div className="mono text-[9px] uppercase tracking-[0.18em] secondary">Best score</div>
                <div className="font-serif-app text-[20px] heading mt-0.5">{bestScore === null ? "—" : `${bestScore}%`}</div>
              </div>
              <div>
                <div className="mono text-[9px] uppercase tracking-[0.18em] secondary">Sittings</div>
                <div className="font-serif-app text-[20px] heading mt-0.5">{attempts}</div>
              </div>
            </div>
            <div className="row-line py-3 grid grid-cols-2 gap-4">
              <div>
                <div className="mono text-[9px] uppercase tracking-[0.18em] secondary">Course read</div>
                <div className="font-serif-app text-[20px] heading mt-0.5">{readPct}%</div>
              </div>
              <div>
                <div className="mono text-[9px] uppercase tracking-[0.18em] secondary">Essays answered</div>
                <div className="font-serif-app text-[20px] heading mt-0.5">{essaysDone.length} / {ESSAYS.length}</div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <button className="btn btn-primary w-full mt-5" onClick={start}>
            Start the exam <ArrowRight size={17} strokeWidth={1.65} />
          </button>
          <button className="btn btn-outline w-full mt-2" onClick={() => navigate("lessons")}>
            <BookOpen size={16} strokeWidth={1.65} /> Open the lessons <ChevronRight size={15} strokeWidth={1.65} />
          </button>
        </div>
      </section>

      {/* Quick stats strip */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-5">
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} className="card px-4 py-4 flex items-center gap-3">
            <div className="panel-soft2 w-10 h-10 flex items-center justify-center flex-none" style={{ borderRadius: 6 }}>
              <Icon size={18} strokeWidth={1.65} />
            </div>
            <div>
              <div className="font-serif-app text-[24px] leading-6 heading">{value}</div>
              <div className="mono text-[8.5px] uppercase tracking-[0.16em] secondary mt-1">{label}</div>
            </div>
          </div>
        ))}
      </section>

      {/* How it works */}
      <section className="mt-8 mb-10">
        <div className="flex items-end justify-between gap-6 mb-4">
          <div>
            <Eyebrow>How it works</Eyebrow>
            <h2 className="font-serif-app heading" style={{ fontSize: "clamp(22px, 2vw, 30px)", letterSpacing: "-1.2px" }}>Three passes, one mastery.</h2>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-3">
          {[
            { n: "01", title: "Read the lesson", body: `The booklet written out as ${TOTAL_LESSONS} lessons — about ${Math.round(TOTAL_MINUTES / 60 * 10) / 10} hours of reading — with the original figures beside the text and tables for the facts that must be memorised.`, cta: "Open the lessons", action: () => navigate("lessons") },
            { n: "02", title: "Quiz from memory", body: "Answer all 145 workbook MCQs, then use the added true/false and matching review sets to check your recall.", cta: "Start a mock exam", action: () => navigate("exam") },
            { n: "03", title: "Write & review", body: "Essay prompts with model answers for the long questions, flashcards for the quick facts, every missed item linking back to the lesson to reread.", cta: "Open essay questions", action: () => navigate("essay") },
          ].map(({ n, title, body, cta, action }) => (
            <button key={n} onClick={action} className="card text-left p-5 group hover:border-[var(--label)] transition-colors">
              <div className="flex items-center justify-between">
                <span className="mono text-[11px] tracking-[0.2em] label-text">{n}</span>
                <ArrowRight size={16} strokeWidth={1.65} className="secondary group-hover:translate-x-1 transition-transform" />
              </div>
              <div className="font-serif-app text-[22px] heading mt-3">{title}</div>
              <p className="text-[12px] leading-5 secondary mt-1.5">{body}</p>
              <span className="mono text-[9px] uppercase tracking-[0.2em] label-text mt-4 inline-flex items-center gap-2">{cta} <ChevronRight size={11} /></span>
            </button>
          ))}
        </div>
        <div className="warn-box px-4 py-3 mt-4 flex items-start gap-3 text-[12px] leading-5">
          <Flame size={15} strokeWidth={1.65} className="mt-0.5 shrink-0" />
          <span><strong>Source fidelity &amp; privacy.</strong> Everything here is derived from one private archive, <span className="mono">physiology data.zip</span>. The pages were rewritten as text and the original page scans were left out of the build — only the extracted figures remain, with nothing printed on the page margins. Nothing was taken from elsewhere on the internet.</span>
        </div>
        <div className="flex items-center gap-2 mono text-[9px] uppercase tracking-[0.2em] secondary mt-5">
          <Gift size={12} strokeWidth={1.65} /> Built for the cohort · not clinical advice
        </div>
      </section>
    </div>
  );
}
