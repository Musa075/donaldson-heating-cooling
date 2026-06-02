"use client";

import React, { useState } from "react";
import PageHero from "@/components/sections/PageHero";
import { ShieldCheck, HeartPulse, Clock, Sparkles } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";

export default function MaintenancePage() {
  const [formData, setFormData] = useState({ name: "", phone: "", plan: "monthly" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const clubPerks = [
    {
      title: "Priority Scheduling",
      desc: "Get bumped to the front of the queue during peak summer heatwaves or freezing winter blizzards.",
    },
    {
      title: "15% Discount on Repairs",
      desc: "Save 15% on parts and labor should your system need troubleshooting or repairs.",
    },
    {
      title: "No After-Hours Surcharge",
      desc: "Emergency diagnostic dispatch surcharges are waived for active members.",
    },
    {
      title: "Bi-Annual Inspections",
      desc: "Includes 1 furnace check in the fall and 1 AC check in the spring to keep warranties active.",
    },
  ];

  return (
    <>
      <PageHero
        title="Comfort Care Club Membership"
        description="Preventive maintenance plans designed to reduce breakdowns, increase system efficiency, and extend equipment life."
        breadcrumbs={[{ name: "Maintenance Plans" }]}
        backgroundImage="/maintenance_hero.png"
      />

      {/* Main Detail & Form */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 bg-white">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Plan Benefits */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-secondary font-bold text-xs uppercase tracking-wider">
              Membership Perks
            </span>
            <h2 className="text-3xl font-headings font-bold text-primary leading-tight">
              Why Join the Comfort Care Club?
            </h2>
            <p className="text-sm text-slate-550 leading-relaxed">
              Regular maintenance is key to keeping your heating and air conditioning running at top performance. Just like an oil change for your vehicle, annual checkups prevent wear from compounding into expensive repairs.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              {clubPerks.map((perk, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center space-x-2.5 text-secondary">
                    <ShieldCheck className="w-5 h-5 text-secondary flex-shrink-0" />
                    <h3 className="font-headings font-bold text-sm text-primary">
                      {perk.title}
                    </h3>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    {perk.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Enrollment Form */}
          <div className="lg:col-span-5 bg-background-ice border border-slate-150 p-8 rounded-2xl shadow-sm">
            <h3 className="font-headings font-bold text-lg text-primary mb-1">
              Enroll in Maintenance Plan
            </h3>
            <p className="text-[11px] text-slate-500 mb-6">
              Fill out this form and our dispatch coordinator will call to confirm scheduling details.
            </p>

            {submitted ? (
              <div className="bg-green-50 text-green-800 p-6 rounded-lg text-center border border-green-150 space-y-3">
                <span className="text-2xl">✓</span>
                <h4 className="font-headings font-bold text-sm text-primary">Request Submitted!</h4>
                <p className="text-xs text-slate-550 leading-relaxed">
                  Thank you, {formData.name}. We will contact you at {formData.phone} shortly to set up your first tune-up.
                  Welcome to the Club!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="maint-name" className="block text-xs font-semibold text-slate-500 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="maint-name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full text-sm px-3.5 py-2.5 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-secondary focus:border-secondary bg-white"
                  />
                </div>

                <div>
                  <label htmlFor="maint-phone" className="block text-xs font-semibold text-slate-500 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="maint-phone"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="(231) 555-0199"
                    className="w-full text-sm px-3.5 py-2.5 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-secondary focus:border-secondary bg-white"
                  />
                </div>

                <div>
                  <label htmlFor="maint-plan" className="block text-xs font-semibold text-slate-500 mb-1.5">
                    Plan Cycle Option
                  </label>
                  <select
                    id="maint-plan"
                    value={formData.plan}
                    onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
                    className="w-full text-sm px-3.5 py-2.5 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-secondary focus:border-secondary bg-white text-slate-650"
                  >
                    <option value="monthly">Monthly Membership ($12.99/mo)</option>
                    <option value="annual">Annual Billing ($149/yr - Save $6!)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-accent hover:bg-amber-600 text-slate-900 font-bold rounded-lg shadow transition text-sm cursor-pointer"
                >
                  Join Comfort Care Club
                </button>
              </form>
            )}

            <div className="mt-4 text-center">
              <span className="text-[10px] text-slate-400">
                Cancel or pause membership anytime. Call us at (231) 878-7600.
              </span>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
