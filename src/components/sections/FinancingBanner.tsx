import React from "react";
import Link from "next/link";
import { CreditCard, CalendarCheck2 } from "lucide-react";

export default function FinancingBanner() {
  return (
    <div className="bg-primary text-white py-12 px-4 sm:px-6 md:px-8 relative overflow-hidden">
      {/* Subtle details */}
      <div className="absolute inset-y-0 right-0 w-1/3 bg-slate-900/30 skew-x-12 hidden md:block"></div>
      <div className="absolute top-1/2 left-1/3 w-40 h-40 bg-secondary/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center relative z-10 gap-6">
        <div className="flex items-center space-x-4 text-center md:text-left">
          <div className="p-3 bg-white/10 text-secondary rounded-full flex-shrink-0 hidden sm:flex">
            <CreditCard className="w-6 h-6 text-secondary" />
          </div>
          <div className="space-y-1">
            <h3 className="font-headings font-bold text-lg text-white">
              Need a New HVAC System? We Offer Flexible Financing
            </h3>
            <p className="text-xs text-slate-400 max-w-xl">
              Don&apos;t let budget keep you cold. Apply in minutes for affordable monthly payments with zero down options on qualified installations.
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <span className="hidden lg:flex items-center text-xs text-accent font-semibold">
            <CalendarCheck2 className="w-4 h-4 mr-1.5 text-accent" />
            Instant Approvals
          </span>
          <Link
            href="/financing"
            className="px-6 py-3 bg-accent hover:bg-amber-600 text-slate-900 font-bold rounded-lg shadow-sm hover:shadow transition text-xs sm:text-sm cursor-pointer"
          >
            Explore Financing Options
          </Link>
        </div>
      </div>
    </div>
  );
}
