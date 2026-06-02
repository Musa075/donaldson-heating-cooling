"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Wrench, ArrowRight, Shield, Flame, Snowflake, Sparkles } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";

type ServiceTab = {
  id: string;
  label: string;
  icon: React.ComponentType<any>;
  title: string;
  tagline: string;
  description: string;
  bullets: string[];
  graphicSymbol: string; // represent as SVG or styled CSS
};

export default function FeaturedService() {
  const [activeTab, setActiveTab] = useState("repairs");

  const tabs: ServiceTab[] = [
    {
      id: "repairs",
      label: "HVAC Repairs",
      icon: Wrench,
      title: "Fast & Dependable Diagnostics & Fixes",
      tagline: "Is your system blowing lukewarm air or making loud noises?",
      description: "We provide expert HVAC diagnostics and repair services for all makes and models. Our licensed technicians resolve problems on the spot with upfront pricing.",
      bullets: [
        "24/7 Emergency heating & cooling dispatch",
        "Honest, flat-rate pricing with zero hidden fees",
        "Fully stocked trucks to handle most repairs on day one",
      ],
      graphicSymbol: "repair",
    },
    {
      id: "replacements",
      label: "System Replacements",
      icon: Flame,
      title: "Upgrade to Clean, High-Efficiency Comfort",
      tagline: "Is your current furnace or AC over 10-15 years old?",
      description: "Investing in a modern heating & cooling system lowers utility bills, provides reliable airflow, and qualifies for tax rebates. We customize options for your exact space.",
      bullets: [
        "High-SEER central air conditioning and ductless split installs",
        "Energy Star certified gas furnaces & advanced heat pumps",
        "Flexible financing and post-installation support plans",
      ],
      graphicSymbol: "replace",
    },
    {
      id: "installations",
      label: "New Construction Installs",
      icon: Snowflake,
      title: "Precision Design & Mechanical Layouts",
      tagline: "Building a home or commercial property in Wexford County?",
      description: "Ensure your new building is designed with optimal duct routing, zoning controls, and system capacity. We coordinate with general contractors for stress-free delivery.",
      bullets: [
        "Manual J load calculations for right-sized systems",
        "Custom metal duct fabrication and venting designs",
        "Quality warranties on all new mechanical system configurations",
      ],
      graphicSymbol: "install",
    },
    {
      id: "maintenance",
      label: "Preventive Tune-Ups",
      icon: Shield,
      title: "Seasonal Maintenance for Peak Efficiency",
      tagline: "Did you know regular maintenance avoids 80% of system breakdowns?",
      description: "Keep your warranties active and utility bills low. Our precision tune-ups include inspections, coil cleanings, safety checks, and electrical tests.",
      bullets: [
        "Fall heating inspections & spring AC adjustments",
        "Safety tests for carbon monoxide and gas connections",
        "Join our Maintenance Agreement for priority slot dispatches",
      ],
      graphicSymbol: "maintenance",
    },
  ];

  const currentTab = tabs.find((t) => t.id === activeTab) || tabs[0];
  const TabIcon = currentTab.icon;

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 bg-white" id="featured-tab">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-secondary font-semibold text-xs uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full">
            Featured Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-headings font-bold text-primary mt-3">
            What We Do Best
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Select a service category below to see how we help homeowners and businesses stay comfortable.
          </p>
        </div>

        {/* Tabs Headers */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12 border-b border-slate-100 pb-6">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-lg text-xs md:text-sm font-semibold transition border cursor-pointer ${
                  isActive
                    ? "bg-primary text-white border-primary shadow-sm"
                    : "bg-slate-50 text-slate-650 hover:bg-slate-100 border-slate-100"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-secondary" : "text-slate-400"}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center p-6 md:p-10 bg-background-ice rounded-2xl border border-slate-50">
          
          {/* Left Column: Graphic Illustration */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-sm aspect-square bg-gradient-to-tr from-slate-900 to-slate-800 rounded-xl relative shadow-md overflow-hidden flex flex-col justify-between p-8 text-white border border-slate-700">
              <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/10 rounded-full blur-2xl"></div>
              
              <div className="flex justify-between items-start">
                <div className="p-3 bg-white/10 rounded-lg text-secondary">
                  <TabIcon className="w-6 h-6 text-secondary" />
                </div>
                <span className="text-[10px] text-slate-400 uppercase tracking-widest">
                  Donaldson HVAC
                </span>
              </div>

              <div className="space-y-2">
                <div className="inline-flex items-center space-x-1 text-accent text-xs font-semibold">
                  <Sparkles className="w-3.5 h-3.5 fill-accent" />
                  <span>Premium Local Service</span>
                </div>
                <h4 className="text-xl font-headings font-bold">
                  {currentTab.label}
                </h4>
                <p className="text-[11px] text-slate-450 leading-relaxed">
                  Call us at (231) 878-7600 for scheduling details.
                </p>
              </div>
              
              {/* Graphic element base */}
              <div className="h-2 w-full bg-slate-850 rounded-full overflow-hidden">
                <div className="h-full w-2/3 bg-secondary rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Right Column: Tab Description */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-bold text-secondary uppercase tracking-widest">
              {currentTab.tagline}
            </span>
            <h3 className="text-2xl font-headings font-bold text-primary">
              {currentTab.title}
            </h3>
            <p className="text-sm sm:text-base text-slate-550 leading-relaxed">
              {currentTab.description}
            </p>

            <ul className="space-y-2.5">
              {currentTab.bullets.map((b, idx) => (
                <li key={idx} className="flex items-start text-xs sm:text-sm text-slate-650">
                  <span className="text-accent mr-2.5 font-bold">✓</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="px-6 py-3 bg-primary hover:bg-slate-850 text-white font-bold rounded-lg shadow-sm hover:shadow transition text-xs sm:text-sm cursor-pointer"
              >
                Schedule Service Now
              </Link>
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="px-6 py-3 border border-slate-200 hover:bg-white text-primary font-bold rounded-lg transition text-xs sm:text-sm flex items-center space-x-2"
              >
                <span>Call Dispatch</span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
