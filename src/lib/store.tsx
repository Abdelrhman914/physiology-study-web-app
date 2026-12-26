import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { PALETTES, type PaletteId } from "./palettes";

export type Route =
  | "home" | "lessons" | "plates" | "flashcards" | "exam" | "truefalse" | "matching" | "comparisons"
  | "essay" | "keys" | "palette" | "source";

export interface ExamConfig { section: "all" | "intro" | "nerve" | "ans" | "blood"; count: number; timed: boolean; immediate: boolean; }

interface AppCtx {
  route: Route;
  navigate: (r: Route, payload?: { sectionId?: string }) => void;
  palette: PaletteId;
  setPalette: (p: PaletteId) => void;
  bookmarks: string[];
  toggleBookmark: (id: string) => void;
  readSections: string[];
  toggleRead: (id: string) => void;
  essaysDone: string[];
  toggleEssayDone: (id: string) => void;
  bestScore: number | null;
  attempts: number;
  recordExam: (correct: number, total: number) => void;
  toast: (msg: string) => void;
  toasts: { id: number; msg: string }[];
  examConfig: ExamConfig;
  setExamConfig: (c: ExamConfig) => void;
  sectionFocus: string | null;
  clearSectionFocus: () => void;
}

const Ctx = createContext<AppCtx | null>(null);

const ls = {
  get(k: string, fallback: string) { try { return window.localStorage.getItem(k) ?? fallback; } catch { return fallback; } },
  set(k: string, v: string) { try { window.localStorage.setItem(k, v); } catch { /* noop */ } },
};

const readList = (k: string): string[] => {
  try { const v = JSON.parse(ls.get(k, "[]")); return Array.isArray(v) ? v : []; } catch { return []; }
};

let toastId = 1;

export function AppProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<Route>("home");
  const [sectionFocus, setSectionFocus] = useState<string | null>(null);
  const [palette, setPaletteState] = useState<PaletteId>(() => (ls.get("phys-atlas-palette", "field") as PaletteId));
  const [bookmarks, setBookmarks] = useState<string[]>(() => readList("phys-atlas-bookmarks"));
  const [readSections, setReadSections] = useState<string[]>(() => readList("phys-atlas-read"));
  const [essaysDone, setEssaysDone] = useState<string[]>(() => readList("phys-atlas-essays"));
  const [bestScore, setBestScore] = useState<number | null>(() => {
    const v = ls.get("phys-atlas-best", "");
    return v === "" ? null : Number(v);
  });
  const [attempts, setAttempts] = useState<number>(() => Number(ls.get("phys-atlas-attempts", "0")));
  const [toasts, setToasts] = useState<{ id: number; msg: string }[]>([]);
  const [examConfig, setExamConfig] = useState<ExamConfig>({ section: "all", count: 20, timed: true, immediate: false });

  useEffect(() => {
    document.documentElement.setAttribute("data-palette", palette);
    ls.set("phys-atlas-palette", palette);
  }, [palette]);

  const setPalette = useCallback((p: PaletteId) => setPaletteState(p), []);

  const toggleBookmark = useCallback((id: string) => {
    setBookmarks((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      ls.set("phys-atlas-bookmarks", JSON.stringify(next));
      return next;
    });
  }, []);

  const toggleRead = useCallback((id: string) => {
    setReadSections((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      ls.set("phys-atlas-read", JSON.stringify(next));
      return next;
    });
  }, []);

  const toggleEssayDone = useCallback((id: string) => {
    setEssaysDone((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      ls.set("phys-atlas-essays", JSON.stringify(next));
      return next;
    });
  }, []);

  const recordExam = useCallback((correct: number, total: number) => {
    const pct = total === 0 ? 0 : Math.round((correct / total) * 100);
    setAttempts((a) => { ls.set("phys-atlas-attempts", String(a + 1)); return a + 1; });
    setBestScore((prev) => {
      const next = prev === null ? pct : Math.max(prev, pct);
      ls.set("phys-atlas-best", String(next));
      return next;
    });
  }, []);

  const toast = useCallback((msg: string) => {
    const id = toastId++;
    setToasts((t) => [...t.slice(-1), { id, msg }]);
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2400);
  }, []);

  const navigate = useCallback((r: Route, payload?: { sectionId?: string }) => {
    setRoute(r);
    setSectionFocus(r === "lessons" && payload?.sectionId ? payload.sectionId : null);
    window.scrollTo({ top: 0 });
  }, []);

  const clearSectionFocus = useCallback(() => setSectionFocus(null), []);

  const value = useMemo<AppCtx>(() => ({
    route, navigate, palette, setPalette, bookmarks, toggleBookmark,
    readSections, toggleRead, essaysDone, toggleEssayDone,
    bestScore, attempts, recordExam, toast, toasts, examConfig, setExamConfig,
    sectionFocus, clearSectionFocus,
  }), [route, navigate, palette, setPalette, bookmarks, toggleBookmark, readSections, toggleRead, essaysDone, toggleEssayDone, bestScore, attempts, recordExam, toast, toasts, examConfig, sectionFocus, clearSectionFocus]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}

export const PALETTE_NAME = Object.fromEntries(PALETTES.map((p) => [p.id, p.name])) as Record<PaletteId, string>;
