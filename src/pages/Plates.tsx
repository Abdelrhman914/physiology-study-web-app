import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, Layers, X, BookOpen, Filter } from "lucide-react";
import { useApp } from "../lib/store";
import { Eyebrow, Corners } from "../components/ui";
import platesData from "../data/plates.json";
import { chapterName, lessonForPage, type ChapterId } from "../data/lessons";

interface Plate {
  id: string; n: number; file: string; page: number;
  chapter: string; title: string; caption: string;
}
const PLATES: Plate[] = platesData as unknown as Plate[];
const images = import.meta.glob("../assets/plates/*.webp", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const srcOf = (p: Plate) => images[`../assets/plates/${p.file}.webp`];
const no = (p: Plate) => String(p.n).padStart(2, "0");

const FILTERS: { id: "all" | ChapterId; label: string }[] = [
  { id: "all", label: "All plates" },
  { id: "intro", label: "Introduction" },
  { id: "nerve", label: "Nerve" },
  { id: "muscle", label: "Muscle" },
  { id: "ans", label: "Autonomic NS" },
  { id: "blood", label: "Blood" },
];

export default function Plates() {
  const { navigate } = useApp();
  const [filter, setFilter] = useState<"all" | ChapterId>("all");
  const [openId, setOpenId] = useState<string | null>(null);

  const visible = useMemo(() => PLATES.filter((p) => filter === "all" || p.chapter === filter), [filter]);
  const open = PLATES.find((p) => p.id === openId) ?? null;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenId(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const lesson = (p: Plate) => lessonForPage(p.page);

  return (
    <div className="rise">
      <header className="pt-7 pb-5">
        <Eyebrow>Figure plates · original art, extracted</Eyebrow>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-serif-app heading" style={{ fontSize: "clamp(33px, 3.2vw, 46px)", letterSpacing: "-2.2px", lineHeight: 1.05 }}>The Plate Atlas</h1>
            <p className="mt-2 text-[13px] secondary max-w-[620px]">The {PLATES.length} figures of the booklet, lifted from the original drawings and preserved untouched — never replaced by internet stock art. Each plate opens the lesson where it is explained.</p>
          </div>
          <div className="mono text-[9px] uppercase tracking-[0.2em] secondary flex items-center gap-2"><Layers size={14} strokeWidth={1.65} /> {PLATES.length} plates · original figures</div>
        </div>
        <div className="mt-4 flex items-center gap-2 flex-wrap">
          <Filter size={13} strokeWidth={1.65} className="secondary" />
          {FILTERS.map((f) => (
            <button key={f.id} className={`chip ${filter === f.id ? "on" : ""}`} onClick={() => setFilter(f.id)}>{f.label}</button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 mb-10">
        {visible.map((p) => (
          <button key={p.id} onClick={() => setOpenId(p.id)} className="plate plate-hover text-left group">
            <Corners />
            <div className="mono text-[9px] uppercase tracking-[0.2em] label-text mb-2 flex items-center justify-between">
              <span>PLATE {no(p)} / {PLATES.length}</span>
              <span className="secondary">FIG. {no(p)}</span>
            </div>
            <div className="bg-white overflow-hidden rounded-[5px]" style={{ border: "1px solid var(--divider)" }}>
              <img src={srcOf(p)} alt={p.title} loading="lazy" className="w-full h-[190px] sm:h-[210px] object-contain" draggable={false} />
            </div>
            <div className="mt-3 text-[12.5px] font-semibold leading-5 heading">{p.title}</div>
            <div className="caption-row">
              <span className="mono text-[9px] uppercase tracking-[0.16em] secondary">{chapterName(p.chapter as ChapterId)} · extracted plate</span>
              <ArrowUpRight size={14} strokeWidth={1.65} className="secondary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </button>
        ))}
      </div>

      {open && (
        createPortal(
          <div className="backdrop" role="dialog" aria-modal="true" aria-label={open.title} onClick={() => setOpenId(null)}>
            <div className="pop w-[min(920px,96vw)]" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between gap-3 border-b hairline px-5 py-4">
                <div>
                  <div className="mono text-[9px] uppercase tracking-[0.2em] label-text">PLATE {no(open)} · FIG. {no(open)} · ORIGINAL DRAWING</div>
                  <h3 className="font-serif-app text-[21px] heading mt-1">{open.title}</h3>
                </div>
                <button className="btn btn-ghost !h-9 !w-9 !px-0" onClick={() => setOpenId(null)} aria-label="Close plate"><X size={18} strokeWidth={1.65} /></button>
              </div>
              <div className="plate-viewer-stage p-4 sm:p-5">
                <div className="plate-viewer-frame">
                  <img src={srcOf(open)} alt={open.title} className="block max-h-[58vh] max-w-full object-contain" draggable={false} />
                </div>
              </div>
              <div className="px-5 py-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-[12px] leading-5 secondary max-w-[55%]">{open.caption}</p>
                <button className="btn btn-primary" onClick={() => navigate("lessons", { sectionId: lesson(open).id })}>
                  <BookOpen size={15} strokeWidth={1.65} /> Read “{lesson(open).title}”
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )
      )}
    </div>
  );
}
