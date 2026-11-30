"use client";

import { useEffect, useState } from "react";
import { Instagram, Menu, MessageCircle, Phone, X } from "lucide-react";
import { BRAND, NAV_LINKS, buildWhatsAppUrl } from "@/data/siteData";
import { BrandLogo } from "./ClayShapes";

/**
 * Sticky editorial navigation bar with smooth section anchors
 * and a full accessible mobile drawer.
 */
export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-cream/90 backdrop-blur-md border-b border-ink/10 shadow-sm"
          : "bg-cream/70 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Brand Logo */}
          <a
            href="#hero"
            onClick={closeMenu}
            aria-label={`${BRAND.name} — ${BRAND.tagline}`}
            className="flex items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-coral rounded-2xl pr-2 py-1 transition-transform duration-300 group-hover:scale-[1.02]"
          >
            <BrandLogo showTagline={false} />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 bg-white/85 border border-ink/10 rounded-full px-2 py-1.5 shadow-sm"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3.5 py-1.5 rounded-full text-sm font-semibold text-ink-muted hover:text-ink hover:bg-pastel-peach/65 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-tangerine"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={`Follow ${BRAND.name} (${BRAND.instagramHandle})`}
              aria-label={`Follow ${BRAND.name} on Instagram (${BRAND.instagramHandle})`}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full text-white ig-gradient hover:opacity-90 transition-opacity shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-coral"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold text-brand-sage bg-pastel-mint hover:bg-pastel-mint/80 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-sage"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <a
              href="#bulk-orders"
              className="inline-flex items-center px-5 py-2.5 rounded-full text-sm font-bold text-white bg-ink hover:bg-brand-coral transition-colors clay-button-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-coral"
            >
              Get Your Kit
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-white border border-ink/10 text-ink hover:bg-pastel-pink/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-pastel-pink-deep"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-ink/10 bg-cream/95 backdrop-blur-md px-4 pt-4 pb-6 shadow-soft"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="px-4 py-3 rounded-2xl text-base font-semibold text-ink hover:bg-pastel-pink/45 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 pt-4 border-t border-ink/10 space-y-2.5">
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full text-sm font-bold text-white ig-gradient"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
                <span>{BRAND.instagramHandle}</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full text-sm font-bold text-brand-sage bg-pastel-mint"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={BRAND.phoneHref}
                onClick={closeMenu}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full text-xs font-bold text-ink bg-white border border-ink/10"
              >
                <Phone className="w-3.5 h-3.5 text-brand-tangerine" aria-hidden="true" />
                <span>{BRAND.phoneDisplay}</span>
              </a>
              <a
                href="#bulk-orders"
                onClick={closeMenu}
                className="inline-flex items-center justify-center px-4 py-3 rounded-full text-sm font-bold text-white bg-ink"
              >
                Enquire Now
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
