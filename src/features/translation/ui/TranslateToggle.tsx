import type { MouseEvent } from "react";
import { useTranslation } from "react-i18next";

interface TranslateToggleProps {
  isTranslated: boolean;
  isLoading: boolean;
  isError: boolean;
  onToggle: () => void;
  className?: string;
}

export default function TranslateToggle({ isTranslated, isLoading, isError, onToggle, className = "" }: TranslateToggleProps) {
  const { t } = useTranslation();

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    onToggle();
  };

  const label = isLoading
    ? t("translation.translating")
    : isError
      ? t("translation.failed")
      : isTranslated
        ? t("translation.showOriginal")
        : t("translation.translate");

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isLoading}
      className={`inline-flex items-center gap-1 text-xs font-medium text-primary transition-opacity hover:opacity-80 disabled:opacity-60 ${className}`}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m5 8 6 6" />
        <path d="m4 14 6-6 2-3" />
        <path d="M2 5h12" />
        <path d="M7 2h1" />
        <path d="m22 22-5-10-5 10" />
        <path d="M14 18h6" />
      </svg>
      {label}
    </button>
  );
}
