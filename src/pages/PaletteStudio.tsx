import { Check, RotateCcw, SwatchBook, Eye } from "lucide-react";
import { useApp } from "../lib/store";
import { Eyebrow } from "../components/ui";
import { PALETTES } from "../lib/palettes";

export default function PaletteStudio() {
  const { palette, setPalette, toast } = useApp();

  return (
    <div className="rise">
      <header className="pt-7 pb-5 max-w-[920px]">
        <Eyebrow>System · personal reading room</Eyebrow>
        <h1 className="font-serif-app heading" style={{ fontSize: "clamp(33px, 3.2vw, 46px)", letterSpacing: "-2.2px", lineHeight: 1.05 }}>The Palette Studio</h1>
        <p className="mt-2 text-[13px] secondary leading-6">Six print-inspired palettes, each tuned to feel like a different cloth-bound reference volume. The geometry, typography and thin rules never change — only the ink. Your choice is saved locally.</p>
      </header>

      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4 mb-8">
        {PALETTES.map((p) => {
          const active = palette === p.id;
          const [page, sidebar, btn, sel] = p.swatches;
          return (
            <div key={p.id} className="card overflow-hidden flex flex-col" style={active ? { borderColor: "var(--label)", boxShadow: "inset 0 0 0 1px var(--label)" } : {}}>
              {/* Miniature plate preview rendered in the candidate palette */}
              <div className="h-[150px] flex" style={{ background: page }} aria-hidden="true">
                <div className="w-[74px] flex-none flex flex-col items-center pt-4" style={{ background: sidebar }}>
                  <div className="w-6 h-6 rounded-full" style={{ background: sel }} />
                  <div className="w-9 h-1.5 mt-3 rounded-full opacity-70" style={{ background: sel }} />
                  <div className="w-9 h-1.5 mt-1.5 rounded-full opacity-40" style={{ background: sel }} />
                  <div className="w-9 h-1.5 mt-1.5 rounded-full opacity-40" style={{ background: sel }} />
                </div>
                <div className="flex-1 p-4">
                  <div className="w-16 h-2 rounded-full" style={{ background: sel, opacity: .9 }} />
                  <div className="w-32 h-3.5 mt-2 rounded-sm" style={{ background: sidebar, opacity: .92 }} />
                  <div className="w-40 h-2 mt-1.5 rounded-full" style={{ background: sidebar, opacity: .35 }} />
                  <div className="flex gap-2 mt-3">
                    <div className="h-5 px-3 rounded-[3px] text-[8px] leading-5 font-semibold" style={{ background: btn, color: "#fff" }}>Start exam</div>
                    <div className="h-5 px-3 rounded-[3px] text-[8px] leading-5" style={{ border: `1px solid ${sel}`, color: sidebar }}>Browse</div>
                  </div>
                </div>
              </div>
              <div className="p-4 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-serif-app text-[19px] heading leading-6">{p.name}</div>
                    <div className="text-[11px] secondary mt-0.5">{p.subtitle}</div>
                  </div>
                  <div className="flex -space-x-1.5 pt-0.5">
                    {p.swatches.map((s, i) => (
                      <span key={i} className="w-5 h-5 rounded-full border" style={{ background: s, borderColor: "var(--border)" }} />
                    ))}
                  </div>
                </div>
                <p className="text-[11.5px] secondary leading-5 mt-2 flex-1">{p.sample}</p>
                <button
                  className={`btn w-full mt-3 ${active ? "btn-primary" : "btn-outline"}`}
                  onClick={() => { setPalette(p.id); toast(active ? `${p.name} already applied` : `Palette applied — ${p.name}`); }}
                  aria-pressed={active}
                >
                  {active ? <><Check size={15} strokeWidth={1.65} /> Applied</> : <><Eye size={15} strokeWidth={1.65} /> Apply palette</>}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="card p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="panel-soft2 w-10 h-10 flex items-center justify-center" style={{ borderRadius: 6 }}><SwatchBook size={18} strokeWidth={1.65} /></div>
          <div>
            <div className="text-[13px] font-semibold heading">Prefer the original?</div>
            <div className="text-[11.5px] secondary">Field Guide is the faithful reconstruction of the submitted style sheet.</div>
          </div>
        </div>
        <button className="btn btn-outline" onClick={() => { setPalette("field"); toast("Field Guide restored"); }}><RotateCcw size={15} strokeWidth={1.65} /> Reset to Field Guide</button>
      </div>
    </div>
  );
}
