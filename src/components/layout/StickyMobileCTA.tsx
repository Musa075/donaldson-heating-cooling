import React from "react";
import { Phone, Calendar } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";
import Link from "next/link";

export default function StickyMobileCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200 shadow-lg flex sm:hidden">
      <a
        href={`tel:${BUSINESS_INFO.phoneRaw}`}
        className="flex-1 bg-primary text-white font-bold text-center py-4 flex items-center justify-center space-x-2 active:bg-slate-800 transition"
      >
        <Phone className="w-5 h-5 text-secondary animate-bounce" />
        <span>Call Now</span>
      </a>
      <Link
        href="/contact?estimate=true"
        className="flex-1 bg-accent text-slate-900 font-bold text-center py-4 flex items-center justify-center space-x-2 active:bg-amber-600 transition"
      >
        <Calendar className="w-5 h-5 text-slate-900" />
        <span>Get Estimate</span>
      </Link>
    </div>
  );
}
