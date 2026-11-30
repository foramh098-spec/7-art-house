"use client";

import { useEffect, useState } from "react";
import { Expand, MessageCircle, X } from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  buildWhatsAppUrl,
  type GalleryCategory,
  type GalleryItem,
} from "@/data/siteData";
import { ClaySquiggle } from "./ClayShapes";
import { RevealOnScroll } from "./RevealOnScroll";

/**
 * Section 6: "Little Hands. Big Imagination."
 * Masonry-inspired gallery with category filtering, hover animations,
 * and an accessible lightbox preview modal.
 */
export function GallerySection() {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>("All");
  const [previewItem, setPreviewItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!previewItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewItem(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previewItem]);

  const visibleItems =
    selectedCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-cream-soft/75 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="text-center max-w-2xl mx-auto space-y-4 mb-10">
          <span className="inline-block px-4 py-1.5 rounded-full bg-pastel-pink text-brand-coral text-xs font-bold uppercase tracking-wider">
            Creative Showcase
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink">
            Little Hands. Big Imagination.
          </h2>
          <p className="text-ink-muted text-base sm:text-lg">
            Explore our handcrafted figurines and kits—sea creatures, custom
            3D name boards, dinosaurs, vehicles, blooms, and festive favourites.
          </p>
          <ClaySquiggle className="w-28 mx-auto" color="#EF4322" />
        </RevealOnScroll>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter gallery creations by category"
          className="flex flex-wrap items-center justify-center gap-2 mb-10"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            const count =
              category === "All"
                ? GALLERY_ITEMS.length
                : GALLERY_ITEMS.filter((i) => i.category === category).length;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isSelected}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-bold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
                  isSelected
                    ? "bg-ink text-white shadow-sm"
                    : "bg-white text-ink-muted hover:text-ink hover:bg-pastel-peach/65 border border-ink/10"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`ml-1.5 text-xs ${
                    isSelected ? "text-brand-apricot" : "text-ink-light"
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Masonry Columns */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {visibleItems.map((item) => (
            <figure
              key={item.id}
              className="break-inside-avoid group relative rounded-4xl overflow-hidden bg-white border-4 border-white clay-card-shadow cursor-pointer"
            >
              <button
                type="button"
                onClick={() => setPreviewItem(item)}
                aria-label={`View larger image of ${item.title}`}
                className="w-full text-left block focus:outline-none focus-visible:ring-2 focus-visible:ring-pastel-pink-deep"
              >
                <div className={`relative overflow-hidden ${item.aspectClass}`}>
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Subtle gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-ink/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <span
                    className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold shadow-sm ${item.badgeBg}`}
                  >
                    {item.subtitle}
                  </span>

                  <span className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 text-ink flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0 shadow-sm">
                    <Expand className="w-4 h-4" aria-hidden="true" />
                  </span>

                  <figcaption className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    <p className="font-display text-xl font-bold leading-tight">
                      {item.title}
                    </p>
                    <p className="text-xs text-white/90 mt-0.5">
                      Tap to inspect detail
                    </p>
                  </figcaption>
                </div>
              </button>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {previewItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={previewItem.title}
          onClick={() => setPreviewItem(null)}
          className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full bg-cream rounded-4xl p-4 sm:p-6 border-4 border-white shadow-soft-lg"
          >
            <button
              type="button"
              onClick={() => setPreviewItem(null)}
              aria-label="Close image preview"
              className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-white text-ink shadow-md flex items-center justify-center hover:bg-pastel-pink transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="rounded-3xl overflow-hidden bg-white max-h-[70vh]">
              <img
                src={previewItem.image}
                alt={previewItem.alt}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
              <div>
                <h3 className="font-display text-2xl font-bold text-ink">
                  {previewItem.title}
                </h3>
                <p className="text-sm text-ink-muted">{previewItem.subtitle}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={buildWhatsAppUrl(
                    `Hi 7 Art House! I'd love to enquire about "${previewItem.title}".`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-brand-sage text-white text-sm font-bold hover:bg-ink transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <a
                  href="#bulk-orders"
                  onClick={() => setPreviewItem(null)}
                  className="px-5 py-2.5 rounded-full bg-brand-coral text-white text-sm font-bold hover:bg-ink transition-colors"
                >
                  Bulk Quote
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
