"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Menu, X, ChevronDown, Clock, ShieldCheck } from "lucide-react";
import { BUSINESS_INFO, NAV_LINKS } from "@/lib/constants";

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);

  // Monitor scroll for sticking effects
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on navigate
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header className="w-full flex flex-col z-50">
      {/* Top Banner (Hidden when scrolled a lot, or just kept thin) */}
      <div className="bg-primary text-white text-xs py-2 px-4 sm:px-6 md:px-8 flex flex-col sm:flex-row justify-between items-center border-b border-slate-800">
        <div className="flex items-center space-x-4 mb-1 sm:mb-0">
          <span className="flex items-center text-slate-300">
            <Clock className="w-3.5 h-3.5 mr-1 text-accent" />
            Mon-Fri: 8am-5pm | Sat: 8am-12pm
          </span>
          <span className="hidden md:inline-flex items-center text-slate-300">
            <ShieldCheck className="w-3.5 h-3.5 mr-1 text-secondary" />
            Licensed & Experienced HVAC Experts
          </span>
        </div>
        <div className="flex items-center space-x-3">
          <span className="text-accent font-semibold flex items-center animate-pulse">
            <span className="w-2 h-2 rounded-full bg-accent mr-1.5 inline-block"></span>
            24/7 Emergency Dispatch
          </span>
          <a
            href={`tel:${BUSINESS_INFO.phoneRaw}`}
            className="hover:text-secondary font-bold transition flex items-center text-slate-200"
          >
            <Phone className="w-3 h-3 mr-1 text-secondary" />
            {BUSINESS_INFO.phone}
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`w-full py-4 px-4 sm:px-6 md:px-8 bg-white transition-all duration-300 ${
          scrolled
            ? "sticky top-0 shadow-md border-b border-slate-100 bg-white/95 backdrop-blur-sm"
            : ""
        }`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="flex items-center justify-center w-10 h-10 rounded bg-primary text-secondary font-black text-xl border-t-2 border-accent">
              D
            </div>
            <div className="flex flex-col">
              <span className="font-headings font-bold text-lg text-primary leading-none tracking-tight">
                DONALDSON
              </span>
              <span className="text-[10px] tracking-wider text-slate-500 font-medium">
                HEATING & COOLING
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-6">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;

              if (link.submenu) {
                return (
                  <div
                    key={link.label}
                    className="relative group py-2"
                    onMouseEnter={() => setOpenSubmenu(link.label)}
                    onMouseLeave={() => setOpenSubmenu(null)}
                  >
                    <button className="flex items-center space-x-1 font-medium text-slate-700 hover:text-secondary transition text-sm cursor-pointer">
                      <span>{link.label}</span>
                      <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-secondary transition-transform duration-200 group-hover:rotate-180" />
                    </button>
                    {/* Dropdown Menu */}
                    <div className="absolute top-full left-0 w-52 bg-white shadow-lg border border-slate-100 rounded-md py-2 transition-all duration-300 opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-2 group-hover:translate-y-0">
                      {link.submenu.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-secondary transition"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`font-medium text-sm transition-colors ${
                    isActive
                      ? "text-secondary font-semibold"
                      : "text-slate-700 hover:text-secondary"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* CTA Buttons */}
          <div className="hidden sm:flex items-center space-x-3">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="px-4 py-2 border border-slate-200 hover:border-slate-300 text-primary font-semibold text-sm rounded-md transition flex items-center space-x-2"
            >
              <Phone className="w-4 h-4 text-secondary" />
              <span>Call Now</span>
            </a>
            <Link
              href="/contact?estimate=true"
              className="bg-accent hover:bg-amber-600 text-slate-900 font-bold text-sm px-5 py-2.5 rounded-md transition-all shadow-sm hover:shadow"
            >
              Get Free Estimate
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-3">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="sm:hidden p-2 rounded-md border border-slate-200 text-primary"
            >
              <Phone className="w-4 h-4 text-secondary" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md hover:bg-slate-100 text-slate-700 transition"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 top-[110px] bg-white z-40 border-t border-slate-100 flex flex-col p-6 animate-fade-in-up">
            <div className="flex flex-col space-y-4 overflow-y-auto pb-20">
              {NAV_LINKS.map((link) => {
                if (link.submenu) {
                  return (
                    <div key={link.label} className="flex flex-col space-y-2">
                      <button
                        onClick={() =>
                          setOpenSubmenu(
                            openSubmenu === link.label ? null : link.label
                          )
                        }
                        className="flex justify-between items-center text-left font-semibold text-slate-800 text-base"
                      >
                        <span>{link.label}</span>
                        <ChevronDown
                          className={`w-5 h-5 text-slate-500 transition-transform ${
                            openSubmenu === link.label ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {openSubmenu === link.label && (
                        <div className="pl-4 border-l-2 border-slate-100 flex flex-col space-y-2 mt-1">
                          {link.submenu.map((sub) => (
                            <Link
                              key={sub.label}
                              href={sub.href}
                              className="text-slate-600 hover:text-secondary text-sm py-1 transition"
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`font-semibold text-base py-1 transition-colors ${
                      isActive ? "text-secondary" : "text-slate-800 hover:text-secondary"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <hr className="border-slate-100 my-4" />
              <div className="flex flex-col space-y-3">
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="w-full py-3 bg-slate-50 hover:bg-slate-100 text-primary font-bold text-center rounded-md border border-slate-200 transition flex justify-center items-center space-x-2"
                >
                  <Phone className="w-5 h-5 text-secondary" />
                  <span>Call {BUSINESS_INFO.phone}</span>
                </a>
                <Link
                  href="/contact?estimate=true"
                  className="w-full py-3 bg-accent hover:bg-amber-600 text-slate-900 font-bold text-center rounded-md transition"
                >
                  Get Free Estimate
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
