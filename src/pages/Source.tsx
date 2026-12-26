import { useState } from "react";
import { Copy, Check, LockKeyhole, FileArchive, Printer, ShieldCheck, FileText, Info } from "lucide-react";
import { useApp } from "../lib/store";
import { Eyebrow } from "../components/ui";
import { TOTAL_LESSONS } from "../data/lessons";
import platesData from "../data/plates.json";

const CITATION = 'The Physiology Atlas — a private study companion built from “physiology data.zip”. Author details are not reproduced in this edition.';

const FILE_ROWS = [
  { name: "physiology 1 first term.pdf", kind: "Theory booklet", pages: "91 pages", size: "66.7 MB", where: "Part I Theoretical Lectures — Introduction · Nerve · Muscle · Autonomic NS · Blood · References", used: `Rewritten as ${TOTAL_LESSONS} lessons` },
  { name: "physiology 1 first term question .pdf", kind: "Workbook", pages: "22 pages", size: "15.3 MB", where: "Part III Work Book — 145 MCQs · 4 printed answer keys · 3 printed matching sets; the archive also contains true/false, matching, essay and comparison study banks", used: "145 MCQs, 54 true/false, 9 matching sets, 80 essay prompts, 20 comparisons, 4 keys" },
];

export default function Source() {
  const { toast } = useApp();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CITATION);
      setCopied(true);
      toast("Citation copied to clipboard");
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      toast("Clipboard unavailable in this context");
    }
  };

  return (
    <div className="rise">
      <header className="pt-7 pb-5 max-w-[920px]">
        <Eyebrow>System · provenance, privacy &amp; colophon</Eyebrow>
        <h1 className="font-serif-app heading" style={{ fontSize: "clamp(33px, 3.2vw, 46px)", letterSpacing: "-2.2px", lineHeight: 1.05 }}>Where the lessons<br />came from</h1>
        <p className="mt-2 text-[13px] secondary leading-6">Everything here is derived from one private archive shared through an encrypted link: decrypted locally, read page by page, then written out as lessons. Nothing came from anywhere else on the internet.</p>
      </header>

      {/* Provenance card */}
      <section className="card p-6 sm:p-7">
        <div className="flex items-center gap-3">
          <div className="panel-soft2 w-11 h-11 flex items-center justify-center" style={{ borderRadius: 8 }}><LockKeyhole size={19} strokeWidth={1.65} /></div>
          <div>
            <h2 className="font-serif-app text-[24px] heading leading-7">From a link to a library</h2>
            <p className="text-[11px] secondary mt-0.5 mono uppercase tracking-[0.16em]">End-to-end, no third party read this file</p>
          </div>
        </div>
        <div className="grid sm:grid-cols-3 gap-3 mt-5 text-[12px]">
          {[
            { n: "01", t: "The share link", b: "A one-time encrypted share link. The decryption key lived in the URL fragment, which browsers never send to a server — so the key was never transmitted." },
            { n: "02", t: "The envelope", b: "68,290,861 bytes, a ZIP archive sealed with PBKDF2 (100,000 × SHA-256) wrapping an AES-KW private scalar; the payload decrypts with AES-CTR under ECDH P-256." },
            { n: "03", t: "The seal", b: "The decrypted archive’s SHA-1 matched the signature carried in the share metadata, and the filename decrypted to “physiology data.zip”. The two PDFs were reproduced without substitution — not even higher-resolution internet copies of the same figures were used." },
          ].map((s) => (
            <div key={s.n} className="panel-soft p-4">
              <div className="mono text-[9px] uppercase tracking-[0.2em] label-text">{s.n}</div>
              <div className="text-[13px] font-semibold heading mt-1.5">{s.t}</div>
              <p className="secondary leading-5 mt-1.5">{s.b}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 border rounded-[9px] overflow-hidden" style={{ borderColor: "var(--border)" }}>
          <div className="flex items-center gap-2 px-4 py-2.5 bg-[var(--soft-1)] border-b hairline">
            <FileArchive size={15} strokeWidth={1.65} />
            <span className="mono text-[9px] uppercase tracking-[0.2em] label-text">physiology data.zip · 68,290,861 bytes · SHA-1 verified · not shipped with this build</span>
          </div>
          {FILE_ROWS.map((f) => (
            <div key={f.name} className="grid sm:grid-cols-[1fr_120px_150px] gap-3 px-4 py-3.5 border-b hairline last:border-b-0 items-start">
              <div className="flex items-start gap-3 min-w-0">
                <FileText size={16} strokeWidth={1.65} className="mt-0.5 flex-none label-text" />
                <div className="min-w-0">
                  <div className="text-[13px] font-semibold heading">{f.name}</div>
                  <div className="mono text-[9px] uppercase tracking-[0.16em] secondary mt-0.5">{f.kind} · {f.size}</div>
                  <div className="text-[11px] secondary leading-5 mt-1">{f.where}</div>
                </div>
              </div>
              <div className="mono text-[10.5px] secondary">{f.pages}<br />raw scans not included</div>
              <div className="mono text-[10.5px] label-text">{f.used}</div>
            </div>
          ))}
        </div>

        <div className="ok-box px-4 py-3 mt-4 text-[12px] leading-5 flex items-start gap-3">
          <ShieldCheck size={16} strokeWidth={1.65} className="mt-0.5 flex-none" />
          <span><strong>Privacy by design.</strong> The original page scans carried printed personal details in their margins. They are not part of this build. Every page was rewritten as text, and only the figures — cropped away from the page margins — are kept, so no name or number can be read anywhere in this app.</span>
        </div>
      </section>

      <div className="grid md:grid-cols-2 gap-4 mt-4">
        <section className="card p-6">
          <Eyebrow>Use &amp; ethics</Eyebrow>
          <ul className="text-[12.5px] leading-6 space-y-2 list-disc pl-5" style={{ color: "var(--body)" }}>
            <li>The source booklet is an exam-preparation note packet made for a student cohort. This atlas is a private study companion that reproduces its content; it does not claim authorship of the material.</li>
            <li>Please keep the lessons and plates within that study circle rather than republishing them.</li>
            <li>The content is study material only — not clinical advice. For patient care, follow your faculty and licensed references.</li>
          </ul>
        </section>
        <section className="card p-6">
          <Eyebrow>Colophon</Eyebrow>
          <div className="text-[12px] leading-6 space-y-1.5" style={{ color: "var(--body)" }}>
            <p><span className="mono text-[10px] secondary">TYPE</span> · Lora (headings &amp; logo) · DM Sans (interface) · JetBrains Mono (plate numbers)</p>
            <p><span className="mono text-[10px] secondary">ICONS</span> · Lucide, 1.65px stroke, outline style</p>
            <p><span className="mono text-[10px] secondary">TEXT</span> · {TOTAL_LESSONS} lessons written from the booklet; no page images in the build</p>
            <p><span className="mono text-[10px] secondary">FIGURES</span> · {platesData.length} plates lifted from the original drawings, cropped clear of the page margins</p>
            <p><span className="mono text-[10px] secondary">BUILD</span> · React 19 + Vite, single-file output; runs offline after first load</p>
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            <button className="btn btn-outline" onClick={copy}>{copied ? <Check size={15} strokeWidth={1.65} /> : <Copy size={15} strokeWidth={1.65} />} {copied ? "Copied" : "Copy citation"}</button>
            <button className="btn btn-outline" onClick={() => window.print()}><Printer size={15} strokeWidth={1.65} /> Print this page</button>
          </div>
        </section>
      </div>

      <div className="warn-box px-5 py-4 mt-4 text-[12px] leading-6 flex items-start gap-3">
        <ShieldCheck size={16} strokeWidth={1.65} className="mt-0.5 flex-none" />
        <span><strong>No substitutions, ever.</strong> If a figure in the booklet is low-contrast, it stays exactly as drawn. A crisper internet copy of the same figure is still not used — that is the rule this atlas was built under.</span>
      </div>
      <div className="flex items-center gap-2 mono text-[9px] uppercase tracking-[0.2em] secondary mt-6 mb-10"><Info size={12} strokeWidth={1.65} /> The Physiology Atlas · v1.1 · a single-file study build</div>
    </div>
  );
}
