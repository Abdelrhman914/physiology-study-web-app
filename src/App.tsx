import { useEffect, useState } from "react";
import {
  LayoutDashboard, BookOpen, Images, Layers3, ClipboardCheck, Puzzle, KeySquare,
  SwatchBook, ScrollText, LifeBuoy, Menu, X, ChevronRight, Check, CircleDot, FileText, ListChecks, GitCompareArrows, History,
} from "lucide-react";
import { AppProvider, useApp, PALETTE_NAME, type Route } from "./lib/store";
import Home from "./pages/Home";
import Lessons from "./pages/Lessons";
import Essay from "./pages/Essay";
import Plates from "./pages/Plates";
import Flashcards from "./pages/Flashcards";
import Exam from "./pages/Exam";
import ExamHistory from "./pages/ExamHistory";
import TrueFalse from "./pages/TrueFalse";
import Matching from "./pages/Matching";
import Comparisons from "./pages/Comparisons";
import Keys from "./pages/Keys";
import PaletteStudio from "./pages/PaletteStudio";
import Source from "./pages/Source";
import { TOTAL_LESSONS } from "./data/lessons";
import platesData from "./data/plates.json";

const NAV: { group: string; items: { id: Route; label: string; icon: typeof LayoutDashboard; badge?: string }[] }[] = [
  { group: "Overview", items: [
    { id: "home", label: "Dashboard", icon: LayoutDashboard },
    { id: "lessons", label: "The Lessons", icon: BookOpen },
  ]},
  { group: "Study", items: [
    { id: "flashcards", label: "Flashdeck", icon: Layers3 },
    { id: "plates", label: "Figure Plates", icon: Images },
    { id: "essay", label: "Essay Questions", icon: FileText },
    { id: "comparisons", label: "Compare & Contrast", icon: GitCompareArrows, badge: "20" },
  ]},
  { group: "Practice", items: [
    { id: "exam", label: "Mock Sitting", icon: ClipboardCheck, badge: "145" },
    { id: "history", label: "Exam History", icon: History },
    { id: "truefalse", label: "True / False", icon: ListChecks, badge: "54" },
    { id: "matching", label: "Matching Desk", icon: Puzzle },
    { id: "keys", label: "Printed Keys", icon: KeySquare },
  ]},
  { group: "System", items: [
    { id: "palette", label: "Palette Studio", icon: SwatchBook },
    { id: "source", label: "Provenance", icon: ScrollText },
  ]},
];

const CRUMBS: Record<Route, [string, string]> = {
  home: ["Atlas", "Dashboard"],
  lessons: ["Study", "The lessons"],
  plates: ["Study", "Figure plates"],
  flashcards: ["Study", "Flashdeck"],
  essay: ["Study", "Essay questions"],
  exam: ["Practice", "Mock sitting"],
  history: ["Practice", "Exam history"],
  truefalse: ["Practice", "True / False"],
  matching: ["Practice", "Matching desk"],
  comparisons: ["Study", "Compare & contrast"],
  keys: ["Practice", "Printed keys"],
  palette: ["System", "Palette studio"],
  source: ["System", "Provenance & colophon"],
};

function NeuronMark({ size = 38 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="12" fill="#16281F" />
      <path d="M10 33h12.5l3.5-9 5.5 20 5-15.5 3.4 4.5H54" stroke="#DCE7C6" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="54" cy="33" r="2.6" fill="#DCE7C6" />
    </svg>
  );
}

/** Engraved line-art axon drawn for the sidebar footer */
function AxonLineArt() {
  return (
    <svg viewBox="0 0 220 74" fill="none" className="w-full" role="img" aria-label="Line-art drawing of a myelinated axon">
      <g stroke="#A9BE93" strokeOpacity="0.9" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
        {/* axon trunk */}
        <path d="M6 44 H214" strokeOpacity="0.35" />
        {/* soma */}
        <circle cx="26" cy="44" r="9.5" />
        <circle cx="26" cy="44" r="3.4" />
        {/* dendrites */}
        <path d="M19 38 L10 30 M19 44 L9 44 M19 50 L10 58 M24 34.5 L22 24 M24 53.5 L22 64" />
        {/* myelin segments (2 bumps each) */}
        {[64, 92, 120, 148].map((x) => (
          <g key={x}>
            <path d={`M${x} 44 c2.2 -9.5 17.8 -9.5 20 0`} />
            <path d={`M${x} 44 c2.2 9.5 17.8 9.5 20 0`} />
            <path d={`M${x + 10} 34.5 V53.5`} strokeOpacity="0.5" />
          </g>
        ))}
        {/* nodes */}
        {[84, 112, 140, 168].map((x) => <path key={x} d={`M${x} 40 V48`} />)}
        {/* terminals */}
        <path d="M214 44 l-8 -10 M214 44 l-8 10 M214 44 l-10 0" />
        <circle cx="214" cy="34" r="2.2" /><circle cx="214" cy="54" r="2.2" /><circle cx="204" cy="44" r="2.2" />
      </g>
    </svg>
  );
}

