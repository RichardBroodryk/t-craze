"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { menu } from "@/lib/menu";
import Flag from "@/components/Flag";

// Main menu: dropdowns on desktop, a tap-to-open panel on phones.
export default function MainNav() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const ref = useRef<HTMLElement>(null);

  // Close everything when the page changes.
  useEffect(() => {
    setOpen(null);
    setMobileOpen(false);
  }, [pathname]);

  // Close a dropdown when clicking outside it or pressing Escape.
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(null);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <nav className={`mainnav${mobileOpen ? " is-open" : ""}`} aria-label="Main" ref={ref}>
      <button
        type="button"
        className="mainnav-toggle"
        aria-expanded={mobileOpen}
        aria-controls="mainnav-panel"
        onClick={() => setMobileOpen((v) => !v)}
      >
        <span className="mainnav-burger" aria-hidden="true" />
        Menu
      </button>

      <ul className="mainnav-panel" id="mainnav-panel">
        {menu.map((section) =>
          section.items ? (
            <li
              key={section.label}
              className={`mainnav-item has-menu${open === section.label ? " is-open" : ""}`}
              onMouseEnter={() => setOpen(section.label)}
              onMouseLeave={() => setOpen(null)}
            >
              <button
                type="button"
                className="mainnav-link"
                aria-expanded={open === section.label}
                onClick={() => setOpen(open === section.label ? null : section.label)}
              >
                {section.label}
                <span className="mainnav-caret" aria-hidden="true">▾</span>
              </button>
              <div className="mainnav-menu">
                <ul>
                  {section.items.map((item) =>
                    item.href ? (
                      <li key={item.label}>
                        <Link href={item.href}>
                          <strong>{item.cc && <Flag cc={item.cc} />}{item.label}</strong>
                          {item.note && <span>{item.note}</span>}
                        </Link>
                      </li>
                    ) : (
                      <li key={item.label} className="is-soon">
                        <strong>
                          {item.cc && <Flag cc={item.cc} />}{item.label} <em>Soon</em>
                        </strong>
                        {item.note && <span>{item.note}</span>}
                      </li>
                    )
                  )}
                </ul>
              </div>
            </li>
          ) : (
            <li key={section.label} className="mainnav-item">
              <Link className="mainnav-link" href={section.href!}>
                {section.label}
              </Link>
            </li>
          )
        )}
      </ul>
    </nav>
  );
}
