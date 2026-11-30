import { ArrowRight, CheckCircle2, Gift, Instagram, Phone, Sparkles } from "lucide-react";
import { BRAND, THEME_PILLS, TRUST_HIGHLIGHTS } from "@/data/siteData";
import { BotanicalSprig } from "./ClayShapes";

/**
 * Section 1: Hero section with above-the-fold CTAs, trust highlights,
 * and rich handcrafted figurine painting visual.
 */
export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      {/* Warm Brand Peach / Apricot Organic Backdrop Blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 bg-brand-peach/70 blur-3xl rounded-full"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 -right-24 w-96 h-96 bg-brand-apricot/65 blur-3xl rounded-full"
      />
      {/* Brand Card-Inspired Top-Right Corner Curve & Botanical Leaf */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute -top-16 -right-12 w-72 h-72 rounded-full bg-brand-peach/50"
      />
      <BotanicalSprig
        className="pointer-events-none hidden lg:block absolute bottom-6 right-6 w-28 h-28 opacity-20"
        stroke="#98573B"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy & Conversion CTAs */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-brand-peach shadow-sm text-xs sm:text-sm font-semibold text-ink">
              <Sparkles
                className="w-4 h-4 text-brand-coral shrink-0"
                aria-hidden="true"
              />
              <span>7 Art House • Handcrafted Plaster &amp; Paint Kits</span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-ink leading-[1.05]">
              Create.{" "}
              <span className="text-brand-tangerine inline-block">Style.</span>{" "}
              <span className="text-brand-coral inline-block">Inspire.</span>
            </h1>

            <p className="text-lg sm:text-xl text-ink-muted leading-relaxed max-w-xl mx-auto lg:mx-0">
              One thoughtful DIY painting kit. Endless colourful creations.
              From custom 3D name boards to adorable sea pals, dinosaurs, and
              birthday return gifts made for joyful hands-on play.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-1">
              <a
                href="#inside-kit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-brand-coral hover:bg-ink text-white font-bold text-base transition-all duration-200 clay-button-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
              >
                <span>Explore DIY Kits</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#bulk-orders"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-white hover:bg-pastel-peach/75 text-ink border-2 border-brand-peach font-bold text-base transition-all duration-200 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-tangerine"
              >
                <Gift
                  className="w-4 h-4 text-brand-tangerine"
                  aria-hidden="true"
                />
                <span>Perfect Return Gifts</span>
              </a>
            </div>

            {/* Trust Highlights */}
            <ul className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 pt-1">
              {TRUST_HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-ink"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-brand-sage shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Direct Contact & Instagram Strip */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1 text-sm">
              <a
                href={BRAND.phoneHref}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/90 border border-ink/10 font-semibold text-ink hover:border-brand-tangerine transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-brand-tangerine" aria-hidden="true" />
                <span>{BRAND.phoneDisplay}</span>
              </a>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/90 border border-ink/10 font-semibold text-ink hover:border-brand-coral transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-brand-coral" aria-hidden="true" />
                <span>{BRAND.instagramHandle}</span>
              </a>
            </div>

            {/* Popular Theme Chips */}
            <div className="pt-2">
              <p className="text-xs font-bold uppercase tracking-wider text-ink-light mb-2.5">
                Popular Kit Themes
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                {THEME_PILLS.map((theme) => (
                  <a
                    key={theme}
                    href="#gallery"
                    className="px-3 py-1.5 rounded-full bg-cream-soft border border-brand-peach/80 text-xs font-semibold text-ink-muted hover:text-ink hover:bg-pastel-peach/75 transition-colors"
                  >
                    {theme}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Product Showcase Visual */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-xl">
              {/* Decorative pastel halo behind photo */}
              <div
                aria-hidden="true"
                className="absolute inset-4 bg-gradient-to-tr from-brand-peach via-pastel-butter to-brand-apricot clay-blob-1 scale-105 opacity-80"
              />

              {/* Main Hero Image Frame */}
              <div className="relative rounded-[2.25rem] overflow-hidden border-4 border-white clay-card-shadow bg-cream-soft aspect-[4/4.5] sm:aspect-[5/5]">
                <img
                  src="/images/painting-sea-creatures.jpg"
                  alt="Girl hand-painting colourful sea creature figurines including a dolphin, green turtle, yellow starfish, fish, and shells with paint pots"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating Editorial Accent Badges */}
              <div className="hidden sm:flex items-center gap-2.5 absolute -bottom-5 -left-4 bg-white/95 backdrop-blur-sm border border-brand-peach rounded-2xl px-4 py-3 shadow-soft animate-float-medium">
                <span className="w-9 h-9 rounded-xl bg-pastel-peach flex items-center justify-center text-brand-tangerine">
                  <Gift className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="text-left">
                  <p className="font-display text-sm font-bold text-ink leading-tight">
                    Birthday Return Gifts
                  </p>
                  <p className="text-xs text-ink-muted">
                    Custom name &amp; themed sets
                  </p>
                </div>
              </div>

              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-2 absolute -top-4 -right-3 ig-gradient border-2 border-white rounded-full px-4 py-2 shadow-soft animate-float-slow hover:scale-105 transition-transform"
              >
                <Instagram className="w-3.5 h-3.5 text-white" aria-hidden="true" />
                <span className="font-display text-xs font-bold text-white">
                  {BRAND.instagramHandle}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
