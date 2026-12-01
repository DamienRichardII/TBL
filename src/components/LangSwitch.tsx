"use client";
import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { applyLang, storedLang, type Lang } from "@/lib/i18n";

const OPTIONS: { code: Lang; label: string }[] = [
  { code: "fr", label: "Français" },
  { code: "en", label: "English" },
];

/** Sélecteur de langue (globe + FR/EN + menu déroulant), placé à côté du bouton Réserver. */
export function LangSwitch({ className = "" }: { className?: string }) {
  const [lang, setLang] = useState<Lang>("fr");
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = storedLang();
    setLang(s);
    if (s === "en") applyLang("en", false);
  }, []);

  useEffect(() => {
    if (!open) return;
    const away = (e: MouseEvent | TouchEvent) => { if (box.current && !box.current.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", away); document.addEventListener("touchstart", away); document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", away); document.removeEventListener("touchstart", away); document.removeEventListener("keydown", esc); };
  }, [open]);

  const pick = (l: Lang) => { setLang(l); setOpen(false); applyLang(l); };

  return (
    <div ref={box} data-no-translate className={`relative ${className}`}>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-haspopup="listbox" aria-expanded={open} aria-label="Language / Langue"
        className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-1.5 py-2 text-[11px] sm:gap-1.5 font-semibold uppercase tracking-wider text-white/90 transition hover:border-gold/60 hover:text-gold sm:px-2.5">
        <Globe size={16} strokeWidth={1.7} aria-hidden />
        <span>{lang.toUpperCase()}</span>
        <ChevronDown size={14} aria-hidden className={`transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul role="listbox" aria-label="Language / Langue" className="absolute right-0 top-full z-50 mt-2 w-40 overflow-hidden rounded-xl border border-line bg-ink/95 py-1 shadow-xl backdrop-blur-md">
          {OPTIONS.map((o) => (
            <li key={o.code} role="option" aria-selected={lang === o.code}>
              <button type="button" onClick={() => pick(o.code)} className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-[13px] transition hover:bg-white/5 ${lang === o.code ? "text-gold" : "text-white"}`}>
                <span><span className="mr-2 font-semibold tracking-wider">{o.code.toUpperCase()}</span>{o.label}</span>
                {lang === o.code && <Check size={14} aria-hidden />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
