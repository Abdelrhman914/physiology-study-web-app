import { Printer, KeySquare } from "lucide-react";
import { useApp } from "../lib/store";
import { Eyebrow } from "../components/ui";
import { KEY_TABLES } from "../data/questions";

export default function Keys() {
  const { navigate } = useApp();
  return (
    <div className="rise">
      <header className="pt-7 pb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>Ground truth · the workbook’s own answer keys</Eyebrow>
          <h1 className="font-serif-app heading" style={{ fontSize: "clamp(33px, 3.2vw, 46px)", letterSpacing: "-2.2px", lineHeight: 1.05 }}>The Printed Keys</h1>
          <p className="mt-2 text-[13px] secondary max-w-[620px]">The workbook ships with printed answer tables for every MCQ section. They are transcribed here exactly as they appear — these are what every sitting and every “Check” in this app is marked against.</p>
        </div>
        <button className="btn btn-outline !h-10" onClick={() => window.print()}><Printer size={16} strokeWidth={1.65} /> Print the keys</button>
      </header>

      <div className="grid md:grid-cols-2 gap-4 mb-8">
        {KEY_TABLES.map((k) => (
          <section key={k.section} className="card overflow-hidden">
            <div className="px-5 pt-5 pb-3 border-b hairline flex items-start justify-between gap-3">
              <div>
                <div className="mono text-[9px] uppercase tracking-[0.2em] label-text flex items-center gap-2"><KeySquare size={12} strokeWidth={1.65} /> {k.label}</div>
                <h2 className="font-serif-app text-[20px] heading mt-1.5 leading-6">Answer key · Workbook p.{k.book}</h2>
              </div>
              <span className="mono text-[9px] uppercase tracking-[0.16em] secondary whitespace-nowrap mt-1">Transcribed</span>
            </div>
            <div className="px-5 py-4">
              <pre className="mono text-[11.5px] leading-[2] heading whitespace-pre-wrap">{k.rows}</pre>
            </div>
            <div className="px-5 py-3 border-t hairline flex items-center justify-between gap-3">
              <span className="mono text-[9px] uppercase tracking-[0.16em] secondary">Keys read left to right, question by question</span>
              <button className="btn btn-ghost !h-9 !text-[12px]" onClick={() => navigate("exam")}>Test yourself →</button>
            </div>
          </section>
        ))}
      </div>

      <div className="warn-box px-5 py-4 text-[12px] leading-6 mb-10 flex items-start gap-3">
        <KeySquare size={16} strokeWidth={1.65} className="mt-0.5 flex-none" />
        <span><strong>A note on authority.</strong> Where a printed key and modern consensus differ, this atlas still marks exactly what the printed key says — because that is the key your exam was written against.</span>
      </div>
    </div>
  );
}
