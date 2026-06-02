"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { FAQS } from "@/lib/constants";
import { getFAQSchema } from "@/lib/schema";

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIdx(openIdx === index ? null : index);
  };

  const schemaData = getFAQSchema();

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 bg-white" id="faq">
      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-3">
          <span className="text-secondary font-semibold text-xs uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full">
            Helpful Information
          </span>
          <h2 className="text-3xl sm:text-4xl font-headings font-bold text-primary">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-slate-500 max-w-xl mx-auto">
            Got questions about your home heating and air conditioning? Here are answers to what our customers ask most.
          </p>
        </div>

        {/* Collapsible Accordion Grid */}
        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIdx === index;
            return (
              <div
                key={index}
                className="border border-slate-150 rounded-xl overflow-hidden bg-white shadow-sm transition-all"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full p-5 text-left flex justify-between items-center bg-white hover:bg-slate-50/50 transition cursor-pointer"
                >
                  <div className="flex items-center space-x-3.5 pr-4">
                    <HelpCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                    <span className="font-headings font-bold text-sm sm:text-base text-primary">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-secondary" : ""
                    }`}
                  />
                </button>

                {/* Body content with transition */}
                <div
                  className={`transition-all duration-300 overflow-hidden ${
                    isOpen ? "max-h-[500px] border-t border-slate-100" : "max-h-0"
                  }`}
                >
                  <div className="p-5 text-xs sm:text-sm text-slate-650 bg-background-ice leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
