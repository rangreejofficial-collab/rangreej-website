"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/logo";
import { useBag } from "@/components/bag-provider";
import { Bag, Close, Menu } from "@/components/icons";
import { NAV_LINKS } from "@/lib/constants";

export function SiteHeader() {
  const pathname = usePathname();
  const { count, openBag } = useBag();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const close = () => setMenuOpen(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-500 ${
        scrolled
          ? "border-plum/10 bg-linen/92 backdrop-blur-md"
          : "border-transparent bg-linen"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`group relative py-1 text-[0.68rem] font-medium uppercase tracking-[0.18em] transition-colors duration-300 ${
                isActive(link.href) ? "text-plum" : "text-espresso/60 hover:text-plum"
              }`}
            >
              {link.label}
              <span
                className={`absolute inset-x-0 -bottom-1 mx-auto h-px bg-rose transition-all duration-300 ${
                  isActive(link.href) ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openBag}
            className="relative grid h-9 w-9 place-items-center rounded-full border border-plum/15 text-plum transition hover:border-brass hover:bg-blush"
            aria-label={`Open bag, ${count} item${count === 1 ? "" : "s"}`}
          >
            <Bag className="h-[17px] w-[17px]" />
            {count > 0 ? (
              <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-plum px-1 text-[0.55rem] text-linen">
                {count}
              </span>
            ) : null}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="grid h-9 w-9 place-items-center rounded-full border border-plum/15 text-plum transition hover:border-brass hover:bg-blush lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
          >
            {menuOpen ? <Close className="h-[17px] w-[17px]" /> : <Menu className="h-[17px] w-[17px]" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div id="mobile-nav" className="border-t border-plum/10 bg-linen lg:hidden">
          <nav aria-label="Mobile" className="mx-auto flex max-w-6xl flex-col px-5 pb-6 pt-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center justify-between border-b border-plum/10 py-3.5 font-display text-xl last:border-0 ${
                  isActive(link.href) ? "text-plum" : "text-espresso/75"
                }`}
              >
                {link.label}
                {isActive(link.href) ? (
                  <span className="h-1.5 w-1.5 rounded-full bg-rose" aria-hidden />
                ) : null}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
