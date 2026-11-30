import { DISCOVER_CARDS } from "@/data/siteData";
import { ClaySquiggle } from "./ClayShapes";
import { RevealOnScroll } from "./RevealOnScroll";

/**
 * Section 2: "More Than Just Clay. It's an Experience."
 * Showcases the 3 primary use cases: Creative Fun, Return Gifts, and Relax & Unwind.
 */
export function DiscoverSection() {
  return (
    <section id="discover" className="py-16 sm:py-24 bg-cream-soft/70 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="text-center max-w-2xl mx-auto space-y-4 mb-12 sm:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-pastel-peach text-brand-tangerine text-xs font-bold uppercase tracking-wider">
            Discover 7 Art House
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink leading-tight">
            More Than Just Craft. It&apos;s an Experience.
          </h2>
          <ClaySquiggle className="w-28 mx-auto" color="#EB7124" />
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {DISCOVER_CARDS.map((card, index) => (
            <RevealOnScroll key={card.id} delayMs={index * 100}>
              <article
                className={`group h-full rounded-4xl ${card.bgClass} border-2 border-white p-5 sm:p-6 clay-card-shadow transition-all duration-300 hover:-translate-y-1.5 flex flex-col`}
              >
                <div className="relative rounded-3xl overflow-hidden aspect-[4/3] mb-6 bg-white">
                  <img
                    src={card.image}
                    alt={card.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    className={`absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-xs font-bold shadow-sm ${card.badgeClass}`}
                  >
                    {card.badge}
                  </span>
                </div>

                <div className="space-y-2.5 flex-1 flex flex-col">
                  <h3 className="font-display text-2xl font-bold text-ink">
                    {card.title}
                  </h3>
                  <p className="text-ink-muted leading-relaxed text-base">
                    {card.description}
                  </p>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
