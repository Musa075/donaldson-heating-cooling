"use client";

import React, { useState } from "react";
import { Star, ChevronLeft, ChevronRight, MessageSquareQuote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";

export default function CustomerReviews() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 bg-white" id="reviews">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Ratings Summary & Header */}
          <div className="lg:col-span-4 space-y-6 text-center lg:text-left">
            <span className="text-secondary font-semibold text-xs uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full inline-block">
              Client Feedback
            </span>
            <h2 className="text-3xl sm:text-4xl font-headings font-bold text-primary leading-tight">
              What Our Customers Say About Us
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed">
              We take pride in our service. Check out our latest ratings and reviews from homeowners throughout Northern Michigan.
            </p>

            {/* Google Rating Showcase */}
            <div className="bg-background-ice border border-slate-100 p-6 rounded-xl inline-flex flex-col items-center lg:items-start space-y-2">
              <div className="flex items-center space-x-1.5">
                <span className="text-3xl font-extrabold text-primary">4.9</span>
                <span className="text-xs text-slate-500 font-semibold">/ 5.0</span>
              </div>
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-500 text-amber-500" />
                ))}
              </div>
              <span className="text-[11px] text-slate-450 font-medium">
                Based on 80+ reviews on Google
              </span>
            </div>
          </div>

          {/* Right Column: Carousel */}
          <div className="lg:col-span-8 relative">
            <div className="absolute -top-12 -left-6 text-slate-100 opacity-80 pointer-events-none hidden sm:block">
              <MessageSquareQuote className="w-24 h-24 rotate-180" />
            </div>

            {/* Carousel Card Container */}
            <div className="bg-background-ice border border-slate-150 p-8 md:p-12 rounded-2xl relative shadow-sm min-h-[250px] flex flex-col justify-between overflow-hidden">
              
              {/* Star rating */}
              <div className="flex text-amber-500 mb-6">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                ))}
              </div>

              {/* Review Text */}
              <blockquote className="text-slate-700 font-medium italic text-base md:text-lg leading-relaxed mb-6">
                &ldquo;{current.text}&rdquo;
              </blockquote>

              {/* Customer Author info */}
              <div className="flex justify-between items-center pt-6 border-t border-slate-200/60">
                <div className="flex items-center space-x-3.5">
                  <div className="w-10 h-10 rounded-full bg-primary text-secondary font-bold text-sm flex items-center justify-center border-t border-accent">
                    {current.name.split(" ")[0][0]}
                  </div>
                  <div>
                    <cite className="font-headings font-bold text-sm text-primary not-italic block">
                      {current.name}
                    </cite>
                    <span className="text-[10px] text-slate-500">
                      {current.location} • Verified customer
                    </span>
                  </div>
                </div>
                
                {/* Google Verified Review Badge */}
                <div className="flex items-center space-x-1.5 text-xs text-slate-400">
                  <span className="font-black text-slate-600 font-headings text-sm">G</span>
                  <span className="hidden sm:inline">Google Review</span>
                </div>
              </div>

            </div>

            {/* Slider Navigation Buttons */}
            <div className="flex justify-end space-x-2 mt-4">
              <button
                onClick={handlePrev}
                className="p-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 transition cursor-pointer"
                aria-label="Previous review"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className="p-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 transition cursor-pointer"
                aria-label="Next review"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
