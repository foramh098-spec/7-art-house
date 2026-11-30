import { Instagram, MapPin, MessageCircle, Phone } from "lucide-react";
import { BRAND, NAV_LINKS, buildWhatsAppUrl } from "@/data/siteData";
import { BrandLogo } from "./ClayShapes";

/**
 * Section 10: Footer featuring 7 Art House brand mark, quick links,
 * verified phone & WhatsApp contact, Instagram handle & scannable QR card.
 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ink text-cream pt-16 pb-10 rounded-t-[2.5rem] sm:rounded-t-[3.5rem]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <a href="#hero" className="inline-block">
              <BrandLogo variant="light" />
            </a>

            <p className="text-sm sm:text-base text-cream/80 leading-relaxed max-w-md">
              Handcrafted plaster figurines, personalised 3D name boards, and
              creative DIY painting kits crafted for joyful play, birthday
              return gifts, and relaxing moments.
            </p>

            {/* Social / Messaging Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow ${BRAND.name} on Instagram (${BRAND.instagramHandle})`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full ig-gradient text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-sm"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
                <span>Follow {BRAND.instagramHandle}</span>
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Chat with ${BRAND.name} on WhatsApp`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/15 hover:bg-brand-sage text-white text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-display text-lg font-bold text-white">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-cream/80">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-brand-apricot transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info + Instagram QR */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-display text-lg font-bold text-white">
              Contact &amp; Connect
            </h3>
            <div className="flex items-start justify-between gap-4">
              <ul className="space-y-3 text-sm text-cream/85">
                <li>
                  <a
                    href={BRAND.phoneHref}
                    className="inline-flex items-center gap-2.5 hover:text-brand-apricot transition-colors font-semibold"
                  >
                    <Phone
                      className="w-4 h-4 text-brand-apricot shrink-0"
                      aria-hidden="true"
                    />
                    <span>{BRAND.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-brand-apricot transition-colors font-semibold"
                  >
                    <Instagram
                      className="w-4 h-4 text-brand-peach shrink-0"
                      aria-hidden="true"
                    />
                    <span>{BRAND.instagramHandle}</span>
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin
                    className="w-4 h-4 text-pastel-mint shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{BRAND.location}</span>
                </li>
              </ul>

              {/* Scannable Instagram QR Card */}
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`Scan or click to follow ${BRAND.instagramHandle}`}
                className="shrink-0 bg-cream rounded-2xl p-2 border-2 border-brand-apricot shadow-sm hover:scale-105 transition-transform text-center"
              >
                <img
                  src="/images/instagram-qr.png"
                  alt={`QR code for ${BRAND.instagramHandle} Instagram page`}
                  className="w-20 h-20 object-contain rounded-lg"
                />
                <span className="block text-[10px] font-bold text-ink mt-1">
                  Scan to Follow
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-cream/65">
          <p>
            &copy; {currentYear} {BRAND.name}. All rights reserved.
          </p>
          <p>Create &bull; Style &bull; Inspire</p>
        </div>
      </div>
    </footer>
  );
}
