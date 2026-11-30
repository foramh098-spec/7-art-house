"use client";

import { useState } from "react";
import {
  BookOpen,
  Box,
  Palette,
  Sparkles,
  Wrench,
} from "lucide-react";
import { KIT_FEATURES } from "@/data/siteData";
import { RevealOnScroll } from "./RevealOnScroll";

const FEATURE_ICONS = [Palette, Wrench, Sparkles, BookOpen, Box];

/**
 * Section 3: "What's Inside the Kit?"
 * Interactive flat-lay product showcase with synchronized hover/click hotspots.
 * Strictly avoids inventing quantities, materials, or certifications.
 */
export function InsideKitSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeFeature = KIT_FEATURES[activeIndex];

  return (
    <section id="inside-kit" className="py-16 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="text-center max-w-2xl mx-auto space-y-3 mb-12 sm:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-pastel-peach text-brand-tangerine text-xs font-bold uppercase tracking-wider">
            Thoughtfully Curated
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink">
            What&apos;s Inside the Kit?
          </h2>
          <p className="text-ink-muted text-base sm:text-lg">
            Everything needed for joyful painting and personalisation, right out
            of the box. Hover or tap any highlight to explore.
          </p>
        </RevealOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Large Kit Visual with Interactive Pins */}
          <RevealOnScroll className="lg:col-span-7">
            <div className="relative rounded-[2.25rem] overflow-hidden border-4 border-white clay-card-shadow bg-cream-soft aspect-[10/9]">
              <img
                src="/images/custom-name-kit.jpg"
                alt="Custom 3D name canvas kit reading RUTVIK with a car, hippo, teddy bear figurines, and a 6-colour paint strip"
                className="w-full h-full object-cover"
              />

              {/* Interactive Hotspot Pins */}
              {KIT_FEATURES.map((feature, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={feature.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    aria-label={`Inspect ${feature.title}`}
                    style={{
                      top: feature.pinPosition.top,
                      left: feature.pinPosition.left,
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full font-display text-sm font-bold border-2 border-white shadow-md transition-all duration-200 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
                      isActive
                        ? "bg-ink text-white scale-110 ring-4 ring-pastel-pink/70"
                        : "bg-white/95 text-ink hover:scale-110"
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}

              {/* Top-Right Custom Name Ribbon */}
              <div className="absolute top-4 right-4 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-sm border border-brand-peach text-xs font-bold text-ink shadow-sm">
                Customised with Any Name
              </div>

              {/* Bottom Spotlight Caption (Desktop Overlay) */}
              <div className="hidden sm:block absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md border border-ink/10 rounded-2xl p-4 shadow-soft transition-all">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-display text-base font-bold text-ink">
                      {activeIndex + 1}. {activeFeature.title}
                    </p>
                    <p className="text-sm text-ink-muted">
                      {activeFeature.description}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 px-3 py-1 rounded-full text-xs font-bold ${activeFeature.accentBg} ${activeFeature.accentText}`}
                  >
                    Included
                  </span>
                </div>
              </div>
            </div>

            {/* Mobile Active Spotlight Card */}
            <div className="sm:hidden mt-4 bg-white border border-brand-peach rounded-2xl p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-display text-base font-bold text-ink">
                    {activeIndex + 1}. {activeFeature.title}
                  </p>
                  <p className="text-sm text-ink-muted mt-0.5">
                    {activeFeature.description}
                  </p>
                </div>
                <span
                  className={`shrink-0 px-2.5 py-1 rounded-full text-[11px] font-bold ${activeFeature.accentBg} ${activeFeature.accentText}`}
                >
                  Included
                </span>
              </div>
            </div>
          </RevealOnScroll>

          {/* Interactive Component List */}
          <div className="lg:col-span-5 space-y-3.5">
            {KIT_FEATURES.map((feature, idx) => {
              const Icon = FEATURE_ICONS[idx] ?? Sparkles;
              const isActive = idx === activeIndex;

              return (
                <RevealOnScroll key={feature.id} delayMs={idx * 60}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`w-full text-left rounded-3xl p-4 sm:p-5 border-2 transition-all duration-200 flex items-start gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-pastel-pink-deep ${
                      isActive
                        ? "bg-white border-ink/20 clay-card-shadow -translate-y-0.5"
                        : "bg-cream-soft/75 border-transparent hover:bg-white hover:border-ink/10"
                    }`}
                  >
                    <span
                      className={`w-11 h-11 rounded-2xl shrink-0 flex items-center justify-center transition-transform ${
                        feature.accentBg
                      } ${feature.accentText} ${isActive ? "scale-105" : ""}`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-ink-light">
                          0{idx + 1}
                        </span>
                        <h3 className="font-display text-lg font-bold text-ink">
                          {feature.title}
                        </h3>
                      </div>
                      <p className="text-sm text-ink-muted leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </button>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
