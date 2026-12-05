"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { buttonVariants } from "./ui/button";
import { cn } from "@/lib/utils";
import Image from "next/image";

// ─── Types ────────────────────────────────────────────────────────────────────

interface NavChild {
  label: string;
  description: string;
  href: string;
}

interface NavItem {
  label: string;
  href?: string;
  children?: NavChild[];
}

const NAV_ITEMS: NavItem[] = [
  { label: "Who We Are", href: "/about" },
  {
    label: "What We Do",
    children: [
      {
        label: "Gender Equity & Inclusion",
        description:
          "TBF is dedicated to dismantling barriers and fostering an environment where every individual, regardless of gender, has the opportunity to contribute and succeed.",
        href: "/focus-areas/gender-equality",
      },
      {
        label: "Youth Empowerment & Skill Development",
        description:
          "The Bancey Foundation is committed to creating equitable opportunities for young people to thrive.",
        href: "/focus-areas/youth-empowerment",
      },
      {
        label: "Climate Action & Education",
        description:
          "At The Bancey Foundation (TBF), we believe that sustainable change begins with informed action.",
        href: "/focus-areas/climate-action",
      },
    ],
  },
  { label: "Impact Stories", href: "/impact-stories" },
  { label: "Contact", href: "/contact" },
];

// ─── Icons ────────────────────────────────────────────────────────────────────

