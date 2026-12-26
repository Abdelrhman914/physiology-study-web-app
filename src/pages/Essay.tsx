import { useMemo, useState } from "react";
import {
  ChevronDown, ChevronUp, Check, BookOpen, Printer, PenLine, Clock3, Target, ArrowUpRight, Eye,
} from "lucide-react";
import { useApp } from "../lib/store";
import { Eyebrow, Segments } from "../components/ui";
import { ESSAYS } from "../data/essays";
import { CHAPTERS, chapterName, lessonById, type ChapterId } from "../data/lessons";

const ESSAY_LESSON: Record<string, string> = {
  "es-01": "intro-cell", "es-02": "intro-transport", "es-03": "intro-fluids", "es-04": "intro-pump",
  "es-05": "nerve-rmp", "es-06": "nerve-ap", "es-07": "nerve-refractory", "es-08": "nerve-conduction",
  "es-09": "nerve-nmj", "es-10": "nerve-nmj-drugs", "es-11": "muscle-crossbridge", "es-12": "muscle-contraction",
  "es-13": "ans-parasymp", "es-14": "ans-transmission", "es-15": "ans-symp-head",
  "es-16": "blood-proteins", "es-17": "blood-b12-iron", "es-18": "blood-hemostasis", "es-19": "blood-anemia",
};
const CHAPTER_ESSAY_LESSON: Record<ChapterId, string> = {
  intro: "intro-cell",
  nerve: "nerve-neuron",
  muscle: "muscle-overview",
  ans: "ans-organization",
  blood: "blood-plasma",
};

