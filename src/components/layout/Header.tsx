"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeSwitch } from "@/components/ui/ThemeSwitch";
import { navigation } from "@/data/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > window.innerHeight * 0.6);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    // 画面を広げてメニューボタンが消えたときに、メニューだけが残らないようにする
    const wide = window.matchMedia("(min-width: 1024px)");
    const handleWide = () => wide.matches && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    wide.addEventListener("change", handleWide);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
      wide.removeEventListener("change", handleWide);
    };
  }, [open]);

  return (
    <header className={`site-header ${scrolled && !open ? "site-header--scrolled" : ""}`}>
      <div className="shell flex h-18 items-center justify-between">
        <a href="#top" onClick={() => setOpen(false)} className="flex items-baseline gap-2.5 text-ink">
          <span className="font-mincho text-lg font-semibold tracking-[0.12em]">謹賀新年</span>
          <span className="font-display text-xl">2027</span>
        </a>
        <nav aria-label="メインナビゲーション" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-9 text-sm">
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="nav-link">
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" className="nav-link nav-link--gold">
                相談する
              </a>
            </li>
          </ul>
        </nav>
        <div className="max-lg:ml-auto lg:ml-7">
          <ThemeSwitch />
        </div>
        <button
          ref={toggleRef}
          type="button"
          className="-mr-3 ml-1 grid size-12 place-items-center text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "メニューを閉じる" : "メニューを開く"}</span>
          {open ? <X aria-hidden strokeWidth={1.4} /> : <Menu aria-hidden strokeWidth={1.4} />}
        </button>
      </div>
      <nav id="mobile-menu" aria-label="モバイルナビゲーション" hidden={!open} className="mobile-menu lg:hidden">
        <ul>
          {[...navigation, { href: "#contact", label: "相談する" }].map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
