import { useMemo, useState } from "react";
import { Check, ChevronLeft, ChevronRight, RotateCcw, X } from "lucide-react";
import { Eyebrow } from "../components/ui";
import { SECTIONS, type Section } from "../data/questions";
import { TRUE_FALSE_QUESTIONS } from "../data/trueFalse";

type Scope = "all" | Section;

export default function TrueFalse() {
  const [scope, setScope] = useState<Scope>("all");
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<boolean | null>(null);
  const [checked, setChecked] = useState(false);

  const questions = useMemo(
    () => TRUE_FALSE_QUESTIONS.filter((item) => scope === "all" || item.section === scope),
    [scope],
  );
  const question = questions[index];
  const sectionName = SECTIONS.find((section) => section.id === question.section)?.short ?? question.section;

  const changeScope = (next: Scope) => {
    setScope(next);
    setIndex(0);
    setSelected(null);
    setChecked(false);
  };
  const move = (offset: number) => {
    setIndex((current) => Math.max(0, Math.min(questions.length - 1, current + offset)));
    setSelected(null);
    setChecked(false);
  };

  return (
    <div className="rise">
      <header className="pt-7 pb-5 max-w-[960px]">
        <Eyebrow>Practice · 54 archived true/false questions</Eyebrow>
        <h1 className="font-serif-app heading" style={{ fontSize: "clamp(33px, 3.2vw, 46px)", letterSpacing: "-2.2px", lineHeight: 1.05 }}>True or False</h1>
        <p className="mt-2 text-[13px] secondary leading-6">Choose an answer, check it, then read the explanation. The statements are grouped by the four course sections.</p>
      </header>

      <div className="flex items-center gap-2 flex-wrap mb-4">
        <button className={`chip ${scope === "all" ? "on" : ""} !h-[36px] !text-[12px]`} onClick={() => changeScope("all")} aria-pressed={scope === "all"}>
          All sections · {TRUE_FALSE_QUESTIONS.length}
        </button>
        {SECTIONS.map((section) => {
          const count = TRUE_FALSE_QUESTIONS.filter((item) => item.section === section.id).length;
          return (
            <button key={section.id} className={`chip ${scope === section.id ? "on" : ""} !h-[36px] !text-[12px]`} onClick={() => changeScope(section.id)} aria-pressed={scope === section.id}>
              {section.short} · {count}
            </button>
          );
        })}
      </div>

      <section className="card p-5 sm:p-7 max-w-[960px]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="mono text-[9px] uppercase tracking-[0.2em] label-text">{sectionName} · Statement {index + 1} of {questions.length}</div>
          <div className="mono text-[9px] uppercase tracking-[0.16em] secondary">{checked ? "Answer checked" : "Choose true or false"}</div>
        </div>

        <div className="mt-5 min-h-[130px] flex items-center">
          <h2 className="font-serif-app text-[23px] sm:text-[28px] leading-9 heading">{question.statement}</h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-3 mt-4">
          {([true, false] as const).map((value) => {
            const isSelected = selected === value;
            const isCorrect = checked && question.answer === value;
            const isWrongSelection = checked && isSelected && !isCorrect;
            return (
              <button
                key={String(value)}
                className="card-flat h-[52px] flex items-center justify-center gap-2 text-[13px] font-semibold transition-colors"
                style={isCorrect
                  ? { borderColor: "#BCD2B0", background: "var(--ok-bg)", color: "var(--ok-text)" }
                  : isWrongSelection
                    ? { borderColor: "#E2C7B6", background: "var(--bad-bg)", color: "var(--bad-text)" }
                    : isSelected
                      ? { borderColor: "var(--label)", background: "var(--soft-2)", boxShadow: "inset 0 0 0 1px var(--label)" }
                      : {}}
                onClick={() => { if (!checked) setSelected(value); }}
                aria-pressed={isSelected}
                disabled={checked}
              >
                {checked && isCorrect && <Check size={16} strokeWidth={1.8} />}
                {checked && isWrongSelection && <X size={16} strokeWidth={1.8} />}
                {value ? "True" : "False"}
              </button>
            );
          })}
        </div>

        {checked && (
          <div className={`mt-4 px-4 py-3 rounded-[6px] text-[12px] leading-6 ${selected === question.answer ? "ok-box" : "warn-box"}`}>
            <strong>{question.answer ? "True" : "False"}.</strong> {question.explanation}
          </div>
        )}

        <div className="row-line mt-5 pt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button className="btn btn-ghost !h-9" onClick={() => move(-1)} disabled={index === 0} aria-label="Previous statement">
              <ChevronLeft size={16} strokeWidth={1.65} /> Previous
            </button>
            <button className="btn btn-ghost !h-9" onClick={() => move(1)} disabled={index === questions.length - 1} aria-label="Next statement">
              Next <ChevronRight size={16} strokeWidth={1.65} />
            </button>
          </div>
          <div className="flex items-center gap-2">
            {checked
              ? <button className="btn btn-outline !h-9" onClick={() => { setSelected(null); setChecked(false); }}><RotateCcw size={15} strokeWidth={1.65} /> Try again</button>
              : <button className="btn btn-primary !h-9" onClick={() => setChecked(true)} disabled={selected === null}><Check size={15} strokeWidth={1.65} /> Check answer</button>}
          </div>
        </div>
      </section>
    </div>
  );
}