export default function Essay() {
  const { essaysDone, toggleEssayDone, navigate, toast } = useApp();
  const [chapter, setChapter] = useState<"all" | ChapterId>("all");
  const [bank, setBank] = useState<"all" | "doctor">("all");
  const [open, setOpen] = useState<string[]>([]);

  const list = useMemo(() => ESSAYS.filter((e) =>
    (chapter === "all" || e.chapter === chapter) &&
    (bank === "all" || e.label === "Doctor's essay questions")
  ), [chapter, bank]);
  const doneInList = list.filter((e) => essaysDone.includes(e.id)).length;
  const totalMinutes = list.reduce((a, e) => a + e.minutes, 0);

  const toggleOpen = (id: string) =>
    setOpen((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]));

  const mark = (id: string) => {
    const was = essaysDone.includes(id);
    toggleEssayDone(id);
    toast(was ? "Unmarked — back on the practice list" : "Marked as answered — well done");
  };

  return (
    <div className="rise">
      <header className="pt-7 pb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>Essay &amp; short-answer bank · {ESSAYS.length} prompts · model answers written from the lessons</Eyebrow>
          <h1 className="font-serif-app heading" style={{ fontSize: "clamp(33px, 3.2vw, 46px)", letterSpacing: "-2.2px", lineHeight: 1.05 }}>Essay Questions</h1>
          <p className="mt-2 text-[13px] secondary max-w-[640px]">
            The long-form questions your exams love: write your answer first, then reveal the model answer and mark yourself. Every model answer is composed from the lesson text — the booklet has no printed essay key.
          </p>
        </div>
        <button className="btn btn-outline !h-10" onClick={() => window.print()}><Printer size={16} strokeWidth={1.65} /> Print the bank</button>
      </header>

      <div className="card px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
        <div className="flex items-center gap-3 flex-none">
          <div className="panel-soft2 w-10 h-10 flex items-center justify-center" style={{ borderRadius: 6 }}>
            <Target size={18} strokeWidth={1.65} />
          </div>
          <div>
            <div className="mono text-[9px] uppercase tracking-[0.18em] secondary">Answered</div>
            <div className="font-serif-app text-[22px] heading leading-6">{doneInList}<span className="secondary text-[15px]"> / {list.length}</span></div>
          </div>
        </div>
        <div className="flex-1"><Segments total={Math.min(list.length, 30)} done={Math.round((doneInList / Math.max(1, list.length)) * Math.min(list.length, 30))} /></div>
        <div className="mono text-[10px] uppercase tracking-[0.16em] secondary flex items-center gap-1.5 flex-none"><Clock3 size={13} strokeWidth={1.65} /> about {totalMinutes} min of writing</div>
      </div>

      <div className="flex items-center gap-2 flex-wrap mb-4">
        <button className={`chip ${chapter === "all" ? "on" : ""}`} onClick={() => setChapter("all")}>All chapters</button>
        {CHAPTERS.map((c) => (
          <button key={c.id} className={`chip ${chapter === c.id ? "on" : ""}`} onClick={() => setChapter(c.id)}>{c.name}</button>
        ))}
        <button className={`chip ${bank === "doctor" ? "on" : ""}`} onClick={() => setBank(bank === "doctor" ? "all" : "doctor")}>
          Doctor&apos;s essay questions
        </button>
        <button className="chip ml-auto" onClick={() => setOpen(open.length ? [] : list.map((e) => e.id))}>
          {open.length ? <ChevronUp size={13} strokeWidth={1.65} /> : <ChevronDown size={13} strokeWidth={1.65} />}
          {open.length ? "Hide all model answers" : "Reveal all model answers"}
        </button>
      </div>

      <div className="space-y-3 mb-10">
        {list.map((e) => {
          const isOpen = open.includes(e.id);
          const done = essaysDone.includes(e.id);
          const lesson = lessonById(e.sourceLessonId ?? ESSAY_LESSON[e.id] ?? CHAPTER_ESSAY_LESSON[e.chapter]);
          return (
            <article key={e.id} className="card overflow-hidden" style={done ? { borderColor: "var(--label)" } : {}}>
              <div className="p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  <span className="mono text-[10px] uppercase tracking-[0.2em] label-text">ESSAY {String(ESSAYS.findIndex((x) => x.id === e.id) + 1).padStart(2, "0")} / {ESSAYS.length}</span>
                  <span className="mono text-[9px] uppercase tracking-[0.16em] secondary">· {chapterName(e.chapter)}</span>
                  <span className="mono text-[9px] uppercase tracking-[0.16em] secondary flex items-center gap-1"><Clock3 size={11} strokeWidth={1.65} /> {e.minutes} min</span>
                  {e.label && <span className="mono text-[9px] uppercase tracking-[0.16em] px-2 py-1 rounded-[4px]" style={{ background: "var(--label-soft, var(--soft-2))", color: "var(--label)" }}>{e.label}</span>}
                  {done && <span className="mono text-[9px] uppercase tracking-[0.16em] inline-flex items-center gap-1" style={{ color: "var(--ok-text)" }}><Check size={11} strokeWidth={2} /> Answered</span>}
                </div>
                <h2 className="font-serif-app heading mt-2.5" style={{ fontSize: "clamp(19px, 1.8vw, 25px)", letterSpacing: "-0.6px", lineHeight: 1.35 }}>
                  {e.q}
                </h2>

                <div className="flex flex-wrap items-center gap-2 mt-4">
                  <button className={`btn ${isOpen ? "btn-outline" : "btn-primary"} !h-10`} onClick={() => toggleOpen(e.id)} aria-expanded={isOpen}>
                    {isOpen ? <ChevronUp size={16} strokeWidth={1.65} /> : <Eye size={16} strokeWidth={1.65} />}
                    {isOpen ? "Hide model answer" : "Reveal model answer"}
                  </button>
                  <button className={`btn ${done ? "btn-primary" : "btn-outline"} !h-10`} onClick={() => mark(e.id)} aria-pressed={done}>
                    <Check size={15} strokeWidth={1.65} /> {done ? "Marked as answered" : "I can write this"}
                  </button>
                  {lesson && (
                    <button className="btn btn-ghost !h-10" onClick={() => navigate("lessons", { sectionId: lesson.id })}>
                      <BookOpen size={15} strokeWidth={1.65} /> Read “{lesson.title}” <ArrowUpRight size={13} strokeWidth={1.65} />
                    </button>
                  )}
                </div>
                {e.sourceLocation && (
                  <p className="mono text-[9px] uppercase tracking-[0.12em] secondary mt-3">
                    Source in the site: {e.sourceLocation}
                  </p>
                )}
              </div>

              {isOpen && (
                <div className="px-5 sm:px-6 py-5 border-t hairline" style={{ background: "var(--soft-1)" }}>
                  <div className="mono text-[9px] uppercase tracking-[0.2em] label-text flex items-center gap-2 mb-3">
                    <PenLine size={12} strokeWidth={1.65} /> Model answer · key points to hit
                  </div>
                  <ol className="space-y-2.5">
                    {e.points.map((pt, k) => (
                      <li key={k} className="flex items-start gap-3">
                        <span className="mono text-[10px] flex-none mt-[3px] w-7 h-5 rounded-[3px] flex items-center justify-center" style={{ background: "var(--card)", border: "1px solid var(--border)", color: "var(--label)" }}>{String(k + 1).padStart(2, "0")}</span>
                        <span className="text-[13px] leading-[1.7]" style={{ color: "var(--body)" }}>{pt}</span>
                      </li>
                    ))}
                  </ol>
                  <p className="mono text-[9px] uppercase tracking-[0.16em] secondary mt-4">
                    Model answer composed from the lessons — not a printed key.
                  </p>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <div className="warn-box px-5 py-4 text-[12px] leading-6 mb-10">
        <strong>How to use this bank.</strong> Give each prompt {list.length ? `${Math.min(...list.map((e) => e.minutes))}–${Math.max(...list.map((e) => e.minutes))}` : "5–8"} minutes of closed-book writing, then reveal the key points and tick off what you actually mentioned. The “Answered” count is saved in this browser only.
      </div>
    </div>
  );
}
