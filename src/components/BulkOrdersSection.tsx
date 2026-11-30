"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Gift,
  MessageCircle,
  PartyPopper,
  School,
  Send,
} from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "@/data/siteData";
import { RevealOnScroll } from "./RevealOnScroll";

interface FormValues {
  name: string;
  phone: string;
  occasion: string;
  quantity: string;
  notes: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  occasion?: string;
  quantity?: string;
}

const INITIAL_FORM: FormValues = {
  name: "",
  phone: "",
  occasion: "Birthday Return Gifts",
  quantity: "",
  notes: "",
};

const OCCASION_OPTIONS = [
  "Birthday Return Gifts",
  "Birthday Party Activity Table",
  "School / Activity Centre Workshop",
  "Festive / Corporate Gifting",
  "Personal / Family Kit",
];

/**
 * Section 8: "Planning a Celebration? Make It Creative!"
 * High-conversion Bulk & Birthday Return Gift section with WhatsApp quick-chat
 * and a validated enquiry form.
 */
export function BulkOrdersSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = "Please enter your name.";
    }

    const digitsOnly = values.phone.replace(/\D/g, "");
    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      nextErrors.phone = "Please enter a valid phone or WhatsApp number.";
    }

    if (!values.occasion.trim()) {
      nextErrors.occasion = "Please choose an occasion.";
    }

    const qtyNum = Number(values.quantity);
    if (!values.quantity.trim() || Number.isNaN(qtyNum) || qtyNum < 1) {
      nextErrors.quantity = "Please enter an estimated kit quantity (1 or more).";
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedData(values);
  };

  const handleReset = () => {
    setValues(INITIAL_FORM);
    setSubmittedData(null);
  };

  const getCustomWhatsAppHref = (data: FormValues) => {
    const msg = `Hi 7 Art House! My name is ${data.name}. I'd like to enquire about ${data.quantity} DIY Art Kits for ${data.occasion}. Phone: ${data.phone}.${
      data.notes ? ` Notes: ${data.notes}` : ""
    }`;
    return buildWhatsAppUrl(msg);
  };

  return (
    <section
      id="bulk-orders"
      className="py-16 sm:py-24 bg-gradient-to-b from-pastel-peach/45 via-pastel-pink/35 to-cream relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Pitch + WhatsApp Direct CTA */}
          <RevealOnScroll className="lg:col-span-5 space-y-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-pastel-pink-deep text-xs font-bold uppercase tracking-wider shadow-sm">
              <Gift className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Bulk &amp; Birthday Orders</span>
            </span>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink leading-tight">
              Planning a Celebration? Make It Creative!
            </h2>

            <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
              Looking for unique birthday return gifts or creative activity kits
              for a group? Let&apos;s make your celebration extra special.
            </p>

            {/* Audience Highlights */}
            <div className="space-y-3 pt-1">
              <div className="flex items-start gap-3 bg-white/80 rounded-2xl p-4 border border-white shadow-sm">
                <span className="w-9 h-9 rounded-xl bg-pastel-pink text-pastel-pink-deep flex items-center justify-center shrink-0">
                  <PartyPopper className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display font-bold text-ink">
                    Memorable Birthday Return Gifts
                  </p>
                  <p className="text-sm text-ink-muted">
                    Gift-ready kits that delight both kids and parents.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-white/80 rounded-2xl p-4 border border-white shadow-sm">
                <span className="w-9 h-9 rounded-xl bg-pastel-sky text-pastel-sky-deep flex items-center justify-center shrink-0">
                  <School className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display font-bold text-ink">
                    Schools, Workshops &amp; Party Planners
                  </p>
                  <p className="text-sm text-ink-muted">
                    Easy group packs tailored to your celebration size.
                  </p>
                </div>
              </div>
            </div>
          </RevealOnScroll>

          {/* Right Interactive Enquiry Form */}
          <RevealOnScroll className="lg:col-span-7" delayMs={120}>
            <div
              id="bulk-enquiry-form"
              className="bg-white rounded-[2.25rem] p-6 sm:p-9 border-2 border-white clay-card-shadow"
            >
              {submittedData ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="text-center py-8 sm:py-10 space-y-5"
                >
                  <div className="w-16 h-16 rounded-full bg-pastel-mint text-pastel-mint-deep flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
                  </div>
                  <div className="space-y-2 max-w-md mx-auto">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                      Thank you, {submittedData.name}!
                    </h3>
                    <p className="text-ink-muted">
                      Your enquiry for{" "}
                      <strong className="text-ink">
                        {submittedData.quantity} kit
                        {Number(submittedData.quantity) === 1 ? "" : "s"}
                      </strong>{" "}
                      ({submittedData.occasion}) is ready. Our team will reach
                      out on{" "}
                      <strong className="text-ink">
                        {submittedData.phone}
                      </strong>{" "}
                      shortly.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <a
                      href={getCustomWhatsAppHref(submittedData)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-pastel-mint-deep text-white font-bold hover:bg-ink transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Send Details on WhatsApp Now</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-cream-soft text-ink font-bold hover:bg-pastel-pink/50 transition-colors"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <div className="space-y-1">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                      Request a Bulk or Party Quote
                    </h3>
                    <p className="text-sm text-ink-muted">
                      Share your event details below and we&apos;ll help you
                      pick the ideal kits.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-sm font-bold text-ink mb-1.5"
                      >
                        Your Name <span className="text-pastel-pink-deep">*</span>
                      </label>
                      <input
                        id="enquiry-name"
                        type="text"
                        placeholder="e.g., Ananya Sharma"
                        value={values.name}
                        onChange={(e) =>
                          setValues({ ...values, name: e.target.value })
                        }
                        aria-invalid={Boolean(errors.name)}
                        className="w-full rounded-2xl border border-ink/15 bg-cream/60 px-4 py-3 text-ink placeholder:text-ink-light focus:outline-none focus:ring-2 focus:ring-pastel-pink-deep focus:bg-white transition-colors"
                      />
                      {errors.name && (
                        <p className="text-xs font-semibold text-pastel-pink-deep mt-1">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-sm font-bold text-ink mb-1.5"
                      >
                        Phone / WhatsApp{" "}
                        <span className="text-pastel-pink-deep">*</span>
                      </label>
                      <input
                        id="enquiry-phone"
                        type="tel"
                        placeholder={`e.g., ${BRAND.phoneDisplay}`}
                        value={values.phone}
                        onChange={(e) =>
                          setValues({ ...values, phone: e.target.value })
                        }
                        aria-invalid={Boolean(errors.phone)}
                        className="w-full rounded-2xl border border-ink/15 bg-cream/60 px-4 py-3 text-ink placeholder:text-ink-light focus:outline-none focus:ring-2 focus:ring-pastel-pink-deep focus:bg-white transition-colors"
                      />
                      {errors.phone && (
                        <p className="text-xs font-semibold text-pastel-pink-deep mt-1">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Occasion */}
                    <div>
                      <label
                        htmlFor="enquiry-occasion"
                        className="block text-sm font-bold text-ink mb-1.5"
                      >
                        Occasion <span className="text-pastel-pink-deep">*</span>
                      </label>
                      <select
                        id="enquiry-occasion"
                        value={values.occasion}
                        onChange={(e) =>
                          setValues({ ...values, occasion: e.target.value })
                        }
                        aria-invalid={Boolean(errors.occasion)}
                        className="w-full rounded-2xl border border-ink/15 bg-cream/60 px-4 py-3 text-ink focus:outline-none focus:ring-2 focus:ring-pastel-pink-deep focus:bg-white transition-colors"
                      >
                        {OCCASION_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.occasion && (
                        <p className="text-xs font-semibold text-pastel-pink-deep mt-1">
                          {errors.occasion}
                        </p>
                      )}
                    </div>

                    {/* Quantity */}
                    <div>
                      <label
                        htmlFor="enquiry-quantity"
                        className="block text-sm font-bold text-ink mb-1.5"
                      >
                        Estimated Quantity{" "}
                        <span className="text-pastel-pink-deep">*</span>
                      </label>
                      <input
                        id="enquiry-quantity"
                        type="number"
                        min={1}
                        placeholder="e.g., 25"
                        value={values.quantity}
                        onChange={(e) =>
                          setValues({ ...values, quantity: e.target.value })
                        }
                        aria-invalid={Boolean(errors.quantity)}
                        className="w-full rounded-2xl border border-ink/15 bg-cream/60 px-4 py-3 text-ink placeholder:text-ink-light focus:outline-none focus:ring-2 focus:ring-pastel-pink-deep focus:bg-white transition-colors"
                      />
                      {errors.quantity && (
                        <p className="text-xs font-semibold text-pastel-pink-deep mt-1">
                          {errors.quantity}
                        </p>
                      )}
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {["10", "20", "35", "50"].map((preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() =>
                              setValues({ ...values, quantity: preset })
                            }
                            className={`px-2.5 py-1 rounded-full text-xs font-bold border transition-colors ${
                              values.quantity === preset
                                ? "bg-ink text-white border-ink"
                                : "bg-cream text-ink-muted border-brand-peach hover:text-ink"
                            }`}
                          >
                            {preset} kits
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Optional Notes */}
                  <div>
                    <label
                      htmlFor="enquiry-notes"
                      className="block text-sm font-bold text-ink mb-1.5"
                    >
                      Celebration Date or Theme (Optional)
                    </label>
                    <textarea
                      id="enquiry-notes"
                      rows={2}
                      placeholder="Tell us your party date, age group, or any theme ideas..."
                      value={values.notes}
                      onChange={(e) =>
                        setValues({ ...values, notes: e.target.value })
                      }
                      className="w-full rounded-2xl border border-ink/15 bg-cream/60 px-4 py-3 text-ink placeholder:text-ink-light focus:outline-none focus:ring-2 focus:ring-pastel-pink-deep focus:bg-white transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-pastel-pink-deep hover:bg-ink text-white font-bold text-base transition-colors clay-button-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Enquire for Bulk Orders</span>
                  </button>
                </form>
              )}
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