function ChevronDown({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="12"
      height="8"
      viewBox="0 0 12 8"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1 1l5 5 5-5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowRight({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1 1l16 16M17 1L1 17"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function HamburgerIcon() {
  return (
    <svg
      width="22"
      height="16"
      viewBox="0 0 22 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 1h22M0 8h22M0 15h22"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

// ─── Desktop nav link (plain) ─────────────────────────────────────────────────

function DesktopLink({ item, scrolled }: { item: NavItem; scrolled: boolean }) {
  return (
    <Link
      href={item.href ?? "#"}
      className={cn(
        "group flex items-center gap-1.5 px-3 py-2 text-[13px] font-semibold uppercase tracking-[0.06em] transition-colors duration-200",
        scrolled
          ? "text-foreground hover:text-primary"
          : "text-white hover:text-white/70",
      )}
    >
      {item.label}
    </Link>
  );
}

// ─── Desktop mega dropdown ────────────────────────────────────────────────────

function DesktopDropdown({
  item,
  isOpen,
  scrolled,
  onOpen,
  onClose,
}: {
  item: NavItem;
  isOpen: boolean;
  scrolled: boolean;
  onOpen: () => void;
  onClose: () => void;
}) {
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    onOpen();
  }, [onOpen]);

  const handleMouseLeave = useCallback(() => {
    closeTimer.current = setTimeout(onClose, 80);
  }, [onClose]);

  return (
    <div
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Trigger */}
      <button
        aria-expanded={isOpen}
        aria-haspopup="true"
        className={cn(
          "flex items-center gap-1.5 px-3 py-2 text-[13px] font-semibold uppercase tracking-[0.06em] transition-colors duration-200",
          scrolled
            ? "text-foreground hover:text-primary"
            : "text-white hover:text-white/70",
        )}
      >
        {item.label}
        <ChevronDown
          className={cn(
            "transition-transform duration-300",
            isOpen ? "rotate-180" : "rotate-0",
          )}
        />
      </button>

      {/*
        Dropdown panel — slides down from beneath the header bar.
        "fixed left-0 right-0 top-16" spans the full viewport width.
        The slide is a translateY + opacity combo, same feel as Williams F1.
      */}
      <div
        aria-hidden={!isOpen}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={cn(
          "fixed left-0 right-0 top-16 z-40",
          "bg-white shadow-xl",
          // 3px primary stripe at top — editorial accent
          "border-t-[3px] border-primary",
          "transition-all duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)]",
          isOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-3 pointer-events-none",
        )}
      >
        <div className="container py-10">
          {/* Single-col: large left-aligned links — Williams F1 style */}
          <div className="divide-y divide-border">
            {item.children?.map((child) => (
              <Link
                key={child.href}
                href={child.href}
                tabIndex={isOpen ? 0 : -1}
                onClick={onClose}
                className="group flex items-center justify-between gap-6 py-5 transition-colors duration-200"
              >
                <span className="font-heading text-[2rem] font-normal leading-tight tracking-tight text-foreground transition-colors duration-200 group-hover:text-primary">
                  {child.label}
                </span>
                <ArrowRight className="shrink-0 text-primary opacity-0 -translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Mobile panel ─────────────────────────────────────────────────────────────

function MobilePanel({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={cn(
          "fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden",
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none",
        )}
      />

      {/* Slide-in panel from right */}
      <div
        id="mobile-nav"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={cn(
          "fixed right-0 top-0 bottom-0 z-50 flex w-full max-w-sm flex-col bg-white shadow-2xl lg:hidden",
          "transition-transform duration-300 ease-[cubic-bezier(0.32,0,0.15,1)]",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        {/* Panel header */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-neutral-100 px-6">
          <Link href="/" onClick={onClose}>
            <Image
              src="/images/tbf-logo.svg"
              alt="The Bancey Foundation"
              className="h-8 w-auto"
              width={256}
              height={128}
            />
            <span className="sr-only">The Bancey Foundation</span>
          </Link>
          <button
            onClick={onClose}
            aria-label="Close navigation menu"
            className="flex h-9 w-9 items-center justify-center text-foreground transition-colors hover:text-primary"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Scrollable links */}
        <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto">
          <ul>
            {NAV_ITEMS.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const isExpanded = expanded === item.label;

              return (
                <li key={item.label} className="border-b border-neutral-100">
                  {hasChildren ? (
                    <>
                      <button
                        onClick={() =>
                          setExpanded(isExpanded ? null : item.label)
                        }
                        aria-expanded={isExpanded}
                        className="flex w-full items-center justify-between px-6 py-5 text-left"
                      >
                        <span className="text-lg font-semibold tracking-tight text-foreground">
                          {item.label}
                        </span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 text-muted-foreground transition-transform duration-200",
                            isExpanded ? "rotate-180" : "rotate-0",
                          )}
                        />
                      </button>

                      <div
                        className={cn(
                          "overflow-hidden bg-neutral-50 transition-all duration-300 ease-out",
                          isExpanded
                            ? "max-h-[600px] opacity-100"
                            : "max-h-0 opacity-0",
                        )}
                      >
                        <ul className="pb-2 pt-1">
                          {item.children!.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                onClick={onClose}
                                className="group flex items-center justify-between gap-4 px-8 py-4 transition-colors hover:bg-white"
                              >
                                <div className="flex flex-col gap-1">
                                  <span className="text-[15px] font-bold text-foreground transition-colors group-hover:text-primary">
                                    {child.label}
                                  </span>
                                  <span className="text-xs leading-snug text-muted-foreground">
                                    {child.description}
                                  </span>
                                </div>
                                <ArrowRight className="shrink-0 text-primary opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </>
                  ) : (
                    <Link
                      href={item.href ?? "#"}
                      onClick={onClose}
                      className="group flex items-center justify-between px-6 py-5 text-lg font-semibold tracking-tight text-foreground transition-colors hover:text-primary"
                    >
                      {item.label}
                      <ArrowRight className="shrink-0 text-primary opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0" />
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="shrink-0 border-t border-neutral-100 p-6">
          <Link
            href="/donate"
            onClick={onClose}
            className={cn(
              buttonVariants({ variant: "default", size: "lg" }),
              "w-full justify-center",
            )}
          >
            Donate
          </Link>
        </div>
      </div>
    </>
  );
}

// ─── Main Navbar ──────────────────────────────────────────────────────────────

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  // On non-hero pages (white background) start in light mode immediately.
  // On the homepage (which has a full-bleed dark hero) start transparent.
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // All pages have an image header — always start transparent, go light on scroll.
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleOpen = useCallback((label: string) => setOpenDropdown(label), []);
  const handleClose = useCallback(() => setOpenDropdown(null), []);

  // Nav is "light" (white bg) when scrolled OR dropdown is open
  const isLight = scrolled || !!openDropdown || mobileOpen;

  return (
    <>
      <header
        className={cn(
          // Fixed so it stays over the hero
          "fixed top-0 left-0 right-0 z-30 h-16",
          "transition-all duration-300 ease-out",
          isLight ? "bg-white shadow-sm" : "bg-transparent",
        )}
      >
        <div className="container h-full">
          <nav
            aria-label="Main navigation"
            className="flex h-full items-center justify-between"
          >
            {/* Logo — swap to white variant when transparent */}
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/images/tbf-logo.svg"
                alt="The Bancey Foundation"
                className={cn(
                  "h-8 w-auto transition-all duration-300",
                  // When nav is transparent over dark hero, invert the logo so it shows white
                  !isLight && "brightness-0 invert",
                )}
                width={256}
                height={128}
              />
              <span className="sr-only">The Bancey Foundation</span>
            </Link>

            {/* Desktop links + CTA */}
            <div className="hidden items-center gap-1 lg:flex">
              {NAV_ITEMS.map((item) =>
                item.children ? (
                  <DesktopDropdown
                    key={item.label}
                    item={item}
                    isOpen={openDropdown === item.label}
                    scrolled={isLight}
                    onOpen={() => handleOpen(item.label)}
                    onClose={handleClose}
                  />
                ) : (
                  <DesktopLink
                    key={item.label}
                    item={item}
                    scrolled={isLight}
                  />
                ),
              )}

              <Link
                href="/donate"
                className={cn(
                  buttonVariants({ variant: "default", size: "lg" }),
                  "ml-6 px-8",
                  // When transparent, use an outline style so it reads on dark hero
                  !isLight &&
                    "bg-white text-foreground hover:bg-primary hover:text-white",
                )}
              >
                Donate
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-md transition-colors lg:hidden",
                isLight
                  ? "text-foreground hover:bg-neutral-100"
                  : "text-white hover:bg-white/10",
              )}
            >
              <HamburgerIcon />
            </button>
          </nav>
        </div>
      </header>

      <MobilePanel open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
