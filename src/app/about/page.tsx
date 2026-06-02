import React from "react";
import PageHero from "@/components/sections/PageHero";
import { getMetadata } from "@/lib/seo";
import { ShieldCheck, Heart, Award, Users } from "lucide-react";
import Link from "next/link";

export const metadata = getMetadata({
  title: "About Us",
  description: "Learn more about Donaldson Heating & Cooling. We are Manton's trusted local heating & cooling team serving Wexford County with honesty and quality.",
  path: "/about",
});

export default function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: "Family-Oriented",
      desc: "We treat our customers and crew like family. Our reputation is built on trust, respect, and long-term relations.",
    },
    {
      icon: ShieldCheck,
      title: "Honest Diagnostics",
      desc: "We diagnose the issue first and offer transparent advice. No upselling, no pressure, and flat-rate pricing.",
    },
    {
      icon: Award,
      title: "Professional Standards",
      desc: "Our technicians undergo continuous safety and manufacturer training to execute installs to strict mechanical code.",
    },
    {
      icon: Users,
      title: "Local Community Focus",
      desc: "We reside here in Manton, supporting local schools, events, and businesses throughout Northern Michigan.",
    },
  ];

  return (
    <>
      <PageHero
        title="About Donaldson Heating & Cooling"
        description="Manton's trusted local HVAC professionals delivering honest recommendations and comfort care since day one."
        breadcrumbs={[{ name: "About Us" }]}
        backgroundImage="/about_hero.png"
      />

      {/* Our Story Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 bg-white">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-7 space-y-5">
            <span className="text-secondary font-bold text-xs uppercase tracking-wider">
              Our Journey
            </span>
            <h2 className="text-3xl font-headings font-bold text-primary">
              Serving Manton & Wexford County Neighbors
            </h2>
            <p className="text-sm text-slate-550 leading-relaxed">
              Donaldson Heating & Cooling was established with a clear mission: provide Northern Michigan communities with premium mechanical services that put the customer first. In a trade sometimes plagued by high-pressure sales, we chose to focus on honest diagnostics and dependable workmanship.
            </p>
            <p className="text-sm text-slate-550 leading-relaxed">
              Whether responding to a freezing night furnace callout or installing an energy-efficient central air system, we maintain a standard of excellence. We ensure our trucks are stocked with common parts to resolve most customer emergencies on the first visit.
            </p>
          </div>
          
          <div className="md:col-span-5 bg-background-ice p-8 rounded-2xl border border-slate-100 space-y-4">
            <h4 className="font-headings font-bold text-lg text-primary">
              Donaldson Promises
            </h4>
            <ul className="space-y-3 text-xs text-slate-600">
              <li className="flex items-start">
                <span className="text-accent mr-2 font-bold">✓</span>
                <span>Licensed and fully insured contractor</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-2 font-bold">✓</span>
                <span>Transparent flat-rate quotes before work begins</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-2 font-bold">✓</span>
                <span>Experienced EPA-certified technicians</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-2 font-bold">✓</span>
                <span>100% satisfaction focus on all service calls</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 bg-background-ice">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <h2 className="text-3xl font-headings font-bold text-primary">
              Our Core Company Values
            </h2>
            <p className="text-sm text-slate-550">
              The values that guide our dispatchers, advisors, and technicians on every service call.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {values.map((v, index) => {
              const Icon = v.icon;
              return (
                <div key={index} className="bg-white p-6 rounded-xl border border-slate-100 flex space-x-4 shadow-sm">
                  <div className="p-3 bg-blue-50 text-secondary rounded-lg h-12 w-12 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-headings font-bold text-base text-primary">
                      {v.title}
                    </h3>
                    <p className="text-xs text-slate-555 leading-relaxed">
                      {v.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Community & Certifications */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl font-headings font-bold text-primary">
            Licensed & Certified for Safety
          </h2>
          <p className="text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
            We adhere strictly to safety codes and state regulatory standards. Our EPA and state licensing credentials guarantee that clean refrigerant handling and gas line hookups are managed with the highest safety records.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <div className="px-5 py-3 border border-slate-200 bg-background-ice rounded-lg text-xs font-semibold text-primary">
              State Licensed Mechanical Contractor
            </div>
            <div className="px-5 py-3 border border-slate-200 bg-background-ice rounded-lg text-xs font-semibold text-primary">
              EPA Refrigerant Handling Certified
            </div>
            <div className="px-5 py-3 border border-slate-200 bg-background-ice rounded-lg text-xs font-semibold text-primary">
              Fully Insured General Liability
            </div>
          </div>

          <div className="pt-8">
            <Link
              href="/contact"
              className="px-8 py-4 bg-accent hover:bg-amber-600 text-slate-900 font-bold rounded-lg transition"
            >
              Get Free Estimate Today
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
