import React from "react";
import PageHero from "@/components/sections/PageHero";
import { getMetadata } from "@/lib/seo";
import { Flame, CheckCircle, Info, Phone } from "lucide-react";
import Link from "next/link";
import { BUSINESS_INFO } from "@/lib/constants";

export const metadata = getMetadata({
  title: "Heating Services | Furnace Repair & Installation",
  description: "Affordable heating services in Manton, MI. Donaldson Heating & Cooling offers furnace repair, heat pump maintenance, and energy-efficient installs.",
  path: "/heating",
});

export default function HeatingPage() {
  const heatingServices = [
    {
      title: "Furnace Repair",
      desc: "Is your furnace clicking, blowing cold air, or cycling constantly? We diagnose and fix heat exchangers, blowers, sensors, and thermostats quickly.",
    },
    {
      title: "Furnace Installation & Replacement",
      desc: "Upgrade old, inefficient heating systems. We install energy-efficient gas furnaces with high AFUE ratings, helping you save money on monthly bills.",
    },
    {
      title: "Heat Pump Services",
      desc: "Advanced heat pumps deliver clean heating and cooling options. We install and service heat pumps to maintain balanced indoor conditions.",
    },
    {
      title: "Seasonal Heating Maintenance",
      desc: "Avoid freeze outs. Our safety inspection covers gas connections, heat exchangers, carbon monoxide checks, and filter changes.",
    },
  ];

  return (
    <>
      <PageHero
        title="Heating Services in Manton, MI"
        description="Stay warm and safe through Northern Michigan's freezing winters. We offer expert furnace repairs, new installs, and maintenance."
        breadcrumbs={[{ name: "Heating Services" }]}
        backgroundImage="/heating_hero.png"
      />

      {/* Services Grid */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 bg-white">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-secondary font-bold text-xs uppercase tracking-wider">
              Winter Preparedness
            </span>
            <h2 className="text-3xl font-headings font-bold text-primary">
              Heating Solutions You Can Rely On
            </h2>
            <p className="text-sm text-slate-500">
              Our technicians are trained to handle gas furnaces, electric heating systems, and modern heat pump systems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {heatingServices.map((service, index) => (
              <div
                key={index}
                className="bg-background-ice border border-slate-100 p-6 rounded-xl space-y-4 hover:shadow-sm transition"
              >
                <div className="flex items-center space-x-3 text-secondary">
                  <Flame className="w-5 h-5 text-secondary" />
                  <h3 className="font-headings font-bold text-base text-primary">
                    {service.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Signs Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 bg-background-ice">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <h2 className="text-2xl font-headings font-bold text-primary">
              Signs Your Furnace Needs Repair
            </h2>
            <p className="text-xs text-slate-500">
              Catch issues early to prevent dangerous breakdowns during Wexford County winter freezes.
            </p>
            <ul className="space-y-3 pt-2">
              {[
                "Unusual clanging, squealing, or clicking noises",
                "Lukewarm or cool air blowing from heat registers",
                "Frequent cycling (turning on and off rapidly)",
                "Unexpected increase in monthly heating bills",
                "Yellow burner flame instead of a clean, bright blue",
              ].map((sign, idx) => (
                <li key={idx} className="flex items-start text-xs text-slate-650">
                  <span className="text-accent mr-2.5 font-bold">✓</span>
                  <span>{sign}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-slate-100 p-8 rounded-xl shadow-sm space-y-5">
            <div className="flex items-center space-x-2 text-primary font-bold">
              <Info className="w-5 h-5 text-secondary" />
              <h3 className="font-headings text-sm">Emergency Heating Outage?</h3>
            </div>
            <p className="text-xs text-slate-550 leading-relaxed">
              If your heating system fails in extreme cold weather, we offer prompt emergency repair dispatches. Call our priority line directly for immediate assistance.
            </p>
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="block w-full py-3 bg-primary hover:bg-slate-850 text-white font-bold text-center rounded-lg transition text-xs"
            >
              Call {BUSINESS_INFO.phone} Now
            </a>
          </div>
        </div>
      </section>

      {/* Conversion Section */}
      <section className="py-16 px-4 sm:px-6 md:px-8 bg-white border-t border-slate-100">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-3xl font-headings font-bold text-primary">
            Schedule a Heating Safety Tune-Up Today
          </h2>
          <p className="text-sm text-slate-500">
            Keep your family warm, safe, and energy-efficient. Our flat-rate diagnostic visit provides absolute transparency.
          </p>
          <div className="flex justify-center space-x-4 pt-2">
            <Link
              href="/contact"
              className="px-6 py-3 bg-accent hover:bg-amber-600 text-slate-900 font-bold rounded-lg transition text-xs sm:text-sm"
            >
              Request Free Estimate
            </Link>
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="px-6 py-3 border border-slate-200 hover:bg-slate-50 text-primary font-bold rounded-lg transition text-xs sm:text-sm"
            >
              Speak to Team
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
