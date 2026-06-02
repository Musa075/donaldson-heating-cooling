import React from "react";
import { Star, MapPin, Zap, ThumbsUp } from "lucide-react";

export default function TrustBar() {
  const trustItems = [
    {
      icon: Star,
      title: "4.9-Star Google Rated",
      desc: "Top customer feedback in Manton",
      iconColor: "text-amber-500 fill-amber-500",
    },
    {
      icon: MapPin,
      title: "Local HVAC Experts",
      desc: "Proudly serving Wexford County",
      iconColor: "text-secondary",
    },
    {
      icon: Zap,
      title: "Fast Response Service",
      desc: "Same-day service availability",
      iconColor: "text-accent",
    },
    {
      icon: ThumbsUp,
      title: "100% Satisfaction Focus",
      desc: "Comfort guaranteed every visit",
      iconColor: "text-blue-600",
    },
  ];

  return (
    <div className="bg-background-ice border-y border-slate-100 py-8 px-4 sm:px-6 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
          {trustItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left space-y-2 sm:space-y-0 sm:space-x-3.5"
              >
                <div className="p-2.5 bg-white rounded-lg shadow-sm border border-slate-50/50 flex-shrink-0">
                  <Icon className={`w-5 h-5 ${item.iconColor}`} />
                </div>
                <div className="flex flex-col">
                  <span className="font-headings font-bold text-sm text-primary">
                    {item.title}
                  </span>
                  <span className="text-[11px] text-slate-500 mt-0.5">
                    {item.desc}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