function Shell() {
  const { route, navigate, toasts, palette } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [crumbRoot, crumbLeaf] = CRUMBS[route];

  useEffect(() => {
    document.documentElement.setAttribute("data-route", route);
    setMenuOpen(false);
  }, [route]);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onEscape);
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "?" && (e.target as HTMLElement)?.tagName !== "INPUT") setHelpOpen(true);
      if (e.key === "Escape") setHelpOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const nav = (r: Route) => () => navigate(r);

  const navButtons = (navItemClass: (active: boolean) => string, onPick: (r: Route) => void) =>
    NAV.map((section) => (
      <div key={section.group}>
        <div className="nav-group-label">{section.group}</div>
        <div className="space-y-1">
          {section.items.map(({ id, label, icon: Icon, badge }) => {
            const active = route === id;
            return (
              <button key={id} className={navItemClass(active)} onClick={() => onPick(id)} aria-current={active ? "page" : undefined} title={label}>
                <Icon size={17} strokeWidth={1.65} className="flex-none" />
                <span className="sb-text flex-1">{label}</span>
                {badge && <span className="mono text-[9px] px-1.5 py-0.5 rounded-[4px] sb-text" style={{ background: active ? "#263C2D" : "rgba(253,254,248,.12)", color: active ? "#DCE7C6" : "#DCE7C6" }}>{badge}</span>}
              </button>
            );
          })}
        </div>
      </div>
    ));

  const logoBlock = (
    <button className="logo-btn flex items-center gap-3 w-full text-left" onClick={nav("home")} aria-label="Go to dashboard">
      <NeuronMark size={40} />
      <span className="sb-logo-text leading-tight">
        <span className="block font-serif-app" style={{ color: "#F2F4E9", fontSize: "15px", letterSpacing: "-0.2px" }}>THE PHYSIOLOGY<br />ATLAS</span>
        <span className="mono block mt-1" style={{ color: "#8FAE90", fontSize: "7px", letterSpacing: "2.2px" }}>COURSE EDITION · VOL. I</span>
      </span>
    </button>
  );

  const sidebarFooter = (
    <>
      <div className="sb-lineart">
        <AxonLineArt />
        <div className="mt-2 px-1">
          <em className="font-serif-app block" style={{ fontSize: "12.5px", color: "#C7D3C5" }}>Fig. 00 — The resting axon</em>
          <span className="mono block mt-1" style={{ fontSize: "8px", letterSpacing: "1.4px", color: "#7FA082" }}>ENGRAVING · IN-BOOK p. 22</span>
        </div>
      </div>
      <button className="nav-item sb-help" onClick={() => setHelpOpen(true)} style={{ border: "1px solid rgba(220,231,198,.14)" }}>
        <LifeBuoy size={17} strokeWidth={1.65} className="flex-none" />
        <span className="sb-text flex-1 text-left">Help & shortcuts</span>
        <span className="mono text-[9px] px-1.5 py-0.5 rounded-[4px] sb-help-text" style={{ background: "rgba(253,254,248,.12)", color: "#DCE7C6" }}>?</span>
      </button>
      <div className="mono sb-help-text mt-3 px-2" style={{ fontSize: "7.5px", color: "#5F7A66", letterSpacing: "1.2px" }}>V1.0 · FIELD GUIDE PRESS · 2026</div>
    </>
  );

  return (
    <div className="app-shell" style={{ background: "var(--page)" }}>
      {/* ── Fixed left sidebar (desktop / tablet) ── */}
      <aside className="sidebar" aria-label="Primary navigation">
        <div className="mb-5">{logoBlock}</div>
        <nav className="flex flex-col gap-0.5 overflow-y-auto overflow-x-hidden -mx-1 px-1">
          {navButtons((active) => `nav-item${active ? " active" : ""}`, (r) => navigate(r))}
        </nav>
        {sidebarFooter}
      </aside>

      {/* ── Mobile slide-in menu ── */}
      {menuOpen && (
        <>
          <div className="overlay-menu" onClick={() => setMenuOpen(false)} aria-hidden="true" />
          <aside className="mobile-sidebar sidebar open" style={{ width: 280 }} aria-label="Menu">
            <div className="flex items-center justify-between mb-4">
              {logoBlock}
              <button className="btn btn-ghost !h-9 !w-9 !px-0" style={{ color: "#DCE7C6" }} onClick={() => setMenuOpen(false)} aria-label="Close menu"><X size={19} strokeWidth={1.65} /></button>
            </div>
            <nav className="flex flex-col gap-0.5 overflow-y-auto">
              {navButtons((active) => `nav-item${active ? " active" : ""}`, (r) => { navigate(r); setMenuOpen(false); })}
            </nav>
            {sidebarFooter}
          </aside>
        </>
      )}

      {/* ── Main column ── */}
      <main className="flex-1 min-w-0">
        {/* Top bar */}
        <div className="topbar h-[67px] sticky top-0 z-40 flex items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button className="btn btn-ghost !h-10 !w-10 !px-0 hamburger" style={{ display: "none" }} onClick={() => setMenuOpen(true)} aria-label="Open menu">
              <Menu size={20} strokeWidth={1.65} />
            </button>
            <nav className="flex items-center gap-2 text-[12px] min-w-0 whitespace-nowrap" aria-label="Breadcrumb">
              <span className="mono uppercase tracking-[0.18em] label-text" style={{ fontSize: "9px" }}>{crumbRoot}</span>
              <ChevronRight size={12} strokeWidth={1.65} className="secondary flex-none" />
              <span className="font-semibold heading truncate">{crumbLeaf}</span>
            </nav>
          </div>
          <div className="flex items-center gap-3 sm:gap-4 flex-none">
            <div className="hidden md:flex items-center gap-2 mono text-[9px] uppercase tracking-[0.16em] secondary">
              <span className="w-1.5 h-1.5 rounded-full inline-block animate-pulse" style={{ background: "var(--ok)" }} />
              {TOTAL_LESSONS} lessons · {platesData.length} plates · 145 MCQs · 54 T/F · 20 comparisons
            </div>
            <div className="hidden lg:flex items-center gap-1.5" title={`Palette: ${PALETTE_NAME[palette]}`}>
              <span className="w-4 h-4 rounded-full border" style={{ background: "var(--btn)", borderColor: "var(--border)" }} />
              <span className="mono text-[9px] uppercase tracking-[0.16em] secondary">{PALETTE_NAME[palette]}</span>
            </div>
            <button
              className="w-9 h-9 rounded-full flex items-center justify-center font-serif-app"
              style={{ background: "var(--sidebar)", color: "#DCE7C6", fontSize: "15px", border: "1px solid var(--border)" }}
              onClick={() => navigate("source")}
              aria-label="About this build — Provenance"
              title="About this build"
            >
              A
            </button>
          </div>
        </div>

        {/* Page body */}
        <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 pb-10">
          {route === "home" && <Home />}
          {route === "lessons" && <Lessons />}
          {route === "essay" && <Essay />}
          {route === "plates" && <Plates />}
          {route === "flashcards" && <Flashcards />}
          {route === "exam" && <Exam />}
          {route === "history" && <ExamHistory />}
          {route === "truefalse" && <TrueFalse />}
          {route === "matching" && <Matching />}
          {route === "comparisons" && <Comparisons />}
          {route === "keys" && <Keys />}
          {route === "palette" && <PaletteStudio />}
          {route === "source" && <Source />}
        </div>
      </main>

      {/* ── Toasts ── */}
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[70] flex flex-col items-center gap-2 pointer-events-none no-print">
        {toasts.map((t) => (
          <div key={t.id} className="mono text-[10.5px] uppercase tracking-[0.14em] px-4 h-9 flex items-center gap-2 rounded-[5px]"
               style={{ background: "var(--sidebar)", color: "#DCE7C6", boxShadow: "var(--shadow-pop)" }}>
            <CircleDot size={11} strokeWidth={1.65} /> {t.msg}
          </div>
        ))}
      </div>

      {/* ── Help & shortcuts modal ── */}
      {helpOpen && (
        <div className="backdrop no-print" role="dialog" aria-modal="true" aria-label="Help and shortcuts" onClick={() => setHelpOpen(false)}>
          <div className="pop w-[min(620px,94vw)] p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b hairline pb-3 mb-4">
              <h3 className="font-serif-app text-[22px] heading">Help & shortcuts</h3>
              <button className="btn btn-ghost !h-9 !w-9 !px-0" onClick={() => setHelpOpen(false)} aria-label="Close help"><X size={18} strokeWidth={1.65} /></button>
            </div>
            <p className="text-[12.5px] leading-6 mb-4" style={{ color: "var(--body)" }}>
              Everything you read here is rewritten as lessons from one private source file — <span className="mono">physiology data.zip</span> — and every sitting is graded against its printed answer keys. The raw page scans are not included in this build. Press <kbd className="mono text-[10px] px-1.5 py-0.5 rounded border" style={{ borderColor: "var(--border)", background: "var(--soft-1)" }}>?</kbd> anywhere to open this panel.
            </p>
            <div className="grid sm:grid-cols-2 gap-2 text-[12px]">
              {[
                ["?", "Open this help panel"],
                ["← →", "Turn pages / move between questions"],
                ["Space / Enter", "Flip the flashcard"],
                ["1 – 4", "Pick an answer (A–D)"],
                ["F", "Flag a question for review"],
                ["Esc", "Close any dialog"],
              ].map(([key, desc]) => (
                <div key={key as string} className="flex items-center gap-3 panel-soft px-3 py-2.5">
                  <kbd className="mono text-[11px] px-2 py-1 rounded-[4px] flex-none min-w-[44px] text-center" style={{ background: "var(--sidebar)", color: "#DCE7C6" }}>{key}</kbd>
                  <span style={{ color: "var(--body)" }}>{desc}</span>
                </div>
              ))}
            </div>
            <div className="row-line mt-4 pt-4 flex items-center justify-between gap-3">
              <p className="text-[10.5px] secondary leading-5 max-w-[380px]">Reproduced for a private study cohort. Nothing here is clinical advice.</p>
              <button className="btn btn-primary !h-9" onClick={() => setHelpOpen(false)}><Check size={15} strokeWidth={1.65} /> Got it</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}
