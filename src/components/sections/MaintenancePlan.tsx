import React from "react";
import Link from "next/link";
import { ShieldCheck, HeartPulse, Clock, Sparkles } from "lucide-react";

export default function MaintenancePlan() {
  const benefits = [
    {
      icon: HeartPulse,
      title: "Reduced Breakdowns",
      desc: "Regular upkeep catches minor wear before it causes system failure.",
    },
    {
      icon: ShieldCheck,
      title: "Longer Equipment Life",
      desc: "Clean systems run cooler and experience less mechanical stress over time.",
    },
    {
      icon: Sparkles,
      title: "Lower Energy Bills",
      desc: "Optimized settings and clean filters improve system airflow efficiency.",
    },
    {
      icon: Clock,
      title: "Priority Dispatch Scheduling",
      desc: "Jump to the front of the queue during peak cooling and heating seasons.",
    },
  ];

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 bg-background-ice" id="maintenance-plan">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Benefits Description */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-secondary font-semibold text-xs uppercase tracking-widest bg-blue-100/60 px-3 py-1 rounded-full">
              Maintenance Club
            </span>
            <h2 className="text-3xl sm:text-4xl font-headings font-bold text-primary leading-tight">
              Protect Your Systems with Our Comfort Care Club
            </h2>
            <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
              Don&apos;t wait for your furnace to break down in sub-zero winter or your AC to fail in August. Our seasonal maintenance plans keep your systems running at optimal performance.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              {benefits.map((b, idx) => {
                const Icon = b.icon;
                return (
                  <div key={idx} className="flex space-x-3">
                    <div className="p-2 bg-white text-secondary rounded-lg border border-slate-100 h-9 w-9 flex items-center justify-center flex-shrink-0 shadow-sm">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-headings font-bold text-sm text-primary">
                        {b.title}
                      </h3>
                      <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                        {b.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Pricing Display Card */}
          <div className="lg:col-span-5">
            <div className="bg-primary text-white p-8 rounded-2xl shadow-xl relative overflow-hidden border-t-4 border-accent">
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full blur-2xl"></div>

              <div className="mb-6 space-y-2">
                <span className="text-accent text-xs font-bold uppercase tracking-wider">
                  Preventive Maintenance Membership
                </span>
                <h3 className="text-2xl font-headings font-bold">
                  Comfort Care Club
                </h3>
                <div className="flex items-baseline pt-2">
                  <span className="text-3xl font-extrabold text-white">$12.99</span>
                  <span className="text-slate-400 text-xs ml-1.5 font-medium">/ month</span>
                </div>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  *Or $149 billed annually. Save $30 on repair diagnostic dispatches!
                </p>
              </div>

              <hr className="border-slate-800 my-6" />

              <ul className="space-y-3 mb-8">
                <li className="flex items-start text-xs text-slate-300">
                  <span className="text-accent mr-2 font-bold">✓</span>
                  <span>1 Precision Heating Tune-Up (Fall)</span>
                </li>
                <li className="flex items-start text-xs text-slate-300">
                  <span className="text-accent mr-2 font-bold">✓</span>
                  <span>1 Precision Cooling Tune-Up (Spring)</span>
                </li>
                <li className="flex items-start text-xs text-slate-300">
                  <span className="text-accent mr-2 font-bold">✓</span>
                  <span>15% Discount on all repairs and parts</span>
                </li>
                <li className="flex items-start text-xs text-slate-300">
                  <span className="text-accent mr-2 font-bold">✓</span>
                  <span>No emergency diagnostic dispatch surcharge</span>
                </li>
              </ul>

              <Link
                href="/maintenance"
                className="block w-full py-3.5 bg-accent hover:bg-amber-600 text-slate-900 text-center font-bold rounded-lg shadow transition text-sm cursor-pointer"
              >
                Join Maintenance Club
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
