"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, MapPin, Menu, Phone, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { MayankLogo } from "@/components/shared/MayankLogo";

export function SiteHeader() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const [isWide, setIsWide] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const syncLayout = useCallback(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    const wasWide = header.classList.contains("is-wide");
    const supportsPopover = Object.hasOwn(HTMLElement.prototype, "popover");
    const wasOpen = supportsPopover && menu.matches(":popover-open");

    header.classList.add("is-measuring", "is-wide");
    menu.removeAttribute("popover");

    const fitsInline = inner.scrollWidth <= inner.clientWidth;

    if (!fitsInline) {
      header.classList.remove("is-wide");
      menu.setAttribute("popover", "auto");
      if (wasOpen && !wasWide && supportsPopover) {
        try {
          menu.showPopover();
        } catch {
          // Ignore if already open or detached
        }
      }
    } else {
      header.classList.add("is-wide");
      menu.removeAttribute("popover");
    }

    setIsWide(fitsInline);

    requestAnimationFrame(() => {
      header.classList.remove("is-measuring");
    });
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    const menu = menuRef.current;
    if (!header || !menu) return;

    let lastCollapsedWidth = 0;

    const measure = () => {
      const currentWidth = header.clientWidth;
      const currentlyWide = header.classList.contains("is-wide");
      if (!currentlyWide && currentWidth <= lastCollapsedWidth) {
        return;
      }
      syncLayout();
      if (!header.classList.contains("is-wide")) {
        lastCollapsedWidth = currentWidth;
      }
    };

    syncLayout();

    const observer = new ResizeObserver(() => {
      measure();
    });
    observer.observe(header);
    observer.observe(menu);

    const handleToggle = (event: Event) => {
      const toggleEvent = event as ToggleEvent;
      setIsMenuOpen(toggleEvent.newState === "open");
    };

    menu.addEventListener("toggle", handleToggle);

    return () => {
      observer.disconnect();
      menu.removeEventListener("toggle", handleToggle);
    };
  }, [syncLayout]);

  const closePopoverIfOpen = () => {
    const menu = menuRef.current;
    if (!menu) return;
    if (
      Object.hasOwn(HTMLElement.prototype, "popover") &&
      menu.matches(":popover-open")
    ) {
      menu.hidePopover();
    }
    setIsMenuOpen(false);
  };

  const isActiveRoute = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      ref={headerRef}
      className={`site-header ${
        isWide ? "is-wide" : ""
      } sticky top-0 z-30 border-b border-[#11112D]/15 bg-white/95 backdrop-blur-md`}
    >
      {/* Slim technical utility bar */}
      <div className="border-b border-white/10 bg-[#11112D] text-[11px] text-slate-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-1.5 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-1.5 font-mono uppercase tracking-[0.12em]">
            <MapPin
              className="h-3 w-3 shrink-0 text-[#C59CE0]"
              aria-hidden="true"
            />
            <span className="truncate sm:hidden">GIDC VAPI · GUJARAT</span>
            <span className="hidden sm:inline">
              GIDC VAPI, GUJARAT · INDUSTRIAL &amp; HARDWARE SUPPLY
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-4 font-mono">
            <a
              href={siteConfig.contacts[0].phoneHref}
              className="inline-flex items-center gap-1.5 whitespace-nowrap text-white transition-colors hover:text-[#D7C4E6]"
            >
              <Phone className="h-3 w-3 shrink-0 text-[#C59CE0]" aria-hidden="true" />
              <span>{siteConfig.contacts[0].phoneDisplay}</span>
            </a>
            <span className="hidden text-slate-600 sm:inline" aria-hidden="true">
              /
            </span>
            <span className="hidden whitespace-nowrap text-slate-300 sm:inline">
              GST INVOICING
            </span>
          </div>
        </div>
      </div>

      {/* Main navigation row */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={innerRef}
          className="header-inner flex h-16 items-center justify-between gap-6 sm:h-[72px]"
        >
          <Link
            href="/"
            className="inline-flex items-center py-1"
            aria-label="Mayank Enterprise Home"
          >
            <MayankLogo variant="light" />
          </Link>

          <nav className="site-nav flex items-center gap-3" aria-label="Primary">
            <button
              type="button"
              className="menu-button inline-flex min-h-[42px] items-center gap-2 rounded-[2px] border border-[#11112D]/20 bg-[#F7F5FA] px-3.5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#11112D] transition-colors hover:bg-[#ECE9F3]"
              popoverTarget="site-menu"
              popoverTargetAction="toggle"
              aria-controls="site-menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
              <span>Menu</span>
            </button>

            <ul id="site-menu" ref={menuRef} className="site-menu">
              {siteConfig.navigation.map((item) => {
                const active = isActiveRoute(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={closePopoverIfOpen}
                      className="site-nav-link relative flex min-h-[42px] items-center px-3.5 py-2 text-[13px] font-semibold tracking-wide text-[#11112D]/80 transition-colors hover:text-[#42115D]"
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
              <li
                className={
                  isWide
                    ? "ml-3"
                    : "mt-2 border-t border-[#11112D]/10 pt-2"
                }
              >
                <Link
                  href="/contact#enquiry-form"
                  onClick={closePopoverIfOpen}
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-[2px] bg-[#42115D] px-4 py-2 text-[13px] font-semibold tracking-wide text-white transition-colors hover:bg-[#6B287F]"
                >
                  <span>Request a Quote</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
