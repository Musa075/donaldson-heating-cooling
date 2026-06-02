"use client";

import React from "react";
import Link from "next/link";
import { ClipboardList } from "lucide-react";

export default function FloatingEstimateButton() {
  return (
    <Link
      href="/contact?estimate=true"
      className="hidden sm:flex fixed bottom-6 right-6 z-40 bg-accent text-slate-900 hover:bg-amber-600 font-bold p-4 rounded-full shadow-lg items-center group transition-all duration-300 hover:pr-6"
      aria-label="Request Free Estimate"
    >
      <ClipboardList className="w-6 h-6 text-slate-950" />
      <span className="max-w-0 overflow-hidden font-headings font-bold text-sm group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 whitespace-nowrap">
        Free Estimate
      </span>
    </Link>
  );
}
