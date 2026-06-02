"use client";

import React, { useState } from "react";
import PageHero from "@/components/sections/PageHero";
import { CreditCard, ShieldCheck, Heart, Info, DollarSign } from "lucide-react";

export default function FinancingPage() {
  const [formData, setFormData] = useState({ name: "", phone: "", amount: "3000" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHero
        title="Flexible HVAC Financing"
        description="Don't compromise on comfort. We offer affordable payment programs, low rates, and fast application decisions."
        breadcrumbs={[{ name: "Financing" }]}
        backgroundImage="/financing_hero.png"
      />

      {/* Program Details */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 bg-white">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Details */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-secondary font-bold text-xs uppercase tracking-wider">
              Payment Support
            </span>
            <h2 className="text-3xl font-headings font-bold text-primary leading-tight">
              Invest in Efficiency with Low Monthly Payments
            </h2>
            <p className="text-sm text-slate-550 leading-relaxed">
              Upgrading to a high-efficiency furnace, heat pump, or central air conditioner is an investment that pays off in lowered monthly utility bills. To make this change accessible, we offer flexible financing paths.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="flex space-x-3">
                <div className="p-2 bg-blue-50 text-secondary rounded-lg flex-shrink-0 h-9 w-9 flex items-center justify-center">
                  <DollarSign className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-headings font-bold text-sm text-primary">Zero Down Options</h3>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Qualified applicants can enjoy 0% down financing options on select heating and cooling replacements.
                  </p>
                </div>
              </div>

              <div className="flex space-x-3">
                <div className="p-2 bg-blue-50 text-secondary rounded-lg flex-shrink-0 h-9 w-9 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-headings font-bold text-sm text-primary">Fast Approvals</h3>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Easy digital application cycles. Get credit decisions within minutes.
                  </p>
                </div>
              </div>
            </div>

            {/* Tax Credits note */}
            <div className="p-5 border border-amber-150 bg-amber-50/20 text-slate-700 rounded-xl space-y-2">
              <h4 className="font-headings font-bold text-xs text-primary uppercase tracking-wide flex items-center">
                <Info className="w-4 h-4 text-accent mr-1.5" />
                Federal tax rebates & credits (25C)
              </h4>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Many high-efficiency heat pumps qualify for substantial federal tax credits up to $2,000, plus local utility rebates. Our advisors ensure you receive maximum tax incentives.
              </p>
            </div>
          </div>

          {/* Right Column: Mini Form */}
          <div className="lg:col-span-5 bg-background-ice border border-slate-150 p-8 rounded-2xl shadow-sm">
            <h3 className="font-headings font-bold text-lg text-primary mb-1">
              Financing Consultation
            </h3>
            <p className="text-[11px] text-slate-500 mb-6">
              Request financing information and one of our advisors will reach out to outline available payment routes.
            </p>

            {submitted ? (
              <div className="bg-green-50 text-green-800 p-6 rounded-lg text-center border border-green-150 space-y-2">
                <span className="text-2xl">✓</span>
                <h4 className="font-headings font-bold text-sm text-primary">Request Received!</h4>
                <p className="text-xs text-slate-550">
                  Thank you, {formData.name}. We will contact you at {formData.phone} shortly with financing applications.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="fin-name" className="block text-xs font-semibold text-slate-500 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="fin-name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full text-sm px-3.5 py-2.5 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-secondary focus:border-secondary bg-white text-slate-700"
                  />
                </div>

                <div>
                  <label htmlFor="fin-phone" className="block text-xs font-semibold text-slate-500 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="fin-phone"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="(231) 555-0199"
                    className="w-full text-sm px-3.5 py-2.5 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-secondary focus:border-secondary bg-white text-slate-700"
                  />
                </div>

                <div>
                  <label htmlFor="fin-est" className="block text-xs font-semibold text-slate-500 mb-1.5">
                    Estimated System Budget
                  </label>
                  <select
                    id="fin-est"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    className="w-full text-sm px-3.5 py-2.5 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-secondary focus:border-secondary bg-white text-slate-650"
                  >
                    <option value="3000">Under $5,000</option>
                    <option value="7500">$5,000 - $10,000</option>
                    <option value="12000">Over $10,000</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-accent hover:bg-amber-600 text-slate-900 font-bold rounded-lg shadow transition text-sm cursor-pointer"
                >
                  Consult an Advisor
                </button>
              </form>
            )}
          </div>

        </div>
      </section>
    </>
  );
}
