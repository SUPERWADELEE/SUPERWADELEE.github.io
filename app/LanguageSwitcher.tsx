"use client";

import type { MouseEvent } from "react";

type Locale = "zh" | "en";

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const targetPath = locale === "zh" ? "/en" : "/";
  const label = locale === "zh" ? "Switch to English" : "Switch to Traditional Chinese";

  const switchLanguage = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    window.location.assign(`${targetPath}${window.location.hash}`);
  };

  return (
    <a
      className="header-icon-button header-language-button"
      href={targetPath}
      hrefLang={locale === "zh" ? "en" : "zh-Hant"}
      aria-label={label}
      title={label}
      onClick={switchLanguage}
    >
      {locale === "zh" ? "EN" : "ZH"}
    </a>
  );
}
