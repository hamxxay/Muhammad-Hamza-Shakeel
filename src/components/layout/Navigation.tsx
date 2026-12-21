"use client";
import { useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
export default function Navigation() {
  const [open, set] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header
      className="shell"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          toggle.current?.focus();
        }
      }}
    >
      <Link href="/" className="logo" onClick={() => set(false)}>
        MHS<span>.</span>
      </Link>
      <button
        ref={toggle}
        aria-label="Toggle navigation"
        aria-expanded={open}
        aria-controls="links"
        onClick={() => set(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav id="links" className={open ? "open" : ""}>
        {["Work", "About", "Experience", "Contact"].map((s) => (
          <Link
            key={s}
            onClick={() => set(false)}
            href={"/#" + s.toLowerCase()}
          >
            {s}
            {s === "Contact" ? " ↗" : ""}
          </Link>
        ))}
      </nav>
    </header>
  );
}
