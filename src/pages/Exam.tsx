import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight, ChevronLeft, ChevronRight, Check, X, Clock3, Flag, Send, RotateCcw,
  BookOpenCheck, AlarmClockCheck, CircleAlert, Home, ListChecks, Timer, Zap, Minus, Plus,
} from "lucide-react";
import { useApp } from "../lib/store";
import { Eyebrow, Modal, Segments } from "../components/ui";
import { QUESTIONS, SECTIONS, type Section } from "../data/questions";
import { lessonForPage } from "../data/lessons";

type Phase = "setup" | "sitting" | "results";
type Scope = "all" | Section;

const letters = ["a", "b", "c", "d"] as const;

export default function Exam() {
  const { examConfig, setExamConfig, navigate, recordExam, toast } = useApp();
  const [phase, setPhase] = useState<Phase>("setup");
  const [seed, setSeed] = useState(1);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [flags, setFlags] = useState<number[]>([]);
  const [locked, setLocked] = useState<Record<number, boolean>>({});
  const [current, setCurrent] = useState(0);
  const [submitOpen, setSubmitOpen] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);
  const timerRef = useRef<number | null>(null);

  const scopeLabel = (s: Scope) => (s === "all" ? "Full course" : SECTIONS.find((x) => x.id === s)!.short);
  const pool = useMemo(() => QUESTIONS.filter((q) => examConfig.section === "all" || q.section === examConfig.section), [examConfig.section]);

  const sittingQuestions = useMemo(() => {
    if (phase !== "sitting" && phase !== "results") return [];
    // deterministic shuffle seeded per session
    let s = seed;
    const rand = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    const arr = [...pool];
    for (let j = arr.length - 1; j > 0; j--) {
      const k = Math.floor(rand() * (j + 1));
      [arr[j], arr[k]] = [arr[k], arr[j]];
    }
    return arr.slice(0, Math.min(examConfig.count, arr.length));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, seed]);

  const secs = sittingQuestions.length;
  const answeredCount = Object.keys(answers).length;
  const timed = examConfig.timed;
  const immediate = examConfig.immediate;

  useEffect(() => {
    if (phase !== "sitting" || !timed) return;
    setSecondsLeft(15 * 60);
    timerRef.current = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          window.clearInterval(timerRef.current!);
          finishSitting();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => { if (timerRef.current) window.clearInterval(timerRef.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const startSitting = () => {
    setAnswers({}); setFlags([]); setLocked({}); setCurrent(0);
    setSeed((s) => s + 1);
    setPhase("sitting");
    toast(immediate ? "Practice sitting — keys revealed instantly" : "Sitting opened — best of luck");
  };

  const finishSitting = () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    const qs = sittingQuestions;
    const correct = qs.filter((q) => answers[q.id] === q.answer).length;
    recordExam({
      section: examConfig.section,
      correct,
      total: qs.length,
      questions: qs.map((q) => ({
        id: q.id,
        cite: q.cite,
        q: q.q,
        options: q.options,
        correctAnswer: q.answer,
        selectedAnswer: answers[q.id] ?? null,
      })),
    });
    setPhase("results");
  };

  const choose = (idx: number) => {
    const q = sittingQuestions[current];
    if (!q) return;
    if (immediate && locked[q.id]) return;
    setAnswers((a) => ({ ...a, [q.id]: idx }));
    if (immediate) setLocked((l) => ({ ...l, [q.id]: true }));
  };

  const toggleFlag = () => {
    const q = sittingQuestions[current];
    if (!q) return;
    setFlags((f) => (f.includes(q.id) ? f.filter((x) => x !== q.id) : [...f, q.id]));
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (phase !== "sitting") return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
      const map: Record<string, number> = { "1": 0, "2": 1, "3": 2, "4": 3 };
      if (e.key in map) choose(map[e.key]);
      if (e.key === "ArrowLeft") setCurrent((c) => Math.max(0, c - 1));
      if (e.key === "ArrowRight") setCurrent((c) => Math.min(secs - 1, c + 1));
      if (e.key.toLowerCase() === "f") toggleFlag();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, current, sittingQuestions, locked]);

  const results = useMemo(() => {
    if (phase !== "results") return null;
    const qs = sittingQuestions;
    const correct = qs.filter((q) => answers[q.id] === q.answer).length;
    const wrong = qs.length - correct;
    const pct = qs.length ? Math.round((correct / qs.length) * 100) : 0;
    const bySection = SECTIONS.map((s) => {
      const sq = qs.filter((q) => q.section === s.id);
      const c = sq.filter((q) => answers[q.id] === q.answer).length;
      return { ...s, total: sq.length, correct: c };
    }).filter((s) => s.total > 0);
    const missed = qs.filter((q) => answers[q.id] !== q.answer);
    return { correct, wrong, pct, bySection, missed };
  }, [phase, sittingQuestions, answers]);

  const mmss = `${String(Math.floor(secondsLeft / 60)).padStart(2, "0")}:${String(secondsLeft % 60).padStart(2, "0")}`;

  // ─────────────────────────── SETUP ───────────────────────────
  if (phase === "setup") {
    return (
      <div className="rise">
        <header className="pt-7 pb-5 max-w-[900px]">
          <Eyebrow>Workbook · 145 printed questions · author’s key</Eyebrow>
          <h1 className="font-serif-app heading" style={{ fontSize: "clamp(33px, 3.2vw, 46px)", letterSpacing: "-2.2px", lineHeight: 1.05 }}>The Mock Sitting</h1>
          <p className="mt-2 text-[13px] secondary leading-6">Work through the exact MCQ sets of the workbook. Timed mode gives you 15 minutes; the printed answer keys are used as the ground truth, and every missed question points to the lesson that covers it.</p>
        </header>

        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-4">
          <div className="card p-6 sm:p-7">
            <div className="mono text-[9px] uppercase tracking-[0.2em] secondary">01 — Scope</div>
            <div className="grid sm:grid-cols-2 gap-2 mt-2">
              {([{ id: "all" as Scope, name: "Full course", short: "All four parts", count: 145, pages: "115–135" }, ...SECTIONS.map(s => ({ id: s.id as Scope, name: s.name, short: s.short, count: s.count, pages: s.pages }))]).map((s) => (
                <button
                  key={s.id}
                  onClick={() => setExamConfig({ ...examConfig, section: s.id })}
                  className="text-left border rounded-[6px] px-4 py-3 transition-all"
                  style={examConfig.section === s.id
                    ? { borderColor: "var(--label)", background: "var(--soft-2)", boxShadow: "inset 0 0 0 1px var(--label)" }
                    : { borderColor: "var(--border)", background: "#fff" }}
                  aria-pressed={examConfig.section === s.id}
                >
                  <div className="text-[12px] font-semibold heading leading-4">{s.name}</div>
                  <div className="mono text-[9px] uppercase tracking-[0.16em] secondary mt-1.5">{s.count} Q · pp. {s.pages}</div>
                </button>
              ))}
            </div>

            <div className="mono text-[9px] uppercase tracking-[0.2em] secondary mt-6">02 — Length</div>
            <div className="flex items-center gap-3 mt-2 w-fit">
              <div className="numbox flex items-center">
                <button onClick={() => setExamConfig({ ...examConfig, count: Math.max(1, Math.min(145, examConfig.count - 5)) })} aria-label="Five fewer questions"><Minus size={16} strokeWidth={1.65} /></button>
                <input
                  type="number" min={1} max={145} value={examConfig.count}
                  onChange={(e) => setExamConfig({ ...examConfig, count: Math.max(1, Math.min(145, Math.round(Number(e.target.value) || 1)))})}
                  aria-label="Number of questions"
                />
                <button onClick={() => setExamConfig({ ...examConfig, count: Math.min(145, examConfig.count + 5) })} aria-label="Five more questions"><Plus size={16} strokeWidth={1.65} /></button>
              </div>
              <span className="text-[12px] secondary">question{examConfig.count > 1 ? "s" : ""} drawn randomly per sitting</span>
            </div>

            <div className="mono text-[9px] uppercase tracking-[0.2em] secondary mt-6">03 — Mode</div>
            <div className="grid grid-cols-2 gap-2 mt-2 max-w-[460px]">
              <button className="card-flat h-[46px] flex items-center justify-center gap-2 text-[12px] font-semibold"
                style={examConfig.timed ? { borderColor: "var(--label)", background: "var(--soft-2)", boxShadow: "inset 0 0 0 1px var(--label)" } : {}}
                onClick={() => setExamConfig({ ...examConfig, timed: true })} aria-pressed={examConfig.timed}>
                <Timer size={15} strokeWidth={1.65} /> Timed · 15:00
              </button>
              <button className="card-flat h-[46px] flex items-center justify-center gap-2 text-[12px] font-semibold"
                style={!examConfig.timed ? { borderColor: "var(--label)", background: "var(--soft-2)", boxShadow: "inset 0 0 0 1px var(--label)" } : {}}
                onClick={() => setExamConfig({ ...examConfig, timed: false })} aria-pressed={!examConfig.timed}>
                <Zap size={15} strokeWidth={1.65} /> Untimed practice
              </button>
            </div>
            <label className="mt-3 flex items-center gap-2 text-[12.5px]" style={{ color: "var(--body)" }}>
              <input type="checkbox" className="accent-[#2D513C] h-4 w-4" checked={examConfig.immediate} onChange={(e) => setExamConfig({ ...examConfig, immediate: e.target.checked })} />
              Instant key reveal after each answer (turn off for a real sitting)
            </label>

            <button className="btn btn-primary w-full mt-6" onClick={startSitting}>
              Open the sitting <ArrowRight size={17} strokeWidth={1.65} />
            </button>
          </div>

          <div className="space-y-3">
            <div className="card p-5 warn-box !border !rounded-[9px]">
              <div className="mono text-[9px] uppercase tracking-[0.2em]">How marking works</div>
              <ul className="mt-2 text-[12px] leading-5 list-disc pl-4 space-y-1">
                <li>Answers are marked against the workbook’s <strong>printed answer keys</strong> — not live guessing, not an AI.</li>
                <li>Each missed question links to the lesson that explains it.</li>
                <li>The printed keys show the author’s checks; obey them, even where physiology debate exists.</li>
              </ul>
            </div>
            <div className="card p-5">
              <div className="mono text-[9px] uppercase tracking-[0.2em] secondary">Per-scope coverage</div>
              <div className="mt-3 space-y-2.5">
                {SECTIONS.map((s) => (
                  <div key={s.id} className="flex items-center justify-between gap-3">
                    <span className="text-[12px]" style={{ color: "var(--body)" }}>{s.short}</span>
                    <span className="mono text-[11px] secondary">{s.count} Q</span>
                  </div>
                ))}
                <div className="row-line pt-2 flex items-center justify-between">
                  <span className="text-[12px] font-semibold heading">Total</span>
                  <span className="mono text-[11px] heading">145 Q</span>
                </div>
              </div>
              <button className="btn btn-ghost w-full mt-4 !h-9 text-[12px]" onClick={() => navigate("keys")}>See the printed answer keys <ArrowRight size={14} strokeWidth={1.65} /></button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ─────────────────────────── RESULTS ───────────────────────────
  if (phase === "results" && results) {
    const ring = 2 * Math.PI * 54;
    return (
      <div className="rise">
        <header className="pt-7 pb-5 max-w-[900px]">
          <Eyebrow>Sitting complete · marked against the printed key</Eyebrow>
          <h1 className="font-serif-app heading" style={{ fontSize: "clamp(33px, 3.2vw, 46px)", letterSpacing: "-2.2px", lineHeight: 1.05 }}>Your score sheet</h1>
        </header>

        <div className="grid lg:grid-cols-[380px_1fr] gap-4">
          <div className="card p-6 sm:p-7 flex flex-col items-center text-center">
            <svg width="150" height="150" viewBox="0 0 150 150" role="img" aria-label={`Score ${results.pct}%`}>
              <circle cx="75" cy="75" r="54" fill="none" stroke="var(--divider)" strokeWidth="10" />
              <circle cx="75" cy="75" r="54" fill="none" stroke="var(--btn)" strokeWidth="10" strokeLinecap="round"
                strokeDasharray={ring} strokeDashoffset={ring * (1 - results.pct / 100)}
                transform="rotate(-90 75 75)" style={{ transition: "stroke-dashoffset .9s ease" }} />
              <text x="75" y="72" textAnchor="middle" fontFamily="Lora, serif" fontSize="34" fill="var(--heading)" letterSpacing="-1">{results.pct}%</text>
              <text x="75" y="96" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="var(--secondary)" letterSpacing="2">SCORE</text>
            </svg>
            <div className="font-serif-app text-[24px] heading mt-4">{results.correct} of {sittingQuestions.length} correct</div>
            <p className="secondary text-[12.5px] mt-1">{results.wrong} missed · scope: {scopeLabel(examConfig.section as Scope)}</p>
            <div className="w-full mt-5">
              {results.bySection.map((s) => (
                <div key={s.id} className="row-line py-2.5">
                  <div className="flex items-center justify-between text-[12px]">
                    <span style={{ color: "var(--body)" }}>{s.short}</span>
                    <span className="mono secondary text-[11px]">{s.correct}/{s.total}</span>
                  </div>
                  <div className="h-[5px] rounded-full mt-1.5 overflow-hidden" style={{ background: "var(--divider)" }}>
                    <div className="h-full" style={{ width: `${(s.correct / s.total) * 100}%`, background: "var(--btn)", transition: "width .6s ease" }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 mt-5 w-full">
              <button className="btn btn-primary flex-1" onClick={() => setPhase("setup")}><RotateCcw size={15} strokeWidth={1.65} /> Sit again</button>
              <button className="btn btn-outline flex-1" onClick={() => navigate("history")}><ListChecks size={15} strokeWidth={1.65} /> History</button>
              <button className="btn btn-outline flex-1" onClick={() => navigate("home")}><Home size={15} strokeWidth={1.65} /> Dashboard</button>
            </div>
          </div>

          <div className="card p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3 mb-3">
              <h3 className="font-serif-app text-[21px] heading flex items-center gap-2"><ListChecks size={17} strokeWidth={1.65} /> Review your misses</h3>
              <span className="mono text-[10px] uppercase tracking-[0.18em] secondary">{results.missed.length} to revisit</span>
            </div>
            {results.missed.length === 0 ? (
              <div className="panel-soft p-6 text-center">
                <AlarmClockCheck size={26} strokeWidth={1.5} className="mx-auto mb-2 label-text" />
                <div className="font-serif-app text-[20px] heading">A flawless sitting.</div>
                <p className="secondary text-[12px] mt-1">Every question matches the author’s printed key. Increase the length or pick another scope to keep sharpening.</p>
              </div>
            ) : (
              <div className="max-h-[520px] overflow-auto pr-1 space-y-2">
                {results.missed.map((q) => (
                  <div key={q.id} className="card-flat p-3.5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <div className="mono text-[9px] uppercase tracking-[0.18em] secondary">Q{q.id} · key ({letters[q.answer]}) · {lessonForPage(q.cite).title}</div>
                        <p className="text-[12.5px] leading-5 heading font-semibold mt-1">{q.q}</p>
                        <p className="text-[11.5px] mt-1" style={{ color: "var(--bad-text)" }}>Your answer: {answers[q.id] != null ? `(${letters[answers[q.id]]}) ${q.options[answers[q.id]]}` : "not answered"}</p>
                        <p className="text-[11.5px] mt-0.5" style={{ color: "var(--ok-text)" }}>Printed key: ({letters[q.answer]}) {q.options[q.answer]}</p>
                      </div>
                      <button className="btn btn-ghost !h-8 !w-8 !px-0 flex-none" title="Open the covering lesson" onClick={() => navigate("lessons", { sectionId: lessonForPage(q.cite).id })}><BookOpenCheck size={17} strokeWidth={1.65} /></button>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <div className="row-line mt-3 pt-3 text-[11px] secondary leading-5">
              Marked strictly against the key printed in the workbook (pp. 117, 125, 131 and 135). Flagging: <strong>{flags.length}</strong> marked for review during this sitting.
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ─────────────────────────── SITTING ───────────────────────────
  const q = sittingQuestions[current];
  const done = answeredCount;
  const total = sittingQuestions.length;

  return (
    <div className="rise">
      <header className="pt-6 pb-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <Eyebrow>Sitting · {scopeLabel(examConfig.section as Scope)} · {immediate ? "practice" : "exam"} mode</Eyebrow>
          <h1 className="font-serif-app heading" style={{ fontSize: "clamp(26px, 2.4vw, 34px)", letterSpacing: "-1.5px" }}>Question {current + 1} of {total}</h1>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          {timed && (
            <div className="panel-soft2 px-4 h-11 flex items-center gap-2 mono text-[17px]" aria-label="Time remaining" style={{ color: secondsLeft < 60 ? "var(--bad)" : "var(--heading)" }}>
              <Clock3 size={17} strokeWidth={1.65} /> {mmss}
            </div>
          )}
          <button className={`btn ${flags.includes(q?.id) ? "btn-primary" : "btn-outline"} !h-11`} onClick={toggleFlag} aria-pressed={flags.includes(q?.id)} title="Mark for review (F)">
            <Flag size={15} strokeWidth={1.65} /> Flag
          </button>
          <button className="btn btn-primary !h-11" onClick={() => setSubmitOpen(true)}><Send size={15} strokeWidth={1.65} /> Submit</button>
        </div>
      </header>

      <Segments total={total} done={done} activeIndex={current} />

      <div className="grid lg:grid-cols-[1fr_320px] gap-4 mt-4">
        {/* Question card */}
        <section className="card p-6 sm:p-8">
          <div className="mono text-[10px] uppercase tracking-[0.22em] label-text">Workbook Q{q?.id} · {scopeLabel(q?.section as Scope).toUpperCase()} · {q ? lessonForPage(q.cite).title : ""}</div>
          <h2 className="font-serif-app heading mt-3" style={{ fontSize: "clamp(21px, 2vw, 27px)", letterSpacing: "-0.8px", lineHeight: 1.3 }}>{q?.q}</h2>
          <div className="mt-6 space-y-2.5">
            {q?.options.map((opt, idx) => {
              const isSel = answers[q.id] === idx;
              const isCorrect = idx === q.answer;
              const isLocked = immediate && locked[q.id];
              let cls = "answer-btn";
              if (isLocked) {
                if (isCorrect) cls += " correct";
                else if (isSel) cls += " wrong";
              } else if (isSel) cls += " selected";
              return (
                <button key={idx} className={cls} onClick={() => choose(idx)} disabled={!!isLocked}>
                  <span className="key">{letters[idx]}</span>
                  <span className="leading-5">{opt}</span>
                  {isLocked && isCorrect && <Check size={16} strokeWidth={1.65} className="ml-auto flex-none" />}
                  {isLocked && isSel && !isCorrect && <X size={16} strokeWidth={1.65} className="ml-auto flex-none" />}
                </button>
              );
            })}
          </div>
          {immediate && locked[q?.id] && (
            <div className="ok-box px-4 py-3 mt-4 text-[12px] leading-5 flex items-start gap-2">
              <Check size={15} strokeWidth={1.65} className="mt-0.5 flex-none" />
              <span><strong>Printed key: ({letters[q.answer]}).</strong> {q.options[q.answer]} — explained in “{lessonForPage(q.cite).title}”.</span>
            </div>
          )}
          <div className="flex items-center justify-between mt-7 pt-5 border-t hairline">
            <button className="btn btn-ghost" onClick={() => setCurrent((c) => Math.max(0, c - 1))} disabled={current === 0}><ChevronLeft size={17} strokeWidth={1.65} /> Previous</button>
            <span className="mono text-[10px] uppercase tracking-[0.2em] secondary">{done} / {total} answered</span>
            {current < total - 1
              ? <button className="btn btn-outline" onClick={() => setCurrent((c) => c + 1)}>Next <ChevronRight size={17} strokeWidth={1.65} /></button>
              : <button className="btn btn-primary" onClick={() => setSubmitOpen(true)}>Finish <Send size={15} strokeWidth={1.65} /></button>}
          </div>
        </section>

        {/* Navigator */}
        <aside className="card p-5 h-fit lg:sticky lg:top-6">
          <div className="mono text-[9px] uppercase tracking-[0.2em] secondary">Question map</div>
          <div className="grid grid-cols-8 sm:grid-cols-10 lg:grid-cols-5 gap-1.5 mt-3">
            {sittingQuestions.map((item, idx) => {
              const a = answers[item.id];
              const isCur = idx === current;
              const isFlagged = flags.includes(item.id);
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrent(idx)}
                  className="h-9 rounded-[4px] mono text-[11px] flex items-center justify-center relative transition-colors"
                  style={{
                    background: isCur ? "var(--btn)" : a != null ? "var(--soft-2)" : "transparent",
                    color: isCur ? "#fff" : "var(--heading)",
                    border: `1px solid ${isCur ? "var(--btn)" : a != null ? "var(--label)" : "var(--border)"}`,
                  }}
                  aria-label={`Question ${idx + 1}${a != null ? ", answered" : ""}${isFlagged ? ", flagged" : ""}`}
                >
                  {idx + 1}
                  {isFlagged && <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full" style={{ background: "var(--warn-text)" }} />}
                </button>
              );
            })}
          </div>
          <div className="mt-4 text-[11px] secondary leading-5">
            <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-[3px] inline-block" style={{ background: "var(--soft-2)", border: "1px solid var(--label)" }} /> Answered · {done}</div>
            <div className="flex items-center gap-2 mt-1"><span className="w-1.5 h-1.5 rounded-full inline-block" style={{ background: "var(--warn-text)" }} /> Flagged for review · {flags.length}</div>
            <div className="flex items-center gap-2 mt-1"><span className="w-3 h-3 rounded-[3px] inline-block border" style={{ borderColor: "var(--border)" }} /> Unanswered · {total - done}</div>
          </div>
          <div className="row-line mt-4 pt-3 text-[11px] secondary leading-5">
            Keys tally exactly to the printed tables — see <button className="underline underline-offset-2 hover:text-[var(--heading)]" onClick={() => navigate("keys")}>Printed answer keys</button>.
          </div>
        </aside>
      </div>

      {/* Submit confirmation */}
      {submitOpen && (
        <Modal title="Submit the sitting?" onClose={() => setSubmitOpen(false)}>
          <div className="flex items-start gap-3">
            <CircleAlert size={22} strokeWidth={1.6} className="label-text mt-0.5 flex-none" />
            <div className="text-[13px] leading-6" style={{ color: "var(--body)" }}>
              <p><strong>{answeredCount} of {total}</strong> questions answered.{flags.length > 0 ? ` ${flags.length} flagged for review.` : ""} Unanswered questions are marked wrong, exactly as in the workbook’s own keys.</p>
              <div className="flex flex-wrap gap-2 mt-4">
                <button className="btn btn-primary" onClick={() => { setSubmitOpen(false); finishSitting(); }}><Send size={15} strokeWidth={1.65} /> Submit & mark</button>
                <button className="btn btn-outline" onClick={() => setSubmitOpen(false)}>Keep working</button>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
