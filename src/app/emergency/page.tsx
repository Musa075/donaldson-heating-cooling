"use client";

import React, { useState } from "react";
import PageHero from "@/components/sections/PageHero";
import { Phone, Clock, ShieldAlert, Check } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";

export default function EmergencyPage() {
  const [formData, setFormData] = useState({ name: "", phone: "", issue: "furnace" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHero
        title="Emergency HVAC Service"
        description="24/7 priority emergency dispatch services across Manton and Wexford County. Restoring your home comfort fast."
        breadcrumbs={[{ name: "Emergency Service" }]}
        backgroundImage="/emergency_hero.png"
      />

      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 bg-white">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Phone lines & description */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-accent font-bold text-xs uppercase tracking-widest bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20 inline-block animate-pulse">
              Call Hotline Now
            </span>
            <h2 className="text-3xl font-headings font-bold text-primary leading-tight">
              Rapid Dispatches for Heating & Cooling Outages
            </h2>
            <p className="text-sm text-slate-550 leading-relaxed">
              If your heating system fails during a Wexford winter freeze or your cooling system cuts out during dangerous humidity, do not wait. We prioritize safety and dispatch technicians immediately to restore comfortable conditions.
            </p>

            {/* Emergency Hotline Box */}
            <div className="bg-slate-900 text-white p-6 rounded-xl border border-slate-800 space-y-4 max-w-md">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="flex items-center space-x-4 bg-white/5 hover:bg-white/10 p-4 rounded-lg border border-white/15 transition group"
              >
                <div className="p-3 bg-accent text-slate-950 rounded-full flex-shrink-0 group-hover:scale-105 transition">
                  <Phone className="w-6 h-6 text-slate-950" />
                </div>
                <div>
                  <span className="text-[10px] uppercase text-slate-400 font-bold tracking-wider">
                    24/7 Priority Emergency Line
                  </span>
                  <span className="text-xl font-extrabold text-white block mt-0.5">
                    {BUSINESS_INFO.phone}
                  </span>
                </div>
              </a>

              <div className="flex items-center space-x-2 text-xs text-slate-450 pl-1">
                <Clock className="w-4 h-4 text-secondary mr-1" />
                <span>On-call dispatch units standing by</span>
              </div>
            </div>
          </div>

          {/* Right Column: Dispatch Request Form */}
          <div className="lg:col-span-5 bg-background-ice border border-slate-150 p-8 rounded-2xl shadow-sm">
            <h3 className="font-headings font-bold text-lg text-primary mb-1 flex items-center">
              <ShieldAlert className="w-5 h-5 text-accent mr-2" />
              Request Urgent Call
            </h3>
            <p className="text-[11px] text-slate-500 mb-6">
              Complete this quick form and a dispatch coordinator will contact you immediately.
            </p>

            {submitted ? (
              <div className="bg-green-50 text-green-800 p-6 rounded-lg text-center border border-green-150 space-y-2">
                <span className="text-2xl">✓</span>
                <h4 className="font-headings font-bold text-sm text-primary">Dispatch Request Received!</h4>
                <p className="text-xs text-slate-550 leading-relaxed">
                  We are processing your request. A coordinator will call you back at {formData.phone} within minutes.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="emerg-name" className="block text-xs font-semibold text-slate-500 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="emerg-name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full text-sm px-3.5 py-2.5 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-secondary focus:border-secondary bg-white text-slate-700"
                  />
                </div>

                <div>
                  <label htmlFor="emerg-phone" className="block text-xs font-semibold text-slate-500 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="emerg-phone"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="(231) 555-0199"
                    className="w-full text-sm px-3.5 py-2.5 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-secondary focus:border-secondary bg-white text-slate-700"
                  />
                </div>

                <div>
                  <label htmlFor="emerg-issue" className="block text-xs font-semibold text-slate-500 mb-1.5">
                    Urgent System Issue
                  </label>
                  <select
                    id="emerg-issue"
                    value={formData.issue}
                    onChange={(e) => setFormData({ ...formData, issue: e.target.value })}
                    className="w-full text-sm px-3.5 py-2.5 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-secondary focus:border-secondary bg-white text-slate-650"
                  >
                    <option value="furnace">Furnace Outage (No Heating)</option>
                    <option value="ac">AC Failure (Blowing Hot Air)</option>
                    <option value="leak">Severe Water / Refrigerant Leak</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-accent hover:bg-amber-600 text-slate-900 font-bold rounded-lg shadow transition text-sm cursor-pointer"
                >
                  Send Emergency Dispatch Alert
                </button>
              </form>
            )}
          </div>

        </div>
      </section>
    </>
  );
}
