"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle, MessageCircle } from "lucide-react";
import { FAQS, buildWhatsAppUrl } from "@/data/siteData";
import { RevealOnScroll } from "./RevealOnScroll";

/**
 * Interactive FAQ accordion addressing custom 3D name boards,
 * return gift bulk orders, kit contents, and age suitability.
 */
export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQS[0]?.id ?? "");

  return (
    <section id="faq" className="py-16 sm:py-24 bg-cream-soft/85 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="text-center max-w-2xl mx-auto space-y-3 mb-10 sm:mb-14">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-pastel-butter text-brand-sienna text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Good to Know</span>
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink">
            Questions Parents &amp; Hosts Ask
          </h2>
          <p className="text-ink-muted text-base sm:text-lg">
            Everything you need to know about custom name boards, return gift
            packs, and painting kits.
          </p>
        </RevealOnScroll>

        <div className="space-y-3.5">
          {FAQS.map((faq, idx) => {
            const isOpen = openId === faq.id;
            return (
              <RevealOnScroll key={faq.id} delayMs={idx * 50}>
                <div
                  className={`rounded-3xl border-2 transition-all duration-200 ${
                    isOpen
                      ? "bg-white border-brand-peach clay-card-shadow"
                      : "bg-white/75 border-white hover:bg-white hover:border-brand-peach/60"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? "" : faq.id)}
                    className="w-full px-5 sm:px-7 py-5 text-left flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-tangerine rounded-3xl"
                  >
                    <span className="font-display text-lg sm:text-xl font-bold text-ink">
                      {faq.question}
                    </span>
                    <span
                      className={`w-9 h-9 rounded-full shrink-0 flex items-center justify-center transition-all duration-200 ${
                        isOpen
                          ? "bg-brand-coral text-white rotate-180"
                          : "bg-cream text-ink"
                      }`}
                    >
                      <ChevronDown className="w-5 h-5" aria-hidden="true" />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-7 pb-5 text-ink-muted text-sm sm:text-base leading-relaxed border-t border-cream-warm/80 pt-3.5">
                      {faq.answer}
                    </div>
                  )}
                </div>
              </RevealOnScroll>
            );
          })}
        </div>

        <RevealOnScroll className="mt-10 text-center">
          <p className="text-sm text-ink-muted mb-3">
            Have a custom theme or party count in mind?
          </p>
          <a
            href={buildWhatsAppUrl(
              "Hi 7 Art House! I have a quick question about custom kits and themes."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-brand-peach text-sm font-bold text-ink hover:bg-pastel-peach/60 transition-colors shadow-sm"
          >
            <MessageCircle className="w-4 h-4 text-brand-sage" aria-hidden="true" />
            <span>Ask Us Directly on WhatsApp</span>
          </a>
        </RevealOnScroll>
      </div>
    </section>
  );
}
