import React from "react";
import PageHero from "@/components/sections/PageHero";
import { getMetadata } from "@/lib/seo";
import { Wrench, CheckCircle, Flame, Snowflake, Clock } from "lucide-react";
import Link from "next/link";
import { BUSINESS_INFO } from "@/lib/constants";

export const metadata = getMetadata({
  title: "HVAC Repair | Emergency Heating & AC Repair",
  description: "Fast, dependable heating & cooling repair in Manton, MI. Donaldson Heating & Cooling provides prompt diagnostic and emergency HVAC repair service.",
  path: "/repair",
});

export default function RepairPage() {
  const repairAreas = [
    {
      icon: Flame,
      title: "Heating & Furnace Repairs",
      desc: "Resolving failures in gas valves, pilots, heat exchangers, blower motors, and thermostats.",
    },
    {
      icon: Snowflake,
      title: "AC & Cooling Repairs",
      desc: "Fixing compressor issues, capacitor failures, fan motor lockups, and refrigerant leaks.",
    },
    {
      icon: Clock,
      title: "Emergency Dispatch Service",
      desc: "Technicians dispatched promptly for winter freeze outages and summer AC failures.",
    },
    {
      icon: Wrench,
      title: "System Troubleshooting",
      desc: "Precision electronic testing to catch hidden faults before they cause complete breakdowns.",
    },
  ];

  return (
    <>
      <PageHero
        title="Fast HVAC Repair Services"
        description="Prompt scheduling and honest diagnostic recommendations in Manton and surrounding Wexford communities."
        breadcrumbs={[{ name: "HVAC Repair" }]}
        backgroundImage="/repair_hero.png"
      />

      {/* Repair Services Details */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 bg-white">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-secondary font-bold text-xs uppercase tracking-wider">
              Prompt Support
            </span>
            <h2 className="text-3xl font-headings font-bold text-primary">
              Dependable Diagnostics & Repairs
            </h2>
            <p className="text-sm text-slate-500">
              We fix all major brands and system types. Upfront flat-rate pricing is provided before work begins.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {repairAreas.map((repair, index) => {
              const Icon = repair.icon;
              return (
                <div
                  key={index}
                  className="bg-background-ice border border-slate-100 p-6 rounded-xl space-y-4 hover:shadow-sm transition"
                >
                  <div className="flex items-center space-x-3 text-secondary">
                    <Icon className="w-5 h-5" />
                    <h3 className="font-headings font-bold text-base text-primary">
                      {repair.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-650 leading-relaxed">
                    {repair.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 bg-background-ice">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl font-headings font-bold text-primary">
              Our Repair Process
            </h2>
            <p className="text-xs text-slate-500">
              How we ensure a smooth, worry-free visit from start to finish.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            {[
              {
                step: "1",
                title: "Call & Schedule",
                desc: "Call (231) 878-7600 or submit a request online. We book a convenient diagnostic window.",
              },
              {
                step: "2",
                title: "Diagnose & Estimate",
                desc: "We perform electrical and mechanical checks and present a clear, flat-rate repair plan.",
              },
              {
                step: "3",
                title: "Fix & Guarantee",
                desc: "Our tech replaces worn components, verifies system operation, and cleans up the workspace.",
              },
            ].map((p, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl border border-slate-100 space-y-3 relative">
                <div className="w-8 h-8 rounded-full bg-secondary text-white font-bold text-sm flex items-center justify-center mx-auto">
                  {p.step}
                </div>
                <h3 className="font-headings font-bold text-sm text-primary">{p.title}</h3>
                <p className="text-[11px] text-slate-500 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conversion Banner */}
      <section className="py-16 px-4 sm:px-6 md:px-8 bg-white border-t border-slate-100">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-3xl font-headings font-bold text-primary">
            Is Your HVAC System Acting Up?
          </h2>
          <p className="text-sm text-slate-500">
            Get an experienced technician to diagnose the issue today. Fast responses, flat-rate pricing, and honest advice.
          </p>
          <div className="flex justify-center space-x-4 pt-2">
            <Link
              href="/contact"
              className="px-6 py-3 bg-accent hover:bg-amber-600 text-slate-900 font-bold rounded-lg transition text-xs sm:text-sm"
            >
              Book Diagnostic Visit
            </Link>
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="px-6 py-3 border border-slate-200 hover:bg-slate-50 text-primary font-bold rounded-lg transition text-xs sm:text-sm"
            >
              Call {BUSINESS_INFO.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
