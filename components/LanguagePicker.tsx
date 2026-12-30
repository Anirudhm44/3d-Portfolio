"use client";

import { LANGUAGES, type Lang } from "@/lib/i18n";
import { useLanguage } from "@/components/LanguageProvider";

const LABELS: Record<Lang, string> = {
  en: "EN",
  ta: "தமிழ்",
};

// Compact EN | தமிழ் segmented toggle, styled to match the season picker and
// the GitHub button in the header. The chosen language is persisted in
// localStorage via the provider.
export default function LanguagePicker({
  className = "",
}: {
  className?: string;
}) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      className={`inline-flex items-center p-1 rounded-full bg-ink-2/60 backdrop-blur-sm border border-ink-3 whitespace-nowrap ${className}`}
      role="group"
      aria-label={t("picker.language")}
    >
      {LANGUAGES.map((code, index) => {
        const active = lang === code;
        return (
          <div key={code} className="inline-flex items-center">
            {index > 0 && (
              <span
                aria-hidden
                className="mx-0.5 text-[10px] text-ice-500/60 select-none"
              >
                |
              </span>
            )}
            <button
              type="button"
              onClick={() => setLang(code)}
              data-cursor="hover"
              aria-pressed={active}
              lang={code}
              className={`inline-flex items-center justify-center px-2.5 h-6 rounded-full text-[11px] font-semibold transition-all duration-200 ${
                code === "ta"
                  ? "tracking-normal leading-[1.2]"
                  : "tracking-wider uppercase leading-none"
              } ${
                active
                  ? "bg-ice-100 text-background"
                  : "text-ice-300 hover:text-ice-50"
              }`}
            >
              {LABELS[code]}
            </button>
          </div>
        );
      })}
    </div>
  );
}
