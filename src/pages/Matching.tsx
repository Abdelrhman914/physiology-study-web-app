import { useEffect, useMemo, useState } from "react";
import { Check, RotateCcw, X, BookOpen, Puzzle, GripVertical, CornerDownLeft } from "lucide-react";
import { useApp } from "../lib/store";
import { Eyebrow, Segments } from "../components/ui";
import { MATCH_SETS, type MatchSet } from "../data/study";
import { lessonById, LESSONS } from "../data/lessons";

const MATCH_LESSON: Record<MatchSet, string> = {
  A: "nerve-ap-ionic",
  B: "ans-symp-head",
  C: "blood-hemostasis",
  D: "nerve-fibers",
  E: "blood-proteins",
  F: "blood-hemostasis",
  G: "muscle-contraction",
  H: "intro-fluids",
  I: "ans-receptors",
};

export default function Matching() {
  const { navigate, toast, bookmarks, toggleBookmark } = useApp();
  const [setId, setSetId] = useState<MatchSet>("A");
  const [placed, setPlaced] = useState<Record<number, string>>({});
  const [selected, setSelected] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [hover, setHover] = useState<number | "bank" | null>(null);

  const set = useMemo(() => MATCH_SETS.find((s) => s.id === setId)!, [setId]);

  useEffect(() => { setPlaced({}); setSelected(null); setChecked(false); setHover(null); }, [setId]);

  const usedOptions = useMemo(() => new Set(Object.values(placed)), [placed]);
  const bank = set.options.filter((o) => !usedOptions.has(o));
  const allPlaced = set.items.every((it) => placed[it.id] != null);
  const correctCount = set.items.filter((it) => placed[it.id] === it.answer).length;

  const place = (option: string, itemId: number) => {
    if (checked) return;
    setPlaced((prev) => {
      const next: Record<number, string> = {};
      // one-to-one matching: remove this option wherever else it was placed
      for (const [k, v] of Object.entries(prev)) if (v !== option) next[Number(k)] = v;
      next[itemId] = option;
      return next;
    });
    setSelected(null);
    setHover(null);
  };
  const unplace = (itemId: number) => {
    if (checked) return;
    setPlaced((prev) => {
      const next = { ...prev };
      delete next[itemId];
      return next;
    });
  };
  const unplaceOption = (option: string) => {
    if (checked) return;
    setPlaced((prev) => {
      const next: Record<number, string> = {};
      for (const [k, v] of Object.entries(prev)) if (v !== option) next[Number(k)] = v;
      return next;
    });
  };

  const onChipClick = (option: string) => {
    if (checked) return;
    setSelected((s) => (s === option ? null : option));
  };
  const onSlotClick = (itemId: number) => {
    if (checked) return;
    if (selected) place(selected, itemId);
    else if (placed[itemId] != null) unplace(itemId);
  };

  const check = () => {
    setChecked(true);
    toast(`Set ${set.id}: ${correctCount} of ${set.items.length} matches correct`);
  };
  const retry = () => { setChecked(false); setSelected(null); };
  const reset = () => { setPlaced({}); setSelected(null); setChecked(false); };

  const lesson = lessonById(MATCH_LESSON[setId]) ?? LESSONS[0];
  const lessonKey = `lesson-${lesson.id}`;
  const flagged = bookmarks.includes(lessonKey);

  return (
    <div className="rise">
      <header className="pt-7 pb-5 max-w-[960px]">
        <Eyebrow>Practice · 3 printed sets + 6 review sets</Eyebrow>
        <h1 className="font-serif-app heading" style={{ fontSize: "clamp(33px, 3.2vw, 46px)", letterSpacing: "-2.2px", lineHeight: 1.05 }}>The Matching Desk</h1>
        <p className="mt-2 text-[13px] secondary leading-6">The first three sets are printed workbook questions; six more review sets were added from the archived study material. Drag a letter from the bank into a row — or tap a letter, then tap the row — and check when every row is filled.</p>
      </header>

      <div className="flex items-center gap-2 flex-wrap mb-4">
        {MATCH_SETS.map((s) => (
          <button key={s.id} className={`chip ${setId === s.id ? "on" : ""} !h-[36px] !text-[12px]`} onClick={() => setSetId(s.id)} aria-pressed={setId === s.id}>
            <Puzzle size={13} strokeWidth={1.65} /> Set {s.id}
          </button>
        ))}
        <div className="ml-auto flex items-center gap-2">
          <span className="mono text-[10px] uppercase tracking-[0.18em] secondary">{checked ? `${correctCount}/${set.items.length} correct` : `${Object.keys(placed).length}/${set.items.length} placed`}</span>
          {checked
            ? <button className="btn btn-outline !h-9" onClick={retry}><CornerDownLeft size={15} strokeWidth={1.65} /> Try again</button>
            : <button className="btn btn-primary !h-9" onClick={check} disabled={!allPlaced} title={allPlaced ? "Mark the set" : "Place all five letters first"}><Check size={15} strokeWidth={1.65} /> Check</button>}
          <button className="btn btn-ghost !h-9" onClick={reset} title="Clear your placements"><RotateCcw size={15} strokeWidth={1.65} /> Reset</button>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_360px] gap-4">
        <div className="card p-5 sm:p-6">
          <div className="mono text-[9px] uppercase tracking-[0.2em] label-text">{set.title}</div>

          {/* Option bank */}
          <div
            className="mt-4 rounded-[8px] border border-dashed p-3 transition-colors"
            style={{
              borderColor: hover === "bank" ? "var(--label)" : "var(--border)",
              background: hover === "bank" ? "var(--soft-2)" : "var(--soft-1)",
            }}
            onDragOver={(e) => { if (!checked) { e.preventDefault(); setHover("bank"); } }}
            onDragLeave={() => setHover((h) => (h === "bank" ? null : h))}
            onDrop={(e) => {
              e.preventDefault();
              const opt = e.dataTransfer.getData("text/plain");
              if (opt) unplaceOption(opt);
              setHover(null);
            }}
            aria-label="Option bank — drag a letter back here to remove it"
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="mono text-[9px] uppercase tracking-[0.18em] secondary">Option bank {selected ? "· now tap a row" : "· drag or tap a letter"}</span>
              <span className="mono text-[9px] uppercase tracking-[0.18em] secondary">{bank.length} left</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {set.optionLabels.map((label, i) => {
                const opt = set.options[i];
                const inBank = bank.includes(opt);
                const isSel = selected === opt;
                if (!inBank) return null;
                return (
                  <button
                    key={opt}
                    draggable={!checked}
                    onDragStart={(e) => { e.dataTransfer.setData("text/plain", opt); e.dataTransfer.effectAllowed = "move"; setSelected(null); }}
                    onClick={() => onChipClick(opt)}
                    className={`chip !h-[38px] !text-[12px] select-none cursor-grab active:cursor-grabbing ${isSel ? "on" : ""}`}
                    style={{ opacity: checked ? 0.6 : 1 }}
                    aria-pressed={isSel}
                    aria-label={`Option ${label}`}
                    disabled={checked}
                  >
                    <GripVertical size={13} strokeWidth={1.65} className="secondary" />
                    {label}
                  </button>
                );
              })}
              {bank.length === 0 && (
                <span className="text-[12px] secondary py-2">All five letters are placed — drag one back here to free it.</span>
              )}
            </div>
          </div>

          {/* Rows */}
          <div className="mt-4 space-y-3">
            {set.items.map((item, i) => {
              const picked = placed[item.id];
              const right = picked === item.answer;
              const isHover = hover === item.id;
              const borderCol = isHover && !checked ? "var(--label)"
                : checked ? (right ? "#BCD2B0" : "#E2C7B6") : picked ? "var(--label)" : "var(--border)";
              const bg = isHover && !checked ? "var(--soft-2)"
                : checked ? (right ? "var(--ok-bg)" : "var(--bad-bg)") : picked ? "var(--soft-1)" : "#fff";
              return (
                <div
                  key={item.id}
                  className="rounded-[8px] border p-3 transition-colors flex flex-col sm:flex-row sm:items-center gap-3"
                  style={{ borderColor: borderCol, background: bg }}
                  onDragOver={(e) => { if (!checked) { e.preventDefault(); setHover(item.id); } }}
                  onDragLeave={() => setHover((h) => (h === item.id ? null : h))}
                  onDrop={(e) => {
                    e.preventDefault();
                    const opt = e.dataTransfer.getData("text/plain");
                    if (opt) place(opt, item.id);
                    setHover(null);
                  }}
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <span className="mono text-[11px] w-6 text-center flex-none" style={{ color: "var(--secondary)" }}>{String(i + 1).padStart(2, "0")}</span>
                    <p className="text-[13px] leading-5 heading font-medium">{item.text}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-none">
                    <button
                      onClick={() => onSlotClick(item.id)}
                      draggable={!!picked && !checked}
                      onDragStart={(e) => { if (picked) { e.dataTransfer.setData("text/plain", picked); e.dataTransfer.effectAllowed = "move"; } }}
                      disabled={checked}
                      className="h-[38px] min-w-[190px] sm:min-w-[210px] px-3 rounded-[5px] border text-[12px] flex items-center justify-between gap-3 transition-colors cursor-pointer"
                      style={{
                        borderColor: picked ? "var(--label)" : "var(--border)",
                        background: picked ? "#fff" : "var(--soft-1)",
                        color: picked ? "var(--heading)" : "var(--secondary)",
                        fontFamily: picked ? "DM Sans, sans-serif" : "JetBrains Mono, monospace",
                        cursor: checked ? "default" : picked ? "grab" : "pointer",
                      }}
                      aria-label={picked ? `Row ${i + 1} holds letter ${picked}. Click or press Enter to remove it.` : `Empty slot for row ${i + 1}. Click to place the selected letter.`}
                      title={checked ? undefined : picked ? "Drag back to the bank, or click to remove" : selected ? "Click to place the selected letter" : "Drag a letter here, or select one first"}
                    >
                      {picked ? (
                        <>
                          <span className="mono text-[11px] label-text">{set.optionLabels[set.options.indexOf(picked)]}</span>
                          {!checked && <GripVertical size={13} strokeWidth={1.65} className="secondary flex-none" />}
                        </>
                      ) : (
                        <span className="mono text-[9px] uppercase tracking-[0.16em]">drop or tap to place</span>
                      )}
                    </button>
                    {checked && (right
                      ? <Check size={18} strokeWidth={1.8} style={{ color: "var(--ok)" }} />
                      : <X size={18} strokeWidth={1.8} style={{ color: "var(--bad)" }} />)}
                  </div>
                  {checked && !right && (
                    <div className="sm:basis-full mono text-[10px] uppercase tracking-[0.14em]" style={{ color: "var(--ok-text)" }}>
                      Correct letter: {item.answer} — {set.optionLabels[set.options.indexOf(item.answer)].replace(/^[a-z] — /, "")}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-4">
            <Segments total={set.items.length} done={checked ? correctCount : Object.keys(placed).length} />
            <p className="mono text-[9px] uppercase tracking-[0.18em] secondary mt-2">
              {checked ? "Marked against the printed answers" : allPlaced ? "All placed — press Check" : "Answers stay hidden until you press Check"}
            </p>
          </div>
        </div>

        <aside className="card p-5 h-fit">
          <div className="mono text-[9px] uppercase tracking-[0.2em] label-text">Match bank</div>
          <div className="mt-3 space-y-2">
            {set.columns.map(([letter, text]) => (
              <div key={letter} className="flex items-start gap-3">
                <span className="mono text-[11px] w-5 h-5 rounded-[4px] flex items-center justify-center flex-none" style={{ background: "var(--soft-2)", color: "var(--heading)", border: "1px solid var(--border)" }}>{letter}</span>
                <span className="text-[12px] leading-5" style={{ color: "var(--body)" }}>{text}</span>
              </div>
            ))}
          </div>
          <div className="row-line mt-4 pt-4">
            <div className="mono text-[9px] uppercase tracking-[0.18em] secondary">How it is marked</div>
            <p className="text-[12px] leading-5 mt-1.5" style={{ color: "var(--body)" }}>Each letter is used once. Wrong placements show the correct letter after you press Check.</p>
            <div className="flex flex-wrap gap-2 mt-4">
              <button className="btn btn-outline !h-10 flex-1" onClick={() => navigate("lessons", { sectionId: lesson.id })}>
                <BookOpen size={15} strokeWidth={1.65} /> Read the lesson
              </button>
              <button
                className={`btn ${flagged ? "btn-primary" : "btn-outline"} !h-10 !px-3`}
                onClick={() => { toggleBookmark(lessonKey); toast(flagged ? "Lesson unflagged" : "Lesson flagged for review"); }}
                aria-pressed={flagged}
                title={flagged ? "Remove flag" : "Flag this lesson for review"}
              >
                {flagged ? "Flagged" : "Flag"}
              </button>
            </div>
            <div className="mono text-[9px] uppercase tracking-[0.16em] secondary mt-3">Covers: {lesson.title}</div>
          </div>
        </aside>
      </div>
    </div>
  );
}
