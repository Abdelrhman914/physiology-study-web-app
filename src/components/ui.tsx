import type { ReactNode } from "react";
import { X } from "lucide-react";

export function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="eyebrow mb-3">{children}</div>;
}

/** Corner marks overlay for plate figures */
export function Corners() {
  return (
    <>
      <span className="corner tl" aria-hidden="true" />
      <span className="corner tr" aria-hidden="true" />
      <span className="corner bl" aria-hidden="true" />
      <span className="corner br" aria-hidden="true" />
    </>
  );
}

export function Segments({ total, done, activeIndex }: { total: number; done: number; activeIndex?: number }) {
  return (
    <div className="seg" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={i < done ? "done" : i === activeIndex ? "active" : ""} />
      ))}
    </div>
  );
}

export function Modal({
  title, onClose, children, wide,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <div className="backdrop" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div
        className={`pop ${wide ? "w-[980px]" : "w-[720px]"} p-5 sm:p-6`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b hairline pb-3 mb-4">
          <h3 className="font-serif-app text-[21px] heading">{title}</h3>
          <button className="btn btn-ghost !h-9 !w-9 !px-0" onClick={onClose} aria-label="Close dialog">
            <X size={18} strokeWidth={1.65} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function CaptionRow({ plate, right }: { plate: string; right?: ReactNode }) {
  return (
    <div className="caption-row">
      <span className="mono text-[10px] tracking-[0.14em] label-text uppercase">{plate}</span>
      {right && <span className="mono text-[10px] tracking-[0.14em] secondary uppercase">{right}</span>}
    </div>
  );
}

export function StatBox({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="row-line py-3">
      <div className="mono text-[9px] uppercase tracking-[0.18em] secondary">{label}</div>
      <div className="font-serif-app text-[26px] heading leading-tight mt-1">{value}</div>
      {sub && <div className="text-[11.5px] secondary mt-0.5">{sub}</div>}
    </div>
  );
}
