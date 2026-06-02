import React from "react";
import PageHero from "@/components/sections/PageHero";
import { getMetadata } from "@/lib/seo";
import { MapPin, Phone, ShieldCheck } from "lucide-react";
import { SERVICE_AREAS, BUSINESS_INFO } from "@/lib/constants";
import Link from "next/link";

export const metadata = getMetadata({
  title: "Service Areas | HVAC Wexford County",
  description: "View our service areas for Donaldson Heating & Cooling in Manton, Cadillac, Mesick, Lake City, Buckley, and Fife Lake, Michigan.",
  path: "/service-areas",
});

export default function ServiceAreasPage() {
  return (
    <>
      <PageHero
        title="Our HVAC Service Areas"
        description="We serve homeowners and commercial spaces within a 20-mile radius of our shop in Manton, Michigan."
        breadcrumbs={[{ name: "Service Areas" }]}
        backgroundImage="/service_areas_hero.png"
      />

      {/* Areas detail */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 bg-white">
        <div className="max-w-5xl mx-auto space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-secondary font-bold text-xs uppercase tracking-wider">
              Local Dispatch Range
            </span>
            <h2 className="text-3xl font-headings font-bold text-primary">
              Serving Manton & Wexford Neighbors
            </h2>
            <p className="text-sm text-slate-500">
              Check if your location sits within our standard 20-mile priority service grid.
            </p>
          </div>

          {/* Service Areas Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICE_AREAS.map((area) => (
              <div
                key={area.name}
                className="bg-background-ice border border-slate-100 p-6 rounded-xl hover:shadow-sm transition space-y-3"
              >
                <div className="flex items-center space-x-2.5 text-secondary">
                  <MapPin className="w-5 h-5 text-secondary" />
                  <h3 className="font-headings font-bold text-base text-primary">
                    {area.name}, MI
                  </h3>
                </div>
                <div className="text-xs text-slate-500 space-y-1">
                  <div>Zip Code: <strong className="text-primary">{area.zipcode}</strong></div>
                  <div>Response Range: <strong className="text-primary">{area.distance}</strong> from shop</div>
                </div>
                <hr className="border-slate-200" />
                <p className="text-[11px] text-slate-650 leading-relaxed">
                  Available for heating maintenance, furnace installations, heat pump tune-ups, and urgent diagnostic repairs.
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Map note */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 bg-background-ice border-y border-slate-150">
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <h2 className="text-2xl font-headings font-bold text-primary">
            Slightly Outside Our Service Area?
          </h2>
          <p className="text-sm text-slate-500 leading-relaxed">
            If you are located slightly outside our standard 20-mile service radius, give us a call. We frequently accommodate adjacent Northern Michigan properties depending on availability and dispatch schedules.
          </p>
          <div className="pt-2">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="inline-flex items-center px-6 py-3 bg-primary hover:bg-slate-850 text-white font-bold rounded-lg text-xs transition space-x-2"
            >
              <Phone className="w-4 h-4 text-secondary" />
              <span>Call Dispatch to Check</span>
            </a>
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="py-16 px-4 sm:px-6 md:px-8 bg-white text-center">
        <div className="max-w-2xl mx-auto space-y-4">
          <h3 className="font-headings font-bold text-xl text-primary">
            Need Service at Your Home or Business?
          </h3>
          <p className="text-xs text-slate-550">
            Book a diagnostic visit. Let us restore your indoor comfort today.
          </p>
          <Link
            href="/contact"
            className="inline-block px-6 py-3 bg-accent hover:bg-amber-600 text-slate-900 font-bold rounded-lg text-xs transition"
          >
            Request Free Estimate
          </Link>
        </div>
      </section>
    </>
  );
}
