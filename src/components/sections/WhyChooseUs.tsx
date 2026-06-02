import React from "react";
import { MapPin, Zap, ThumbsUp, Award, Smile, ShieldAlert } from "lucide-react";
import Link from "next/link";

export default function WhyChooseUs() {
  const points = [
    {
      icon: MapPin,
      title: "Local Expertise",
      desc: "Deeply rooted in Manton, Cadillac, and Northern Michigan. We know local heating challenges.",
    },
    {
      icon: Zap,
      title: "Fast Response",
      desc: "Prompt scheduling, fast diagnostic dispatches, and emergency assistance when you need it.",
    },
    {
      icon: ThumbsUp,
      title: "Honest Solutions",
      desc: "Transparent diagnostics and fair recommendations. We never upsell equipment you don't need.",
    },
    {
      icon: Award,
      title: "Quality Workmanship",
      desc: "Certified, highly trained technicians. Every install and repair is executed to code standards.",
    },
    {
      icon: Smile,
      title: "Customer-Focused",
      desc: "Clear communication, clean working spaces, and respectful service from start to finish.",
    },
    {
      icon: ShieldAlert,
      title: "Comfort Guaranteed",
      desc: "Focused on keeping your home warm in the sub-zero winters and cool in the summer.",
    },
  ];

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 bg-background-ice" id="why-choose-us">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Visual Card */}
        <div className="lg:col-span-5 space-y-6">
          <span className="text-secondary font-semibold text-xs uppercase tracking-widest bg-blue-100/60 px-3 py-1 rounded-full">
            Our Commitment
          </span>
          <h2 className="text-3xl sm:text-4xl font-headings font-bold text-primary leading-tight">
            Why Wexford County Chooses Donaldson
          </h2>
          <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
            As a local family business, we treat our customers like neighbors. We understand that HVAC issues are stressful, which is why we focus on fast action, honest diagnosis, and reliable results.
          </p>

          <div className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm space-y-4">
            <div className="flex justify-between border-b border-slate-100 pb-3">
              <span className="text-xs font-semibold text-slate-500">Service Coverage</span>
              <span className="text-xs font-bold text-primary">Manton & 20-Mile Radius</span>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-3">
              <span className="text-xs font-semibold text-slate-500">Technician Training</span>
              <span className="text-xs font-bold text-primary">Licensed & EPA Certified</span>
            </div>
            <div className="flex justify-between pb-1">
              <span className="text-xs font-semibold text-slate-500">Pricing Promise</span>
              <span className="text-xs font-bold text-primary">Upfront, Flat-Rate Bids</span>
            </div>
          </div>

          <Link
            href="/about"
            className="inline-flex items-center text-xs font-bold text-primary hover:text-secondary transition"
          >
            <span>Learn More About Our Story</span>
            <span className="ml-1">→</span>
          </Link>
        </div>

        {/* Right Column: Icon Grid */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {points.map((point, index) => {
            const Icon = point.icon;
            return (
              <div
                key={index}
                className="p-5 bg-white rounded-xl shadow-sm hover:shadow transition border border-slate-50 flex items-start space-x-4"
              >
                <div className="p-2 bg-blue-50 text-secondary rounded-lg flex-shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-headings font-bold text-sm text-primary">
                    {point.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    {point.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
