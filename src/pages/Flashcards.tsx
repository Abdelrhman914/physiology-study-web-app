import { useEffect, useMemo, useState } from "react";
import {
  FlameKindling, RotateCcw, Shuffle, ChevronLeft, ChevronRight, Check,
  BookOpenCheck, AlertCircle, ListChecks, Undo2, ExternalLink, Sparkles,
} from "lucide-react";
import { useApp } from "../lib/store";
import { Eyebrow, Segments } from "../components/ui";
import { FLASHCARDS, type Flashcard } from "../data/study";
import { lessonForPage } from "../data/lessons";

const CHAPTER_FILTERS = [
  { id: "all", label: "All 66" }, { id: "intro", label: "Introduction" }, { id: "nerve", label: "Nerve" },
  { id: "muscle", label: "Muscle" }, { id: "ans", label: "Autonomic NS" }, { id: "blood", label: "Blood" },
];

export default function Flashcards() {
  const { navigate, toast } = useApp();
  const [chapter, setChapter] = useState("all");
  const [shuffle, setShuffle] = useState(true);
  const [orderSeed, setOrderSeed] = useState(1);
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [onlyUnknown, setOnlyUnknown] = useState(false);

  const [known, setKnown] = useState<string[]>(() => {
    try { return JSON.parse(window.localStorage.getItem("phys-atlas-known") ?? "[]"); } catch { return []; }
  });
  useEffect(() => {
    try { window.localStorage.setItem("phys-atlas-known", JSON.stringify(known)); } catch { /* noop */ }
  }, [known]);

  const deck = useMemo(() => {
    const base = FLASHCARDS.filter((c) => chapter === "all" || c.chapter === chapter);
    const unk = onlyUnknown ? base.filter((c) => !known.includes(c.id)) : base;
    const arr = [...unk];
    if (shuffle) {
      let s = orderSeed;
      const rand = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
      for (let j = arr.length - 1; j > 0; j--) {
        const k = Math.floor(rand() * (j + 1));
        [arr[j], arr[k]] = [arr[k], arr[j]];
      }
    }
    return arr;
  }, [chapter, onlyUnknown, known, shuffle, orderSeed]);

  useEffect(() => { setI(0); setFlipped(false); }, [chapter, onlyUnknown, shuffle, orderSeed]);

  const card: Flashcard | undefined = deck[Math.min(i, Math.max(0, deck.length - 1))];
  const knownInChapter = useMemo(() => FLASHCARDS.filter((c) => (chapter === "all" || c.chapter === chapter) && known.includes(c.id)).length, [chapter, known]);
  const totalInChapter = useMemo(() => FLASHCARDS.filter((c) => chapter === "all" || c.chapter === chapter).length, [chapter]);
  const answered = card ? known.includes(card.id) : false;

  const mark = (val: boolean) => {
    if (!card) return;
    setKnown((prev) => (val ? (prev.includes(card.id) ? prev : [...prev, card.id]) : prev.filter((x) => x !== card.id)));
    setFlipped(false);
    setTimeout(() => setI((v) => Math.min(v + 1, deck.length - 1)), 60);
  };

  const go = (dir: 1 | -1) => { setFlipped(false); setI((v) => (v + dir + deck.length) % Math.max(1, deck.length)); };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "SELECT") return;
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); setFlipped((v) => !v); }
      if (e.key === "1") mark(false);
      if (e.key === "2") mark(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deck.length, card?.id, flipped]);

  const doneAll = totalInChapter > 0 && knownInChapter === totalInChapter;

  return (
    <div className="rise">
      <header className="pt-7 pb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>Active recall · built from the source text</Eyebrow>
          <h1 className="font-serif-app heading" style={{ fontSize: "clamp(33px, 3.2vw, 46px)", letterSpacing: "-2.2px", lineHeight: 1.05 }}>The Flashdeck</h1>
          <p className="mt-2 text-[13px] secondary max-w-[560px]">66 prompts drawn from the booklet’s own wording — each linked to the lesson that explains it. Flip, grade yourself, and flag the ones you miss.</p>
        </div>
        <div className="flex items-center gap-2">
          <button className={`chip ${onlyUnknown ? "on" : ""}`} onClick={() => setOnlyUnknown((v) => !v)} aria-pressed={onlyUnknown}>
            <AlertCircle size={13} strokeWidth={1.65} /> Unlearned only
          </button>
          <button className="chip" onClick={() => setShuffle((v) => !v)} aria-pressed={shuffle}>
            <Shuffle size={13} strokeWidth={1.65} /> {shuffle ? "Shuffle on" : "Shuffle off"}
          </button>
          <button className="btn btn-outline !h-9" onClick={() => setOrderSeed((s) => s + 1)} title="Re-deal the deck"><RotateCcw size={15} strokeWidth={1.65} /> Re-deal</button>
        </div>
      </header>

      <div className="flex items-center gap-2 flex-wrap mb-4">
        {CHAPTER_FILTERS.map((c) => (
          <button key={c.id} className={`chip ${chapter === c.id ? "on" : ""}`} onClick={() => setChapter(c.id)}>{c.label}</button>
        ))}
        <button
          className="chip ml-auto"
          onClick={() => { setKnown([]); toast("Deck progress cleared"); }}
          title="Reset known / still learning marks"
        >
          <Undo2 size={12} strokeWidth={1.65} /> Reset marks
        </button>
      </div>

      {/* Progress */}
      <div className="card px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
        <div className="flex items-center gap-3 flex-none">
          <div className="panel-soft2 w-10 h-10 flex items-center justify-center" style={{ borderRadius: 6 }}>
            <FlameKindling size={18} strokeWidth={1.65} />
          </div>
          <div>
            <div className="mono text-[9px] uppercase tracking-[0.18em] secondary">Mastered</div>
            <div className="font-serif-app text-[22px] heading leading-6">{knownInChapter}<span className="secondary text-[15px]"> / {totalInChapter}</span></div>
          </div>
        </div>
        <div className="flex-1"><Segments total={Math.min(totalInChapter, 60)} done={Math.round((knownInChapter / Math.max(1, totalInChapter)) * 60)} /></div>
        {doneAll && (
          <div className="flex items-center gap-2 text-[12px] font-semibold" style={{ color: "var(--ok-text)" }}>
            <Sparkles size={15} strokeWidth={1.65} /> Chapter mastered
          </div>
        )}
      </div>

      {/* Card */}
      {deck.length === 0 ? (
        <div className="card p-10 text-center">
          <BookOpenCheck size={30} strokeWidth={1.4} className="mx-auto label-text mb-3" />
          <div className="font-serif-app text-[24px] heading">Nothing left in this filtered deck.</div>
          <p className="secondary text-[13px] mt-2">Every card here is marked as known — reset your marks or switch “Unlearned only” off.</p>
          <button className="btn btn-primary mt-5" onClick={() => { setKnown([]); }}><Undo2 size={15} strokeWidth={1.65} /> Reset deck progress</button>
        </div>
      ) : (
        <div className="grid lg:grid-cols-[1fr_340px] gap-4">
          <div>
            <div
              className="flash-scene select-none cursor-pointer h-[380px] sm:h-[440px]"
              onClick={() => setFlipped((v) => !v)}
              role="button"
              aria-label="Flip flashcard"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); setFlipped((v) => !v); } }}
            >
              <div className={`flash-inner ${flipped ? "flipped" : ""}`}>
                {/* Front */}
                <div className="flash-face card dot-grid items-center justify-center text-center px-6 sm:px-12">
                  <div className="mono text-[9px] uppercase tracking-[0.22em] label-text">PROMPT · CARD {i + 1} / {deck.length}</div>
                  <div className="font-serif-app heading mt-4" style={{ fontSize: "clamp(22px, 2.4vw, 32px)", letterSpacing: "-1px", lineHeight: 1.25 }}>{card?.front}</div>
                  <div className="mono text-[9px] uppercase tracking-[0.2em] secondary mt-6">Click the card — or press Space — to reveal</div>
                </div>
                {/* Back */}
                <div className="flash-face flash-back card items-center justify-center text-center px-6 sm:px-12" style={{ background: "var(--soft-1)" }}>
                  <div className="mono text-[9px] uppercase tracking-[0.22em] label-text">ANSWER</div>
                  <div className="mt-4 text-[16px] sm:text-[17px] leading-7 heading max-w-[640px]">{card?.back}</div>
                  <button
                    className="mono text-[9px] uppercase tracking-[0.2em] label-text mt-6 inline-flex items-center gap-1.5 hover:underline"
                    onClick={(e) => { e.stopPropagation(); if (card) navigate("lessons", { sectionId: lessonForPage(card.page).id }); }}
                  >
                    <ExternalLink size={11} strokeWidth={1.65} /> Open the lesson: {card ? lessonForPage(card.page).title : ""}
                  </button>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between mt-3 gap-3">
              <button className="btn btn-ghost" onClick={() => go(-1)}><ChevronLeft size={17} strokeWidth={1.65} /> Prev</button>
              <div className="flex items-center gap-2">
                <button className="btn btn-outline" onClick={() => mark(false)} aria-pressed={!answered}>Still learning <span className="mono text-[10px] secondary">1</span></button>
                <button className="btn btn-primary" onClick={() => mark(true)} aria-pressed={answered}><Check size={15} strokeWidth={1.65} /> Got it <span className="mono text-[10px] opacity-70">2</span></button>
              </div>
              <button className="btn btn-ghost" onClick={() => go(1)}>Next <ChevronRight size={17} strokeWidth={1.65} /></button>
            </div>
          </div>

          {/* Side panel: the ground truth */}
          <aside className="card p-5 h-fit">
            <div className="mono text-[9px] uppercase tracking-[0.2em] label-text flex items-center gap-2"><ListChecks size={13} strokeWidth={1.65} /> Ground truth</div>
            <div className="mt-3 space-y-3">
              <div className="row-line pt-3">
                <div className="mono text-[9px] uppercase tracking-[0.18em] secondary">Chapter</div>
                <div className="text-[13px] heading font-semibold mt-0.5 capitalize">{card?.chapter === "ans" ? "Autonomic NS" : card?.chapter}</div>
              </div>
              <div className="row-line pt-3">
                <div className="mono text-[9px] uppercase tracking-[0.18em] secondary">Explained in</div>
                <div className="text-[13px] heading font-semibold mt-0.5">{card ? lessonForPage(card.page).title : ""}</div>
              </div>
              <div className="row-line pt-3 text-[12px] leading-5" style={{ color: "var(--body)" }}>
                Answers are paraphrased from the booklet’s own wording — open the lesson to read the full explanation around this point.
              </div>
            </div>
            <button className="btn btn-outline w-full mt-4" onClick={() => card && navigate("lessons", { sectionId: lessonForPage(card.page).id })}>Open the lesson</button>
          </aside>
        </div>
      )}
    </div>
  );
}
