"use client";

import React, { useState, useEffect } from "react";
import { X, Phone, Gift } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";

export default function ExitIntentModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasShown, setHasShown] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "", service: "repair" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // Check local storage so we don't spam the user
    const dismissed = localStorage.getItem("exit_intent_dismissed");
    if (dismissed === "true") {
      setHasShown(true);
    }

    const handleMouseLeave = (e: MouseEvent) => {
      if (hasShown) return;
      // Trigger if mouse leaves top of screen (clientY < 20)
      if (e.clientY < 20) {
        setIsOpen(true);
        setHasShown(true);
        localStorage.setItem("exit_intent_dismissed", "true");
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, [hasShown]);

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Simulate API call
    setTimeout(() => {
      setIsOpen(false);
    }, 3000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in-up">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full relative overflow-hidden border border-slate-100">
        {/* Accent Color Band */}
        <div className="bg-accent h-2 w-full"></div>

        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition p-1 rounded-full hover:bg-slate-100"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Content */}
        <div className="p-8 text-center">
          <div className="w-16 h-16 bg-amber-50 text-accent rounded-full flex items-center justify-center mx-auto mb-4 border border-amber-100">
            <Gift className="w-8 h-8" />
          </div>

          <h3 className="font-headings font-bold text-2xl text-primary mb-2">
            Wait! Don&apos;t Lose Your Cool
          </h3>
          <p className="text-sm text-slate-600 mb-6">
            Sign up now and get <strong className="text-primary font-bold">$50 OFF</strong> your first heating or cooling service or repair call!
          </p>

          {submitted ? (
            <div className="bg-green-50 text-green-800 p-4 rounded-lg border border-green-200">
              <p className="font-semibold text-sm">Coupon Code: DONALDSON50</p>
              <p className="text-xs mt-1">We will contact you shortly to schedule your service!</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3 text-left">
              <div>
                <label htmlFor="modal-name" className="block text-xs font-semibold text-slate-500 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  id="modal-name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full text-sm px-3 py-2 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-secondary focus:border-secondary"
                />
              </div>

              <div>
                <label htmlFor="modal-phone" className="block text-xs font-semibold text-slate-500 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="modal-phone"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="(231) 555-0199"
                  className="w-full text-sm px-3 py-2 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-secondary focus:border-secondary"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-accent hover:bg-amber-600 text-slate-900 font-bold rounded-md shadow transition text-sm cursor-pointer"
              >
                Claim $50 Off Coupon
              </button>
            </form>
          )}

          <div className="mt-6 pt-6 border-t border-slate-100 flex items-center justify-center space-x-2">
            <span className="text-xs text-slate-500">Or speak directly:</span>
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="text-secondary hover:text-blue-700 font-bold text-sm flex items-center"
            >
              <Phone className="w-3.5 h-3.5 mr-1" />
              {BUSINESS_INFO.phone}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
