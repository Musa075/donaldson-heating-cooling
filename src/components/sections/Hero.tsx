"use client";

import React, { useState } from "react";
import { Phone, CheckCircle, Shield, Sparkles } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";
import Link from "next/link";

export default function Hero() {
  const [formData, setFormData] = useState({ name: "", phone: "", service: "general" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="relative bg-gradient-to-br from-primary via-slate-900 to-primary text-white overflow-hidden py-16 lg:py-24 px-4 sm:px-6 md:px-8">
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/home_hero.png"
          alt="Donaldson Heating and Cooling"
          className="w-full h-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/75 via-slate-900/70 to-primary/50"></div>
      </div>

      {/* Decorative background grid and blurs */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] z-0"></div>
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-secondary/10 rounded-full blur-3xl z-0"></div>
      <div className="absolute bottom-10 left-10 w-60 h-60 bg-accent/5 rounded-full blur-3xl z-0"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Column: Headline and Features */}
        <div className="lg:col-span-7 space-y-6 animate-fade-in-up">
          <div className="inline-flex items-center space-x-2 bg-slate-800/80 border border-slate-700 px-3 py-1.5 rounded-full text-xs text-secondary font-medium">
            <Sparkles className="w-3.5 h-3.5 text-accent" />
            <span>Manton&apos;s Trusted Local HVAC Experts</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-headings font-bold tracking-tight text-white leading-tight">
            Reliable Heating & <br className="hidden sm:inline" />
            <span className="text-secondary">Cooling Services</span> <br className="hidden sm:inline" />
            in Manton, MI
          </h1>

          <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
            Keep your home comfortable year-round with expert HVAC installation, repair, maintenance, and emergency service. Family-owned and trusted throughout Northern Michigan.
          </p>

          {/* Core Features list */}
          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
              <span className="text-sm sm:text-base text-slate-200">Licensed & Experienced</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
              <span className="text-sm sm:text-base text-slate-200">Fast Response Times</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
              <span className="text-sm sm:text-base text-slate-200">Residential & Commercial</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
              <span className="text-sm sm:text-base text-slate-200">Honest Pricing</span>
            </div>
          </div>

          {/* Desktop Call to Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-6">
            <Link
              href="/contact?estimate=true"
              className="bg-accent hover:bg-amber-600 text-slate-900 text-center font-bold px-8 py-4 rounded-md shadow-md transition-all text-base cursor-pointer"
            >
              Get Free Estimate
            </Link>
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="flex items-center justify-center space-x-3 bg-white/10 hover:bg-white/15 border border-white/20 px-8 py-4 rounded-md font-bold transition text-base"
            >
              <Phone className="w-5 h-5 text-secondary" />
              <span>Call {BUSINESS_INFO.phone}</span>
            </a>
          </div>
        </div>

        {/* Right Column: Dynamic Form */}
        <div className="lg:col-span-5">
          <div className="bg-slate-900/90 border border-slate-800 p-8 rounded-2xl shadow-2xl relative overflow-hidden backdrop-blur-md">
            <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/5 rounded-full blur-2xl"></div>

            <div className="mb-6">
              <h3 className="text-xl font-headings font-bold text-white mb-1 flex items-center">
                <Shield className="w-5 h-5 text-secondary mr-2" />
                Schedule Free Estimate
              </h3>
              <p className="text-slate-400 text-xs">
                No obligations. Transparent pricing from local professionals.
              </p>
            </div>

            {submitted ? (
              <div className="bg-green-950/80 border border-green-800 text-green-200 p-6 rounded-lg text-center space-y-3">
                <div className="w-12 h-12 bg-green-900/60 rounded-full flex items-center justify-center mx-auto text-green-400 font-bold text-lg">
                  ✓
                </div>
                <h4 className="font-bold text-lg text-white">Estimate Request Received!</h4>
                <p className="text-sm text-green-300">
                  Thank you, {formData.name || "friend"}. We will contact you at {formData.phone} shortly to schedule your session.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="hero-name" className="block text-xs font-semibold text-slate-400 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="hero-name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full text-sm px-4 py-3 bg-slate-850 border border-slate-700 rounded-md focus:outline-none focus:ring-1 focus:ring-secondary focus:border-secondary text-white"
                  />
                </div>

                <div>
                  <label htmlFor="hero-phone" className="block text-xs font-semibold text-slate-400 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="hero-phone"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="(231) 878-7600"
                    className="w-full text-sm px-4 py-3 bg-slate-850 border border-slate-700 rounded-md focus:outline-none focus:ring-1 focus:ring-secondary focus:border-secondary text-white"
                  />
                </div>

                <div>
                  <label htmlFor="hero-service" className="block text-xs font-semibold text-slate-400 mb-1.5">
                    Service Needed
                  </label>
                  <select
                    id="hero-service"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full text-sm px-4 py-3 bg-slate-850 border border-slate-700 rounded-md focus:outline-none focus:ring-1 focus:ring-secondary focus:border-secondary text-slate-300"
                  >
                    <option value="general">Select Service Option</option>
                    <option value="heating">Heating Installation & Repair</option>
                    <option value="cooling">Air Conditioning Tune-Up & Install</option>
                    <option value="repair">System Diagnostics & Fix</option>
                    <option value="maintenance">Preventive Maintenance Membership</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-accent hover:bg-amber-600 text-slate-900 font-bold rounded-md shadow-md transition-all text-sm cursor-pointer"
                >
                  Send Free Request
                </button>
              </form>
            )}

            <div className="mt-4 text-center">
              <span className="text-slate-500 text-xs">Need emergency services? </span>
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="text-secondary hover:underline font-semibold text-xs ml-1"
              >
                Call Us 24/7
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
