import { ArrowRight, Star } from "lucide-react";
import { OCCASIONS } from "@/data/siteData";
import { RevealOnScroll } from "./RevealOnScroll";

/**
 * Section 4: "Perfect for Every Occasion"
 * Features Birthday Parties, Return Gifts (prominently highlighted), and Family Time.
 */
export function OccasionsSection() {
  return (
    <section
      id="occasions"
      className="py-16 sm:py-24 bg-cream-soft/75 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="text-center max-w-2xl mx-auto space-y-3 mb-12 sm:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-pastel-peach text-pastel-peach-deep text-xs font-bold uppercase tracking-wider">
            Made for Moments Together
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink">
            Perfect for Every Occasion
          </h2>
          <p className="text-ink-muted text-base sm:text-lg">
            Whether you&apos;re hosting a lively birthday party, curating
            thoughtful return favours, or planning a cosy Sunday craft session.
          </p>
        </RevealOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {OCCASIONS.map((item, idx) => (
            <RevealOnScroll key={item.id} delayMs={idx * 100}>
              <article
                className={`group relative h-full rounded-4xl p-5 sm:p-6 border-2 flex flex-col transition-all duration-300 hover:-translate-y-1.5 clay-card-shadow ${
                  item.featured
                    ? "bg-white border-brand-coral/40 ring-4 ring-brand-peach/65"
                    : `${item.bgClass} border-white`
                }`}
              >
                {item.featured && (
                  <div className="inline-flex items-center gap-1.5 self-start mb-4 px-3.5 py-1.5 rounded-full bg-brand-coral text-white text-xs font-bold shadow-sm">
                    <Star className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    <span>Most Loved Return Gift</span>
                  </div>
                )}

                <div className="rounded-3xl overflow-hidden aspect-[4/3] mb-6 bg-cream-soft">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-ink-light">
                      {item.tagline}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                      {item.title}
                    </h3>
                    <p className="text-ink-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <a
                    href={item.ctaHref}
                    className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
                      item.featured
                        ? "bg-ink text-white hover:bg-pastel-pink-deep"
                        : "bg-white text-ink hover:bg-ink hover:text-white border border-ink/10"
                    }`}
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
