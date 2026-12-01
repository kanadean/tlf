"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { NAV_LINKS, SITE, type NavLink } from "@/lib/site";

type ItemProps = { link: NavLink; current?: "page"; className: string; onClick?: () => void };

/** A nav entry: an in-site Link, or an external link that opens in a new tab. */
function NavItem({ link, current, className, onClick }: ItemProps) {
  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
        {link.label}
        <ArrowUpRight className="ml-0.5 inline size-3.5 align-baseline" aria-hidden="true" />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={link.href} aria-current={current} onClick={onClick} className={className}>
      {link.label}
    </Link>
  );
}

const MAIN = NAV_LINKS.filter((l) => !l.more && !l.external);
const MORE = NAV_LINKS.filter((l) => l.more);
const EXTERNAL = NAV_LINKS.filter((l) => l.external);

const DESKTOP_LINK =
  "hover:text-sindoor aria-[current=page]:text-sindoor aria-[current=page]:underline aria-[current=page]:underline-offset-8";

/** Desktop "More" dropdown: a disclosure button; Escape, an outside click or tabbing away closes it. */
function MoreMenu({ pathname }: { pathname: string }) {
  // Open state is tied to the page it was opened on, so navigating closes it
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (next: boolean | ((o: boolean) => boolean)) =>
    setOpenOn((prev) => {
      const now = typeof next === "function" ? next(prev === pathname) : next;
      return now ? pathname : null;
    });
  const wrap = useRef<HTMLLIElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const inside = MORE.some((l) => l.href === pathname);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpenOn(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenOn(null);
        button.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <li
      ref={wrap}
      className="relative"
      onBlur={(e) => {
        if (!wrap.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="more-menu"
        onClick={() => setOpen((o) => !o)}
        data-current={inside || undefined}
        className="inline-flex items-center gap-1 tracking-[inherit] uppercase hover:text-sindoor data-[current]:text-sindoor data-[current]:underline data-[current]:underline-offset-8"
      >
        More
        <ChevronDown
          className={`size-3.5 transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>
      <ul
        id="more-menu"
        hidden={!open}
        className="absolute top-full right-0 z-50 mt-4 min-w-52 border border-rule bg-paper py-2 shadow-[4px_4px_0_var(--color-rule)]"
      >
        {MORE.map((link) => (
          <li key={link.href}>
            <NavItem
              link={link}
              current={link.href === pathname ? "page" : undefined}
              onClick={() => setOpen(false)}
              className="block px-5 py-2.5 hover:bg-haldi hover:text-sindoor aria-[current=page]:text-sindoor"
            />
          </li>
        ))}
      </ul>
    </li>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // Only real pages get aria-current; "/#section" links are in-page anchors
  const current = (href: string) => (href === pathname ? "page" : undefined);

  return (
    <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3 xl:whitespace-nowrap"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/images/logos/tlf-logo.png"
            alt=""
            width={40}
            height={40}
            className="size-10"
          />
          <span className="font-display text-lg leading-tight">
            Thane <span className="text-sindoor italic">Literature</span> Festival
            <span className="sr-only"> {SITE.year}, home</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-3 text-sm tracking-[0.04em] whitespace-nowrap uppercase xl:gap-5 xl:tracking-[0.12em]">
            {MAIN.map((link) => (
              <li key={link.href}>
                <NavItem link={link} current={current(link.href)} className={DESKTOP_LINK} />
              </li>
            ))}
            <MoreMenu pathname={pathname} />
            {EXTERNAL.map((link) => (
              <li key={link.href}>
                <NavItem link={link} className={DESKTOP_LINK} />
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="-mr-2 p-2 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? (
            <X className="size-6" aria-hidden="true" />
          ) : (
            <Menu className="size-6" aria-hidden="true" />
          )}
        </button>
      </div>

      <div className="tri-rule" aria-hidden="true" />

      <nav
        id="mobile-nav"
        aria-label="Primary"
        hidden={!open}
        className="border-t border-rule bg-paper px-4 pb-6 lg:hidden"
      >
        <ul className="divide-y divide-rule">
          {MAIN.map((link) => (
            <li key={link.href}>
              <NavItem
                link={link}
                current={current(link.href)}
                onClick={() => setOpen(false)}
                className="block py-4 font-display text-2xl hover:text-sindoor aria-[current=page]:text-sindoor"
              />
            </li>
          ))}
          {/* The desktop "More" pages, grouped under a small heading */}
          <li className="py-4">
            <p className="text-xs tracking-[0.3em] text-gold-deep uppercase" id="mobile-more">
              More
            </p>
            <ul aria-labelledby="mobile-more" className="mt-1">
              {MORE.map((link) => (
                <li key={link.href}>
                  <NavItem
                    link={link}
                    current={current(link.href)}
                    onClick={() => setOpen(false)}
                    className="block py-2 pl-4 font-display text-xl hover:text-sindoor aria-[current=page]:text-sindoor"
                  />
                </li>
              ))}
            </ul>
          </li>
          {EXTERNAL.map((link) => (
            <li key={link.href}>
              <NavItem
                link={link}
                className="block py-4 font-display text-2xl hover:text-sindoor"
              />
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
