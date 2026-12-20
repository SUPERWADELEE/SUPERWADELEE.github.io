"use client";

import { useEffect, useRef } from "react";

type NavItem = {
  label: string;
  href: string;
};

export function MobileNav({ items, locale = "zh" }: { items: NavItem[]; locale?: "zh" | "en" }) {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && detailsRef.current?.open) {
        detailsRef.current.open = false;
        detailsRef.current.querySelector("summary")?.focus();
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);

  const closeMenu = () => {
    if (detailsRef.current) detailsRef.current.open = false;
  };

  return (
    <details className="mobile-nav" name="header-menu" ref={detailsRef}>
      <summary className="header-icon-button" aria-label={locale === "zh" ? "開啟網站導覽" : "Open site navigation"} title={locale === "zh" ? "網站導覽" : "Site navigation"}>
        <span className="header-icon-menu" aria-hidden="true"><i /><i /><i /></span>
      </summary>
      <nav className="mobile-nav-panel" aria-label={locale === "zh" ? "手機版主要導覽" : "Primary mobile navigation"}>
        {items.map((item, index) => (
          <a href={item.href} key={item.href} onClick={closeMenu}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <strong>{item.label}</strong>
            <i aria-hidden="true">↘</i>
          </a>
        ))}
      </nav>
    </details>
  );
}
