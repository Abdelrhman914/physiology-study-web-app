import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft, ArrowRight, BookOpenCheck, Check, Clock3, Printer, Layers, ChevronRight, GraduationCap,
} from "lucide-react";
import { useApp } from "../lib/store";
import { Eyebrow, Segments, Corners } from "../components/ui";
import {
  CHAPTERS, LESSONS, TOTAL_LESSONS, TOTAL_MINUTES, chapterName, chapterOf, lessonsOf, type Block, type ChapterId, type LessonSection,
} from "../data/lessons";

const plateImages = import.meta.glob("../assets/plates/*.webp", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const plateSrc = (file: string) => plateImages[`../assets/plates/${file}.webp`];

function Figure({ file, title, caption }: { file: string; title: string; caption: string }) {
  return (
    <figure className="my-5 max-w-[620px]">
      <div className="plate plate-hover">
        <Corners />
        <img src={plateSrc(file)} alt={title} className="plate-img rounded-[4px]" loading="lazy" draggable={false} />
        <figcaption className="caption-row !mt-3">
          <span className="cap">
            <span className="mono label-text text-[9px] uppercase tracking-[0.18em] block mb-1">Fig. | {title}</span>
            {caption}
          </span>
          <span className="mono text-[9px] uppercase tracking-[0.18em] secondary whitespace-nowrap">Extracted<br />plate</span>
        </figcaption>
      </div>
    </figure>
  );
}

function BlockView({ b }: { b: Block }) {
  switch (b.t) {
    case "p":
      return <p className="lesson-p">{b.text}</p>;
    case "ul":
      return (
        <ul className="lesson-ul">
          {b.items.map((it, i) => <li key={i}>{it}</li>)}
        </ul>
      );
    case "ol":
      return (
        <ol className="lesson-ol">
          {b.items.map((it, i) => <li key={i}>{it}</li>)}
        </ol>
      );
    case "key":
      return (
        <aside className="lesson-key">
          <div className="mono text-[9px] uppercase tracking-[0.2em] label-text mb-2">{b.title}</div>
          <ul className="space-y-1.5">
            {b.items.map((it, i) => (
              <li key={i} className="flex items-start gap-2.5 text-[13px] leading-[1.65]" style={{ color: "var(--heading)" }}>
                <Check size={14} strokeWidth={1.9} className="mt-[5px] flex-none" style={{ color: "var(--ok-text)" }} />
                <span>{it}</span>
              </li>
            ))}
          </ul>
        </aside>
      );
    case "note":
      return <div className="warn-box px-4 py-3 my-4 text-[12.5px] leading-[1.7]">{b.text}</div>;
    case "table":
      return (
        <figure className="my-5 overflow-x-auto">
          <table className="lesson-table">
            <thead>
              <tr>{b.head.map((h, i) => <th key={i}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i}>{r.map((c, j) => <td key={j} className={j === 0 ? "font-semibold" : ""}>{c}</td>)}</tr>
              ))}
            </tbody>
          </table>
          {b.caption && <figcaption className="mono text-[9px] uppercase tracking-[0.16em] secondary mt-2">{b.caption}</figcaption>}
        </figure>
      );
    case "fig":
      return <Figure file={b.file} title={b.title} caption={b.caption} />;
  }
}

