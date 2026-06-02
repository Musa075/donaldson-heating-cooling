import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, ShieldCheck, Heart } from "lucide-react";
import { BUSINESS_INFO, SERVICES, SERVICE_AREAS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-primary text-slate-300 pt-16 pb-8 px-4 sm:px-6 md:px-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Column 1: About */}
        <div className="flex flex-col space-y-4">
          <div className="flex items-center space-x-2">
            <div className="flex items-center justify-center w-10 h-10 rounded bg-white/10 text-secondary font-black text-xl border-t-2 border-accent">
              D
            </div>
            <div className="flex flex-col">
              <span className="font-headings font-bold text-lg text-white leading-none tracking-tight">
                DONALDSON
              </span>
              <span className="text-[10px] tracking-wider text-slate-400 font-medium">
                HEATING & COOLING
              </span>
            </div>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            Manton&apos;s trusted local heating and cooling experts. Delivering fast, reliable service, and honest pricing across Northern Michigan.
          </p>
          <div className="flex items-center space-x-2 text-sm text-slate-400">
            <ShieldCheck className="w-5 h-5 text-secondary flex-shrink-0" />
            <span>Licensed & Insured HVAC Contractor</span>
          </div>
        </div>

        {/* Column 2: Our Services */}
        <div className="flex flex-col space-y-4">
          <h3 className="text-white font-headings font-semibold text-base">
            Our Services
          </h3>
          <ul className="space-y-2 text-sm">
            {SERVICES.map((s) => (
              <li key={s.id}>
                <Link
                  href={s.href}
                  className="hover:text-secondary hover:underline transition"
                >
                  {s.title}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/emergency"
                className="text-accent hover:underline font-semibold"
              >
                Emergency Repair Service
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Service Areas */}
        <div className="flex flex-col space-y-4">
          <h3 className="text-white font-headings font-semibold text-base">
            Service Areas
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed mb-1">
            We proudly serve Manton, MI and surrounding areas within 20 miles, including:
          </p>
          <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-sm text-slate-400">
            {SERVICE_AREAS.map((area) => (
              <Link
                key={area.name}
                href="/service-areas"
                className="hover:text-secondary transition"
              >
                • {area.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Column 4: Contact Info */}
        <div className="flex flex-col space-y-4">
          <h3 className="text-white font-headings font-semibold text-base">
            Contact Us
          </h3>
          <ul className="space-y-3 text-sm text-slate-400">
            <li className="flex items-start">
              <MapPin className="w-4 h-4 mr-2.5 text-accent mt-0.5 flex-shrink-0" />
              <a
                href="https://maps.google.com/maps?hl=en&q=Donaldson%20Heating%20%26%20Cooling,%208766%20No%2020%201/2%20Rd,%20Manton,%20MI%2049663"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-secondary hover:underline transition"
              >
                {BUSINESS_INFO.address}
              </a>
            </li>
            <li className="flex items-center">
              <Phone className="w-4 h-4 mr-2.5 text-secondary flex-shrink-0" />
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="text-white hover:text-secondary font-bold text-base transition"
              >
                {BUSINESS_INFO.phone}
              </a>
            </li>
            <li className="flex items-center">
              <Mail className="w-4 h-4 mr-2.5 text-secondary flex-shrink-0" />
              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="hover:text-secondary transition"
              >
                {BUSINESS_INFO.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <hr className="border-slate-800 my-10 max-w-7xl mx-auto" />

      {/* Copyright Bar */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 space-y-4 md:space-y-0">
        <div>
          &copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. All Rights
          Reserved.
        </div>
        <div className="flex space-x-4">
          <Link href="/privacy" className="hover:text-slate-400">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-slate-400">
            Terms of Service
          </Link>
        </div>
        <div className="flex items-center">
          <span>Made with</span>
          <Heart className="w-3.5 h-3.5 mx-1 text-red-500 fill-red-500" />
          <span>in Michigan</span>
        </div>
      </div>
    </footer>
  );
}
