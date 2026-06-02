import React from "react";
import PageHero from "@/components/sections/PageHero";
import { getMetadata } from "@/lib/seo";
import { Star, MessageSquareQuote, Check } from "lucide-react";
import { TESTIMONIALS, BUSINESS_INFO } from "@/lib/constants";
import { getReviewSchema } from "@/lib/schema";

export const metadata = getMetadata({
  title: "Customer Reviews",
  description: "Read verified customer reviews and ratings for Donaldson Heating & Cooling in Manton, MI. See why our Wexford County neighbors trust our HVAC service.",
  path: "/reviews",
});

export default function ReviewsPage() {
  const schemaData = getReviewSchema();

  return (
    <>
      <PageHero
        title="Customer Reviews & Testimonials"
        description="We are committed to delivering 5-star service. Read verified feedback from home and business owners near you."
        breadcrumbs={[{ name: "Reviews" }]}
        backgroundImage="/reviews_hero.png"
      />

      {/* Review Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      {/* Summary Header */}
      <section className="py-16 px-4 sm:px-6 md:px-8 bg-white">
        <div className="max-w-4xl mx-auto border border-slate-100 rounded-2xl p-8 bg-background-ice flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left space-y-2">
            <h2 className="text-2xl font-headings font-bold text-primary">
              Wexford County&apos;s 5-Star Service Team
            </h2>
            <p className="text-xs text-slate-500 max-w-md">
              We work hard to provide transparent quotes, rapid diagnostic dispatches, and clean working conditions.
            </p>
          </div>
          
          <div className="flex flex-col items-center md:items-end space-y-1 flex-shrink-0 bg-white p-5 border border-slate-100 rounded-xl shadow-sm">
            <span className="text-3xl font-extrabold text-primary">4.9 Stars</span>
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4.5 h-4.5 fill-amber-500 text-amber-500" />
              ))}
            </div>
            <span className="text-[10px] text-slate-400 font-semibold">
              Based on 80+ reviews on Google
            </span>
          </div>
        </div>
      </section>

      {/* Full Reviews List */}
      <section className="pb-24 px-4 sm:px-6 md:px-8 bg-white">
        <div className="max-w-4xl mx-auto space-y-6">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              className="border border-slate-150 p-6 sm:p-8 rounded-xl shadow-sm space-y-4 hover:border-slate-200 transition"
            >
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <div className="flex text-amber-500">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <cite className="font-headings font-bold text-sm text-primary not-italic block">
                    {t.name}
                  </cite>
                  <span className="text-[10px] text-slate-500">
                    {t.location} • Verified Review
                  </span>
                </div>

                <div className="flex items-center space-x-1 text-xs text-slate-400 bg-slate-50 border border-slate-100 px-2 py-1 rounded">
                  <Check className="w-3.5 h-3.5 text-green-650" />
                  <span className="hidden sm:inline">Google Verified</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-650 italic leading-relaxed">
                &ldquo;{t.text}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA banner */}
      <section className="py-16 px-4 sm:px-6 md:px-8 bg-background-ice border-t border-slate-150 text-center">
        <div className="max-w-2xl mx-auto space-y-4">
          <h3 className="font-headings font-bold text-xl text-primary">
            Had Service from Us Recently?
          </h3>
          <p className="text-xs text-slate-550">
            We value your honest feedback. Leave us a review to tell us how our crew did!
          </p>
          <a
            href={`tel:${BUSINESS_INFO.phoneRaw}`}
            className="inline-block px-6 py-3 bg-primary hover:bg-slate-850 text-white font-bold rounded-lg text-xs transition"
          >
            Leave Feedback
          </a>
        </div>
      </section>
    </>
  );
}
