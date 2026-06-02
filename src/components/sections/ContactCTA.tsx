"use client";

import React, { useState } from "react";
import { Phone, Calendar, Mail, Clock, ShieldCheck } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";

export default function ContactCTA() {
  const [formData, setFormData] = useState({ name: "", phone: "", service: "repair", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 bg-gradient-to-br from-primary via-slate-900 to-primary text-white overflow-hidden relative" id="contact-cta">
      {/* Visual background details */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Direct Call Trigger */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-accent font-bold text-xs uppercase tracking-widest bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
              Need Assistance Now?
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-headings font-bold tracking-tight text-white leading-tight">
              Need HVAC Service <br className="hidden sm:inline" />
              In Manton Today?
            </h2>
            <p className="text-sm sm:text-base text-slate-350 leading-relaxed max-w-xl">
              Don&apos;t wait in discomfort. Speak directly to our local dispatch team for quick scheduling or immediate emergency repairs. We have technicians ready near you.
            </p>

            {/* Quick Contact Card */}
            <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-xl space-y-4 max-w-md">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="flex items-center space-x-4 bg-white/5 hover:bg-white/10 p-4 rounded-lg border border-white/15 transition group"
              >
                <div className="p-3 bg-accent text-slate-900 rounded-full flex-shrink-0 group-hover:scale-115 transition">
                  <Phone className="w-6 h-6 text-slate-950" />
                </div>
                <div>
                  <span className="text-[10px] uppercase text-slate-400 font-bold tracking-wider">
                    Click to Call Hotline
                  </span>
                  <span className="text-xl font-extrabold text-white block mt-0.5">
                    {BUSINESS_INFO.phone}
                  </span>
                </div>
              </a>

              <div className="space-y-2.5 pl-2 pt-2 text-xs text-slate-400">
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-secondary flex-shrink-0" />
                  <span>Mon-Sat Dispatch Coverage</span>
                </div>
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-accent flex-shrink-0" />
                  <span>No After-Hour Surcharges for Maintenance Club Members</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Inquiry Form */}
          <div className="lg:col-span-6">
            <div className="bg-white text-slate-800 p-8 rounded-2xl shadow-xl border border-slate-100 relative">
              <h3 className="font-headings font-bold text-xl text-primary mb-1">
                Request Service Estimate
              </h3>
              <p className="text-slate-500 text-xs mb-6">
                Complete this quick inquiry form and we will reach out to confirm details.
              </p>

              {submitted ? (
                <div className="bg-green-50 text-green-800 p-6 rounded-lg text-center border border-green-150 space-y-2">
                  <span className="text-2xl">✓</span>
                  <h4 className="font-headings font-bold text-sm text-primary">Inquiry Sent Successfully!</h4>
                  <p className="text-xs text-slate-500">
                    We have received your service request. A coordinator will call you back shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="cta-name" className="block text-xs font-semibold text-slate-500 mb-1.5">
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="cta-name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full text-sm px-3.5 py-2.5 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-secondary focus:border-secondary"
                      />
                    </div>
                    <div>
                      <label htmlFor="cta-phone" className="block text-xs font-semibold text-slate-500 mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="cta-phone"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="(231) 555-0199"
                        className="w-full text-sm px-3.5 py-2.5 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-secondary focus:border-secondary"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="cta-service" className="block text-xs font-semibold text-slate-500 mb-1.5">
                      Service Category
                    </label>
                    <select
                      id="cta-service"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full text-sm px-3.5 py-2.5 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-secondary focus:border-secondary text-slate-600 bg-white"
                    >
                      <option value="repair">Heating/AC Troubleshooting</option>
                      <option value="replace">System Replacement Proposal</option>
                      <option value="tuneup">Seasonal Preventive Maintenance</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="cta-msg" className="block text-xs font-semibold text-slate-500 mb-1.5">
                      Additional Message (Optional)
                    </label>
                    <textarea
                      id="cta-msg"
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about your system issues..."
                      className="w-full text-sm px-3.5 py-2.5 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-secondary focus:border-secondary resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-accent hover:bg-amber-600 text-slate-900 font-bold rounded-lg shadow transition text-sm cursor-pointer"
                  >
                    Send Request Details
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
