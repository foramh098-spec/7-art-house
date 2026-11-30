import { Sparkles } from "lucide-react";
import { CREATIVE_IDEAS, HOW_IT_WORKS_STEPS } from "@/data/siteData";
import { StepIllustration } from "./ClayShapes";
import { RevealOnScroll } from "./RevealOnScroll";

/**
 * Section 5: "How It Works"
 * Playful horizontal 3-step illustrated process.
 */
export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-16 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="text-center max-w-2xl mx-auto space-y-3 mb-12 sm:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-pastel-mint text-pastel-mint-deep text-xs font-bold uppercase tracking-wider">
            Simple &amp; Joyful
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink">
            How It Works
          </h2>
          <p className="text-ink-muted text-base sm:text-lg">
            No complicated setup—just pick your favourite figures, dip your
            brush, and enjoy creating something special.
          </p>
        </RevealOnScroll>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10">
          {/* Dashed connector line on desktop */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-24 left-[18%] right-[18%] border-t-2 border-dashed border-ink/20 pointer-events-none"
          />

          {HOW_IT_WORKS_STEPS.map((step, index) => (
            <RevealOnScroll key={step.stepNumber} delayMs={index * 110}>
              <div
                className={`relative h-full rounded-4xl ${step.bgClass} border-2 border-white p-7 sm:p-8 text-center clay-card-shadow flex flex-col items-center`}
              >
                <span
                  className={`inline-flex items-center justify-center px-3.5 py-1 rounded-full bg-white font-display text-xs font-bold mb-5 shadow-sm ${step.accentClass}`}
                >
                  Step {step.stepNumber}
                </span>

                <div className="mb-5 transition-transform duration-300 hover:scale-105">
                  <StepIllustration
                    step={step.stepNumber as "01" | "02" | "03"}
                  />
                </div>

                <h3 className="font-display text-2xl font-bold text-ink mb-2.5">
                  {step.title}
                </h3>
                <p className="text-ink-muted leading-relaxed text-base">
                  {step.description}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        {/* Studio Craft & Styling Ideas */}
        <RevealOnScroll className="mt-12 sm:mt-16" delayMs={180}>
          <div className="rounded-[2.25rem] bg-white border-2 border-brand-peach/70 p-6 sm:p-8 clay-card-shadow">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-pastel-peach text-brand-tangerine flex items-center justify-center">
                  <Sparkles className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">
                    Studio Styling &amp; Craft Ideas
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-muted">
                    Simple ways to make every painting kit extra memorable
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {CREATIVE_IDEAS.map((idea) => (
                <div
                  key={idea.id}
                  className="rounded-3xl bg-cream/85 border border-cream-warm p-5 space-y-2.5"
                >
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${idea.accentClass}`}
                  >
                    {idea.tag}
                  </span>
                  <h4 className="font-display text-lg font-bold text-ink">
                    {idea.title}
                  </h4>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {idea.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
