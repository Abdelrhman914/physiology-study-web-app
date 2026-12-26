import { useState } from "react";
import { BookOpenCheck, ChevronDown, Clock3, History, ListChecks } from "lucide-react";
import { Eyebrow } from "../components/ui";
import { SECTIONS } from "../data/questions";
import { lessonForPage } from "../data/lessons";
import { useApp, type ExamAttempt } from "../lib/store";

const letters = ["a", "b", "c", "d"] as const;

function scopeLabel(section: ExamAttempt["section"]) {
  return section === "all" ? "Full course" : SECTIONS.find((item) => item.id === section)?.short ?? section;
}

function formatDate(timestamp: number) {
  return new Date(timestamp).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default function ExamHistory() {
  const { examHistory, navigate } = useApp();
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="rise">
      <header className="pt-7 pb-5 max-w-[900px]">
        <Eyebrow>Practice · saved sittings</Eyebrow>
        <h1 className="font-serif-app heading" style={{ fontSize: "clamp(33px, 3.2vw, 46px)", letterSpacing: "-2.2px", lineHeight: 1.05 }}>Exam history</h1>
        <p className="mt-2 text-[13px] secondary leading-6">Your completed exam results are saved on this device. Open a sitting to review its score and missed questions.</p>
      </header>

      {examHistory.length === 0 ? (
        <div className="card p-8 text-center max-w-[760px]">
          <History size={28} strokeWidth={1.5} className="mx-auto mb-3 label-text" />
          <h2 className="font-serif-app text-[22px] heading">No exams recorded yet</h2>
          <p className="secondary text-[12px] mt-1">Finish a mock sitting and it will appear here with its score and questions to review.</p>
          <button className="btn btn-primary mt-5" onClick={() => navigate("exam")}>Start a mock sitting</button>
        </div>
      ) : (
        <div className="space-y-3 max-w-[1000px]">
          {examHistory.map((attempt) => {
            const isOpen = openId === attempt.id;
            const percentage = attempt.total ? Math.round((attempt.correct / attempt.total) * 100) : 0;
            const missed = attempt.questions.filter((question) => question.selectedAnswer !== question.correctAnswer);

            return (
              <section key={attempt.id} className="card overflow-hidden">
                <button
                  type="button"
                  className="w-full p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 text-left"
                  onClick={() => setOpenId(isOpen ? null : attempt.id)}
                  aria-expanded={isOpen}
                >
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="font-serif-app text-[20px] heading">{attempt.correct} / {attempt.total} correct</span>
                      <span className="mono text-[11px] px-2 py-1 rounded" style={{ background: "var(--soft-2)", color: "var(--label)" }}>{percentage}%</span>
                    </span>
                    <span className="flex flex-wrap items-center gap-3 mt-1.5 text-[11px] secondary">
                      <span>{scopeLabel(attempt.section)}</span>
                      <span className="inline-flex items-center gap-1"><Clock3 size={12} /> {formatDate(attempt.completedAt)}</span>
                    </span>
                  </span>
                  <span className="flex items-center gap-2 text-[11px] secondary">
                    {missed.length} missed
                    <ChevronDown size={17} className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t hairline p-4 sm:p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <ListChecks size={17} strokeWidth={1.65} className="label-text" />
                      <h2 className="font-serif-app text-[19px] heading">Questions to review</h2>
                    </div>
                    {missed.length === 0 ? (
                      <div className="panel-soft p-5 text-center">
                        <p className="font-serif-app text-[18px] heading">A flawless sitting.</p>
                        <p className="secondary text-[12px] mt-1">Every answer matched the printed key.</p>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {missed.map((question) => (
                          <article key={question.id} className="card-flat p-3.5">
                            <div className="flex items-start justify-between gap-4">
                              <div className="min-w-0">
                                <div className="mono text-[9px] uppercase tracking-[0.18em] secondary">
                                  Q{question.id} · key ({letters[question.correctAnswer]}) · {lessonForPage(question.cite).title}
                                </div>
                                <p className="text-[12.5px] leading-5 heading font-semibold mt-1">{question.q}</p>
                                <p className="text-[11.5px] mt-1" style={{ color: "var(--bad-text)" }}>
                                  Your answer: {question.selectedAnswer == null
                                    ? "not answered"
                                    : `(${letters[question.selectedAnswer]}) ${question.options[question.selectedAnswer]}`}
                                </p>
                                <p className="text-[11.5px] mt-0.5" style={{ color: "var(--ok-text)" }}>
                                  Printed key: ({letters[question.correctAnswer]}) {question.options[question.correctAnswer]}
                                </p>
                              </div>
                              <button
                                type="button"
                                className="btn btn-ghost !h-8 !w-8 !px-0 flex-none"
                                title="Open the covering lesson"
                                aria-label={`Open lesson for question ${question.id}`}
                                onClick={() => navigate("lessons", { sectionId: lessonForPage(question.cite).id })}
                              >
                                <BookOpenCheck size={17} strokeWidth={1.65} />
                              </button>
                            </div>
                          </article>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
