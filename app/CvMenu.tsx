export function CvMenu({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isChinese = locale === "zh";

  return (
    <details className="cv-menu" name="header-menu">
      <summary className="header-icon-button" aria-label={isChinese ? "選擇履歷版本" : "Choose a resume version"} title={isChinese ? "履歷 PDF" : "Resume PDFs"}>
        <span className="header-icon-cv" aria-hidden="true">CV</span>
      </summary>
      <div className="cv-menu-panel">
        <a href="/cv/Wade_Lee_CV.pdf" target="_blank" rel="noreferrer">
          <span>{isChinese ? "精簡中文 CV" : "Condensed Chinese CV"}</span>
          <small>{isChinese ? "2 頁 ↗" : "2 pages ↗"}</small>
        </a>
        <a href="/cv/Wade_Lee_Resume.pdf" target="_blank" rel="noreferrer">
          <span>{isChinese ? "完整中文履歷" : "Full Chinese Resume"}</span>
          <small>{isChinese ? "4 頁 ↗" : "4 pages ↗"}</small>
        </a>
      </div>
    </details>
  );
}
