import React from "react";
import PageHero from "@/components/sections/PageHero";
import { getMetadata } from "@/lib/seo";
import { Snowflake, CheckCircle, Info, Phone } from "lucide-react";
import Link from "next/link";
import { BUSINESS_INFO } from "@/lib/constants";

export const metadata = getMetadata({
  title: "Air Conditioning Services | AC Repair & Installation",
  description: "Affordable air conditioning services in Manton, MI. Donaldson Heating & Cooling offers AC repair, energy-efficient installs, and seasonal tune-ups.",
  path: "/cooling",
});

export default function CoolingPage() {
  const coolingServices = [
    {
      title: "AC Repair & Troubleshooting",
      desc: "Is your system blowing warm air, leaking water, or refusing to turn on? We troubleshoot compressors, fan motors, contactors, and refrigerant leaks fast.",
    },
    {
      title: "Air Conditioning Installation",
      desc: "Stay cool and reduce bills. We install high-SEER central air conditioning systems customized to deliver balanced airflow throughout your home.",
    },
    {
      title: "Ductless Mini-Split Systems",
      desc: "Perfect for older homes, additions, or zone temperature control. Enjoy heating and cooling options without bulky, expensive ductwork.",
    },
    {
      title: "Seasonal AC Tune-Ups",
      desc: "Prepare for summer humidity. Our tune-ups include coil cleaning, electrical checks, filter swaps, and refrigerant pressure monitoring.",
    },
  ];

  return (
    <>
      <PageHero
        title="Air Conditioning Services in Manton, MI"
        description="Stay cool, dry, and comfortable through Michigan's humid summer months. We offer fast AC repairs, modern installations, and preventive care."
        breadcrumbs={[{ name: "AC Services" }]}
        backgroundImage="/cooling_hero.png"
      />

      {/* Services Grid */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 bg-white">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-secondary font-bold text-xs uppercase tracking-wider">
              Summer Comfort
            </span>
            <h2 className="text-3xl font-headings font-bold text-primary">
              Air Conditioning Solutions You Can Trust
            </h2>
            <p className="text-sm text-slate-500">
              We service and repair all major central cooling brands and advanced zone ductless systems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {coolingServices.map((service, index) => (
              <div
                key={index}
                className="bg-background-ice border border-slate-100 p-6 rounded-xl space-y-4 hover:shadow-sm transition"
              >
                <div className="flex items-center space-x-3 text-secondary">
                  <Snowflake className="w-5 h-5 text-secondary" />
                  <h3 className="font-headings font-bold text-base text-primary">
                    {service.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-650 leading-relaxed">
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
              Signs Your AC Needs a Tune-Up or Repair
            </h2>
            <p className="text-xs text-slate-500">
              Don&apos;t wait for total compressor failure. Look for these warning signs:
            </p>
            <ul className="space-y-3 pt-2">
              {[
                "Air conditioning is blowing lukewarm or warm air",
                "Weak airflow coming out of vents",
                "Water pooling around the indoor furnace/coil unit",
                "Squealing, grinding, or rattling noises from outside fan",
                "System cycles on and off too frequently",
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
              <h3 className="font-headings text-sm">Save Money with Smart Thermostats</h3>
            </div>
            <p className="text-xs text-slate-550 leading-relaxed">
              Upgrading to a smart thermostat matches cooling cycles to your schedule, reducing wear on your AC compressor and lowering electric bills. Ask our tech during your next tune-up!
            </p>
            <Link
              href="/contact"
              className="block w-full py-3 bg-primary hover:bg-slate-850 text-white font-bold text-center rounded-lg transition text-xs"
            >
              Ask About Upgrades
            </Link>
          </div>
        </div>
      </section>

      {/* Conversion Section */}
      <section className="py-16 px-4 sm:px-6 md:px-8 bg-white border-t border-slate-100">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-3xl font-headings font-bold text-primary">
            Ready to Beat the Summer Heat?
          </h2>
          <p className="text-sm text-slate-500">
            Book an AC safety check or consult our estimators for a free layout bid. No upfront obligation.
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
              Call (231) 878-7600
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
