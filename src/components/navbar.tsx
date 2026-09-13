"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X, Sparkles } from "lucide-react";
import Logo from "./logo";
import { BOOKING_URL, CONTACT_URL, PHONE_HREF } from "@/lib/contact";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/packages", label: "Packages" },
  { href: "/memberships", label: "Memberships" },
  { href: CONTACT_URL, label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 w-full bg-ink border-b border-gold/15">
      <div className="container-luxe flex items-center justify-between py-4 md:py-5">
        <Logo size="sm" />

        <nav className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative text-[11px] uppercase tracking-luxe transition-colors duration-300",
                  active
                    ? "text-gold-shimmer"
                    : "text-cream-muted hover:text-cream"
                )}
              >
                {link.label}
                {active && (
                  <span className="absolute -bottom-2 left-0 right-0 h-px bg-gold" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a href={PHONE_HREF} className="ghost-btn !px-5 !py-2.5 !text-[10px]">
            <Phone className="h-3 w-3" strokeWidth={1.5} />
            Call Us
          </a>
          <Link
            href={BOOKING_URL}
            className="gold-btn !px-5 !py-2.5 !text-[10px]"
          >
            <Sparkles className="h-3 w-3" strokeWidth={1.5} />
            Book Now
          </Link>
        </div>

        <div className="md:hidden flex items-center gap-2">
          <a
            href={PHONE_HREF}
            aria-label="Call us"
            className="inline-flex h-10 w-10 items-center justify-center border border-gold/30 text-gold hover:bg-gold/10 transition"
          >
            <Phone className="h-4 w-4" strokeWidth={1.5} />
          </a>
          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="inline-flex h-10 w-10 items-center justify-center border border-gold/30 text-gold hover:bg-gold/10 transition"
          >
            <Menu className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <div className="hairline opacity-60" />

      {/* Mobile drawer */}
      <div
        className={cn(
          "md:hidden fixed inset-0 z-[60] transition-opacity duration-500",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        aria-hidden={!open}
      >
        <div
          className="absolute inset-0 bg-ink/85 backdrop-blur-xl"
          onClick={() => setOpen(false)}
        />
        <div
          className={cn(
            "absolute right-0 top-0 h-full w-[82%] max-w-sm bg-ink-800 border-l border-gold/20 p-8 flex flex-col transition-transform duration-500",
            open ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex items-center justify-between mb-12">
            <Logo size="sm" />
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="inline-flex h-9 w-9 items-center justify-center border border-gold/30 text-gold"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>

          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link, i) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "group flex items-baseline gap-4 py-4 border-b border-gold/10 transition-colors",
                    active ? "text-gold-shimmer" : "text-cream"
                  )}
                >
                  <span className="number-badge">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-2xl tracking-wide">
                    {link.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto pt-10">
            <a href={PHONE_HREF} className="ghost-btn w-full justify-center mb-3">
              <Phone className="h-3.5 w-3.5" strokeWidth={1.5} />
              Call Us
            </a>
            <Link
              href={BOOKING_URL}
              className="gold-btn w-full justify-center"
            >
              <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
              Book Your Appointment
            </Link>
            <p className="mt-6 text-[10px] uppercase tracking-luxe text-cream-muted text-center">
              Where Skin Glows & Confidence Shows
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
