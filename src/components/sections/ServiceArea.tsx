"use client";

import React, { useState } from "react";
import { MapPin, Phone, ShieldCheck } from "lucide-react";
import { BUSINESS_INFO, SERVICE_AREAS } from "@/lib/constants";
import Link from "next/link";

export default function ServiceArea() {
  const [hoveredArea, setHoveredArea] = useState<string | null>(null);

  // SVG coordinates for towns representing Wexford & Grand Traverse region
  const areasMap = [
    { name: "Manton", cx: 150, cy: 120, r: 12, labelOffset: { x: 0, y: -20 } },
    { name: "Cadillac", cx: 160, cy: 220, r: 10, labelOffset: { x: 20, y: 5 } },
    { name: "Mesick", cx: 60, cy: 110, r: 9, labelOffset: { x: -20, y: 18 } },
    { name: "Lake City", cx: 250, cy: 150, r: 9, labelOffset: { x: 22, y: 5 } },
    { name: "Buckley", cx: 65, cy: 50, r: 9, labelOffset: { x: -15, y: -15 } },
    { name: "Fife Lake", cx: 170, cy: 40, r: 9, labelOffset: { x: 22, y: -5 } },
  ];

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 bg-background-ice" id="service-areas">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Service Details */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-secondary font-semibold text-xs uppercase tracking-widest bg-blue-100/60 px-3 py-1 rounded-full">
              Where We Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-headings font-bold text-primary leading-tight">
              Proudly Serving Manton & Nearby Communities
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed">
              Based in Manton, Michigan, Donaldson Heating & Cooling provides prompt service to homeowners and businesses throughout Wexford, Missaukee, and Grand Traverse counties.
            </p>

            {/* Service Areas Interactive List */}
            <div className="grid grid-cols-2 gap-3 pt-4">
              {SERVICE_AREAS.map((area) => (
                <div
                  key={area.name}
                  onMouseEnter={() => setHoveredArea(area.name)}
                  onMouseLeave={() => setHoveredArea(null)}
                  className={`p-4 bg-white rounded-lg border transition-all cursor-default ${
                    hoveredArea === area.name
                      ? "border-secondary bg-blue-50/20 shadow-sm"
                      : "border-slate-100"
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <MapPin
                      className={`w-4 h-4 ${
                        hoveredArea === area.name ? "text-secondary" : "text-slate-400"
                      }`}
                    />
                    <span className="font-headings font-bold text-sm text-primary">
                      {area.name}
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-450 mt-1 pl-6">
                    Zip Code: {area.zipcode} • {area.distance}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="px-6 py-3.5 bg-primary hover:bg-slate-850 text-white font-bold rounded-lg shadow-sm hover:shadow transition text-xs sm:text-sm text-center flex items-center justify-center space-x-2"
              >
                <Phone className="w-4 h-4 text-secondary" />
                <span>Call (231) 878-7600</span>
              </a>
              <Link
                href="/service-areas"
                className="px-6 py-3.5 border border-slate-200 hover:bg-white text-primary font-bold rounded-lg transition text-xs sm:text-sm text-center flex items-center justify-center space-x-2"
              >
                <ShieldCheck className="w-4 h-4 text-accent" />
                <span>View Full Map Details</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Interactive Styled SVGs Map */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-lg aspect-[4/3] bg-white rounded-2xl shadow-md border border-slate-100 p-6 flex flex-col justify-between relative overflow-hidden">
              <div className="text-center mb-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  Wexford County Service Range
                </span>
              </div>

              {/* Live SVG Map Grid */}
              <div className="flex-grow w-full relative">
                <svg
                  viewBox="0 0 320 260"
                  className="w-full h-full bg-slate-50/50 rounded-lg border border-dashed border-slate-200"
                >
                  {/* Service Radius Indicator */}
                  <circle
                    cx="150"
                    cy="120"
                    r="100"
                    fill="none"
                    stroke="#06B6D4"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                    className="opacity-40 animate-[spin_120s_linear_infinite]"
                  />
                  <circle
                    cx="150"
                    cy="120"
                    r="60"
                    fill="none"
                    stroke="#06B6D4"
                    strokeWidth="0.5"
                    strokeDasharray="2 2"
                    className="opacity-30"
                  />

                  {/* Connecting lines from center (Manton) to other towns */}
                  {areasMap.slice(1).map((point) => {
                    const isMantonHovered = hoveredArea === "Manton";
                    const isPointHovered = hoveredArea === point.name;
                    return (
                      <line
                        key={point.name}
                        x1="150"
                        y1="120"
                        x2={point.cx}
                        y2={point.cy}
                        stroke={isPointHovered || isMantonHovered ? "#06B6D4" : "#cbd5e1"}
                        strokeWidth={isPointHovered || isMantonHovered ? "1.5" : "0.75"}
                        strokeDasharray={isPointHovered || isMantonHovered ? "none" : "2 2"}
                        className="transition-all duration-300"
                      />
                    );
                  })}

                  {/* Render Town Pins */}
                  {areasMap.map((point) => {
                    const isHovered = hoveredArea === point.name;
                    const isCenter = point.name === "Manton";
                    return (
                      <g
                        key={point.name}
                        onMouseEnter={() => setHoveredArea(point.name)}
                        onMouseLeave={() => setHoveredArea(null)}
                        className="cursor-pointer group"
                      >
                        {/* Glow effect on hover */}
                        <circle
                          cx={point.cx}
                          cy={point.cy}
                          r={point.r + (isHovered ? 6 : 0)}
                          fill={isCenter ? "#F59E0B" : "#06B6D4"}
                          className={`transition-all duration-300 ${
                            isHovered ? "opacity-35" : "opacity-10"
                          }`}
                        />
                        {/* Pin Dot */}
                        <circle
                          cx={point.cx}
                          cy={point.cy}
                          r={isCenter ? 6 : 4.5}
                          fill={isCenter ? "#F59E0B" : "#06B6D4"}
                          stroke="#ffffff"
                          strokeWidth="1.5"
                          className="transition-all duration-300 group-hover:scale-125"
                        />
                        {/* Label text */}
                        <text
                          x={point.cx + point.labelOffset.x}
                          y={point.cy + point.labelOffset.y}
                          textAnchor="middle"
                          className={`font-headings font-bold text-[9px] select-none transition-all duration-300 ${
                            isHovered ? "fill-primary text-xs" : "fill-slate-500"
                          }`}
                        >
                          {point.name}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="flex justify-between items-center text-[10px] text-slate-400 mt-2 px-1">
                <span className="flex items-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-accent border border-white mr-1.5"></span>
                  Manton (Base Location)
                </span>
                <span className="flex items-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-secondary border border-white mr-1.5"></span>
                  20-Mile Radius Limit
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