export default function Lessons() {
  const { sectionFocus, clearSectionFocus, navigate, readSections, toggleRead, toast } = useApp();
  const [chapter, setChapter] = useState<"all" | ChapterId>("all");
  const [currentId, setCurrentId] = useState<string>(sectionFocus ?? LESSONS[0].id);
  const scrollRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (sectionFocus) {
      setCurrentId(sectionFocus);
      setChapter("all");
      clearSectionFocus();
      scrollRef.current?.scrollTo({ top: 0 });
      window.scrollTo({ top: 0 });
    }
  }, [sectionFocus, clearSectionFocus, scrollRef]);

  const list = useMemo(
    () => (chapter === "all" ? LESSONS : lessonsOf(chapter)),
    [chapter]
  );
  const current = list.find((s) => s.id === currentId) ?? list[0];
  const idx = list.findIndex((s) => s.id === current.id);
  const isRead = readSections.includes(current.id);
  const readInList = list.filter((s) => readSections.includes(s.id)).length;

  const select = (id: string) => {
    setCurrentId(id);
    scrollRef.current?.scrollTo({ top: 0 });
    window.scrollTo({ top: 0 });
  };
  const go = (dir: 1 | -1) => {
    const next = list[(idx + dir + list.length) % list.length];
    if (next) select(next.id);
  };
  const markRead = () => {
    toggleRead(current.id);
    if (!isRead) toast(`Lesson marked as read — ${current.title}`);
  };

  const enterLesson = (s: LessonSection) => (
    <div key={s.id} className="lesson-body">
      <div className="mono text-[9px] uppercase tracking-[0.2em] label-text flex flex-wrap items-center gap-x-2 gap-y-1">
        <span>{chapterOf(s.chapter).part}</span><span className="secondary">/</span><span>{chapterName(s.chapter)}</span>
      </div>
      <h1 className="font-serif-app heading mt-2" style={{ fontSize: "clamp(28px, 3vw, 40px)", letterSpacing: "-1.8px", lineHeight: 1.1 }}>{s.title}</h1>
      <div className="flex flex-wrap items-center gap-4 mt-3 pb-5 border-b hairline">
        <span className="mono text-[10px] uppercase tracking-[0.16em] secondary flex items-center gap-1.5"><Clock3 size={12} strokeWidth={1.65} /> {s.minutes} min read</span>
        <span className="mono text-[10px] uppercase tracking-[0.16em] secondary flex items-center gap-1.5"><BookOpenCheck size={12} strokeWidth={1.65} /> Lesson {LESSONS.findIndex((x) => x.id === s.id) + 1} of {TOTAL_LESSONS}</span>
        <button
          className={`chip ml-auto ${isRead ? "on" : ""}`}
          onClick={markRead}
          aria-pressed={isRead}
        >
          {isRead ? <Check size={13} strokeWidth={1.65} /> : <BookOpenCheck size={13} strokeWidth={1.65} />}
          {isRead ? "Read" : "Mark as read"}
        </button>
      </div>
      <div className="pt-5">
        {s.blocks.map((b, i) => <BlockView key={i} b={b} />)}
      </div>
      <div className="row-line mt-8 pt-5 flex items-center justify-between gap-3">
        <button className="btn btn-outline !h-10" onClick={() => go(-1)}><ArrowLeft size={16} strokeWidth={1.65} /> Previous lesson</button>
        <button className="btn btn-primary !h-10" onClick={() => go(1)}>Next lesson <ArrowRight size={16} strokeWidth={1.65} /></button>
      </div>
    </div>
  );

  return (
    <div className="rise">
      <header className="pt-7 pb-5 flex flex-wrap items-end justify-between gap-4 no-print">
        <div>
          <Eyebrow>The course · {TOTAL_LESSONS} written lessons · about {Math.round(TOTAL_MINUTES / 60 * 10) / 10} h of reading</Eyebrow>
          <h1 className="font-serif-app heading" style={{ fontSize: "clamp(33px, 3.2vw, 46px)", letterSpacing: "-2.2px", lineHeight: 1.05 }}>The Lessons</h1>
          <p className="mt-2 text-[13px] secondary max-w-[620px]">
            The whole booklet rewritten as clean, readable text — with the figures preserved exactly as drawn. No scanned pages are shipped, so nothing printed on them travels with this app.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn btn-outline !h-10" onClick={() => window.print()}><Printer size={16} strokeWidth={1.65} /> Print lesson</button>
        </div>
      </header>

      <div className="flex items-center gap-2 flex-wrap mb-4 no-print">
        <button className={`chip ${chapter === "all" ? "on" : ""}`} onClick={() => { setChapter("all"); }}>All chapters</button>
        {CHAPTERS.map((c) => (
          <button key={c.id} className={`chip ${chapter === c.id ? "on" : ""}`} onClick={() => {
            setChapter(c.id);
            const first = lessonsOf(c.id)[0];
            if (first) setCurrentId(first.id);
          }}>{c.name}</button>
        ))}
      </div>

      <div className="grid lg:grid-cols-[330px_1fr] gap-4">
        {/* Contents */}
        <aside className="card p-4 h-fit lg:sticky lg:top-[83px] lg:max-h-[calc(100vh-100px)] lg:overflow-auto no-print">
          <div className="mono text-[9px] uppercase tracking-[0.2em] secondary flex items-center justify-between">
            <span>Contents</span>
            <span>{readInList} / {list.length} read</span>
          </div>
          <div className="mt-2.5 mb-3">
            <Segments total={Math.min(list.length, 40)} done={Math.round((readInList / Math.max(1, list.length)) * Math.min(list.length, 40))} />
          </div>

          {chapter === "all" ? (
            CHAPTERS.map((c) => (
              <div key={c.id} className="mb-4">
                <div className="mono text-[9px] uppercase tracking-[0.18em] label-text px-1 mb-1.5">{c.name}</div>
                <div className="space-y-0.5">
                  {lessonsOf(c.id).map((s) => {
                    const active = s.id === current.id;
                    const read = readSections.includes(s.id);
                    return (
                      <button
                        key={s.id}
                        onClick={() => select(s.id)}
                        className={`toc-row w-full text-left px-2.5 py-2 rounded-[6px] flex items-center gap-2.5 border ${active ? "" : "border-transparent"}`}
                        style={active ? { background: "var(--soft-2)", borderColor: "var(--label)" } : {}}
                        aria-current={active}
                      >
                        <span className="flex-none w-[16px] flex justify-center">
                          {read ? <Check size={13} strokeWidth={1.9} style={{ color: "var(--ok-text)" }} /> : <span className="w-[7px] h-[7px] rounded-full border" style={{ borderColor: "var(--border)" }} />}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[12.5px] leading-[1.35]" style={{ color: active ? "var(--heading)" : "var(--body)", fontWeight: active ? 600 : 500 }}>{s.title}</span>
                        </span>
                        <span className="mono text-[9px] secondary flex-none">{s.minutes}m</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          ) : (
            <div className="space-y-0.5">
              {list.map((s) => {
                const active = s.id === current.id;
                const read = readSections.includes(s.id);
                return (
                  <button
                    key={s.id}
                    onClick={() => select(s.id)}
                    className={`toc-row w-full text-left px-2.5 py-2 rounded-[6px] flex items-center gap-2.5 border ${active ? "" : "border-transparent"}`}
                    style={active ? { background: "var(--soft-2)", borderColor: "var(--label)" } : {}}
                    aria-current={active}
                  >
                    <span className="flex-none w-[16px] flex justify-center">
                      {read ? <Check size={13} strokeWidth={1.9} style={{ color: "var(--ok-text)" }} /> : <span className="w-[7px] h-[7px] rounded-full border" style={{ borderColor: "var(--border)" }} />}
                    </span>
                    <span className="min-w-0 flex-1 text-[12.5px] leading-[1.35]" style={{ color: active ? "var(--heading)" : "var(--body)", fontWeight: active ? 600 : 500 }}>{s.title}</span>
                    <span className="mono text-[9px] secondary flex-none">{s.minutes}m</span>
                  </button>
                );
              })}
            </div>
          )}

          <div className="row-line mt-3 pt-3 space-y-2">
            <button className="btn btn-outline w-full !h-10" onClick={() => navigate("plates")}><Layers size={15} strokeWidth={1.65} /> Figure plates gallery</button>
            <button className="btn btn-ghost w-full !h-9 text-[12px]" onClick={() => navigate("essay")}><GraduationCap size={15} strokeWidth={1.65} /> Essay questions <ChevronRight size={13} /></button>
          </div>
        </aside>

        {/* Lesson */}
        <section ref={(el) => { scrollRef.current = el; }} className="card p-6 sm:p-9 overflow-x-hidden">
          {enterLesson(current)}
        </section>
      </div>
    </div>
  );
}
