import {
  Coffee,
  Gift,
  PartyPopper,
  Smartphone,
  Sparkles,
  Users,
} from "lucide-react";
import { WHY_CHOOSE_ITEMS, type WhyChooseItem } from "@/data/siteData";
import { RevealOnScroll } from "./RevealOnScroll";

function renderIcon(name: WhyChooseItem["iconName"]) {
  switch (name) {
    case "sparkles":
      return <Sparkles className="w-6 h-6" aria-hidden="true" />;
    case "smartphone-off":
      return <Smartphone className="w-6 h-6" aria-hidden="true" />;
    case "users":
      return <Users className="w-6 h-6" aria-hidden="true" />;
    case "party":
      return <PartyPopper className="w-6 h-6" aria-hidden="true" />;
    case "gift":
      return <Gift className="w-6 h-6" aria-hidden="true" />;
    case "coffee":
      return <Coffee className="w-6 h-6" aria-hidden="true" />;
  }
}

/**
 * Section 7: "Why Choose Our Clay Kit?"
 * Pastel bento grid highlighting benefits honestly without unverified claims.
 */
export function WhyChooseSection() {
  return (
    <section id="why-choose" className="py-16 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="text-center max-w-2xl mx-auto space-y-3 mb-12 sm:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-pastel-lavender text-brand-sienna text-xs font-bold uppercase tracking-wider">
            Why Makers Love It
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink">
            Why Choose 7 Art House?
          </h2>
          <p className="text-ink-muted text-base sm:text-lg">
            Designed to bring colour, calm, and joyful hands-on making into
            everyday routines and special celebrations.
          </p>
        </RevealOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_ITEMS.map((item, idx) => (
            <RevealOnScroll key={item.id} delayMs={idx * 70}>
              <div
                className={`h-full rounded-4xl ${item.bgClass} border-2 border-white p-6 sm:p-7 clay-card-shadow transition-transform duration-300 hover:-translate-y-1`}
              >
                <div
                  className={`w-12 h-12 rounded-2xl ${item.iconBg} ${item.iconColor} flex items-center justify-center shadow-sm mb-5`}
                >
                  {renderIcon(item.iconName)}
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-ink mb-2">
                  {item.title}
                </h3>
                <p className="text-ink-muted leading-relaxed text-sm sm:text-base">
                  {item.description}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
