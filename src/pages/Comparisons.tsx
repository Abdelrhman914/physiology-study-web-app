import { useMemo, useState } from "react";
import { GitCompareArrows } from "lucide-react";
import { Eyebrow } from "../components/ui";
import { CHAPTERS, chapterName, type ChapterId } from "../data/lessons";
import { COMPARISONS } from "../data/comparisons";

export default function Comparisons() {
  const [chapter, setChapter] = useState<"all" | ChapterId>("all");
  const comparisons = useMemo(
    () => COMPARISONS.filter((item) => chapter === "all" || item.chapter === chapter),
    [chapter],
  );

  return (
    <div className="rise">
      <header className="pt-7 pb-5 max-w-[960px]">
        <Eyebrow>Study · 20 comparison tables from the archive</Eyebrow>
        <h1 className="font-serif-app heading" style={{ fontSize: "clamp(33px, 3.2vw, 46px)", letterSpacing: "-2.2px", lineHeight: 1.05 }}>Compare &amp; Contrast</h1>
        <p className="mt-2 text-[13px] secondary leading-6">Review the key differences side by side, filtered by course chapter.</p>
      </header>

      <div className="flex items-center gap-2 flex-wrap mb-4">
        <button className={`chip ${chapter === "all" ? "on" : ""}`} onClick={() => setChapter("all")} aria-pressed={chapter === "all"}>
          All chapters · {COMPARISONS.length}
        </button>
        {CHAPTERS.map((item) => {
          const count = COMPARISONS.filter((comparison) => comparison.chapter === item.id).length;
          if (!count) return null;
          return (
            <button key={item.id} className={`chip ${chapter === item.id ? "on" : ""}`} onClick={() => setChapter(item.id)} aria-pressed={chapter === item.id}>
              {item.name} · {count}
            </button>
          );
        })}
      </div>

      <div className="space-y-4 mb-10">
        {comparisons.map((comparison) => (
          <article key={comparison.id} className="card overflow-hidden">
            <header className="px-5 sm:px-6 py-4 border-b hairline">
              <div className="mono text-[9px] uppercase tracking-[0.18em] label-text flex items-center gap-2">
                <GitCompareArrows size={13} strokeWidth={1.65} />
                {chapterName(comparison.chapter)}
              </div>
              <h2 className="font-serif-app heading mt-1.5 text-[21px] sm:text-[24px]">{comparison.title}</h2>
              <p className="text-[12px] leading-5 secondary mt-1">{comparison.note}</p>
            </header>
            <div className="overflow-x-auto">
              <table className="lesson-table min-w-[640px]">
                <thead>
                  <tr>
                    <th>Feature</th>
                    <th>{comparison.a}</th>
                    <th>{comparison.b}</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.rows.map((row) => (
                    <tr key={row.k}>
                      <td className="font-semibold">{row.k}</td>
                      <td>{row.a}</td>
                      <td>{row.b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
