import { ArrowRight, Sparkles } from "lucide-react";
import { BotanicalSprig } from "./ClayShapes";
import { RevealOnScroll } from "./RevealOnScroll";

/**
 * Section 9: Final Conversion CTA Banner
 * "Your Next Little Masterpiece Starts Here."
 */
export function FinalCtaSection() {
  return (
    <section id="get-kit" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <RevealOnScroll className="max-w-6xl mx-auto">
        <div className="relative rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-brand-peach via-pastel-peach to-pastel-butter border-4 border-white clay-card-shadow p-8 sm:p-14 lg:p-16 text-center">
          {/* Decorative warm circles */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 -left-12 w-44 h-44 rounded-full bg-pastel-pink/75"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-14 -right-10 w-52 h-52 rounded-full bg-pastel-mint/75"
          />
          <BotanicalSprig
            className="pointer-events-none hidden sm:block absolute bottom-4 right-5 w-24 h-24 opacity-25"
            stroke="#1A1614"
          />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 text-ink text-xs font-bold uppercase tracking-wider shadow-sm">
              <Sparkles
                className="w-3.5 h-3.5 text-brand-coral"
                aria-hidden="true"
              />
              <span>7 Art House • Ready to Create?</span>
            </span>

            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-ink leading-tight">
              Your Next Little Masterpiece Starts Here.
            </h2>

            <p className="text-lg sm:text-xl text-ink-muted">
              Bring home creativity, custom keepsakes, and screen-free fun.
            </p>

            <div className="flex items-center justify-center pt-2">
              <a
                href="#bulk-orders"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-ink hover:bg-brand-coral text-white font-bold text-base transition-colors clay-button-shadow"
              >
                <span>Order Your Kit</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
