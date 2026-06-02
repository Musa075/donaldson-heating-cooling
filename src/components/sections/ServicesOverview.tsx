import React from "react";
import Link from "next/link";
import { Flame, Snowflake, Wrench, ShieldCheck, ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/constants";

// Icon mapping helper
const iconMap: { [key: string]: React.ComponentType<any> } = {
  Flame: Flame,
  Snowflake: Snowflake,
  Wrench: Wrench,
  ShieldCheck: ShieldCheck,
};

export default function ServicesOverview() {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 bg-white" id="services">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-secondary font-semibold text-xs uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full">
            Our Offerings
          </span>
          <h2 className="text-3xl sm:text-4xl font-headings font-bold text-primary">
            Complete Heating & Cooling Services
          </h2>
          <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
            From emergency repairs to energy-efficient installations, we deliver professional HVAC solutions tailored to keep your home comfortable in any Michigan weather.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((s) => {
            const IconComponent = iconMap[s.icon] || Wrench;
            return (
              <div
                key={s.id}
                className="group border border-slate-100 bg-white hover:border-slate-200 p-6 rounded-xl hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Icon */}
                  <div className="w-12 h-12 bg-background-ice text-primary rounded-lg flex items-center justify-center mb-6 transition-colors group-hover:bg-primary group-hover:text-white">
                    <IconComponent className="w-6 h-6 text-secondary group-hover:text-accent transition-colors" />
                  </div>

                  {/* Title & Desc */}
                  <h3 className="font-headings font-bold text-lg text-primary mb-3">
                    {s.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed mb-6">
                    {s.description}
                  </p>

                  {/* Features List */}
                  <ul className="space-y-2 mb-6">
                    {s.features.slice(0, 3).map((f) => (
                      <li key={f} className="flex items-center text-xs text-slate-650">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent mr-2"></span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Link */}
                <Link
                  href={s.href}
                  className="flex items-center text-xs font-bold text-primary group-hover:text-secondary group-hover:underline mt-auto"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
