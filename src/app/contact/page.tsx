"use client";

import React, { useState } from "react";
import PageHero from "@/components/sections/PageHero";
import { Phone, Mail, MapPin, Clock, ShieldCheck, Info } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "general",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHero
        title="Contact Us"
        description="Reach out to Donaldson Heating & Cooling. Ask questions, request service calls, or book a free equipment replacement estimate."
        breadcrumbs={[{ name: "Contact" }]}
        backgroundImage="/contact_hero.png"
      />

      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Contact details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <h2 className="text-2xl font-headings font-bold text-primary">
                Get In Touch With Our Team
              </h2>
              <p className="text-sm text-slate-500 leading-relaxed">
                Whether you need routine maintenance or have questions about a new furnace or heat pump install, we are here to support you.
              </p>
            </div>

            <div className="space-y-6">
              {/* Phone info */}
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-blue-50 text-secondary rounded-lg flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-headings font-bold text-sm text-primary">Phone Hotline</h4>
                  <a
                    href={`tel:${BUSINESS_INFO.phoneRaw}`}
                    className="text-base font-extrabold text-secondary hover:underline"
                  >
                    {BUSINESS_INFO.phone}
                  </a>
                  <span className="text-[10px] text-slate-450 block mt-0.5">
                    24/7 emergency dispatch lines open
                  </span>
                </div>
              </div>

              {/* Address info */}
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-blue-50 text-secondary rounded-lg flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-headings font-bold text-sm text-primary">Our Shop</h4>
                  <p className="text-sm text-slate-600">{BUSINESS_INFO.address}</p>
                </div>
              </div>

              {/* Hours info */}
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-blue-50 text-secondary rounded-lg flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-headings font-bold text-sm text-primary">Business Hours</h4>
                  <div className="text-xs text-slate-600 space-y-0.5 mt-0.5">
                    {BUSINESS_INFO.hours.map((h, i) => (
                      <div key={i}>
                        {h.days}: <strong className="text-primary font-medium">{h.time}</strong>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Complete Form */}
          <div className="lg:col-span-7 bg-background-ice border border-slate-150 p-8 rounded-2xl shadow-sm">
            <h3 className="font-headings font-bold text-lg text-primary mb-1">
              Send a Service Message
            </h3>
            <p className="text-[11px] text-slate-500 mb-6">
              Complete the form below and we will contact you during standard business hours.
            </p>

            {submitted ? (
              <div className="bg-green-50 text-green-800 p-6 rounded-lg text-center border border-green-150 space-y-3">
                <span className="text-2xl">✓</span>
                <h4 className="font-headings font-bold text-sm text-primary">Message Received!</h4>
                <p className="text-xs text-slate-550 leading-relaxed">
                  Thank you, {formData.name}. We will contact you at {formData.phone} or {formData.email} shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-500 mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="John Doe"
                      className="w-full text-sm px-3.5 py-2.5 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-secondary focus:border-secondary bg-white"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold text-slate-500 mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="contact-phone"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(231) 555-0199"
                      className="w-full text-sm px-3.5 py-2.5 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-secondary focus:border-secondary bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-500 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full text-sm px-3.5 py-2.5 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-secondary focus:border-secondary bg-white"
                  />
                </div>

                <div>
                  <label htmlFor="contact-service" className="block text-xs font-semibold text-slate-500 mb-1.5">
                    Select Topic
                  </label>
                  <select
                    id="contact-service"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full text-sm px-3.5 py-2.5 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-secondary focus:border-secondary bg-white text-slate-650"
                  >
                    <option value="general">General HVAC Questions</option>
                    <option value="repair">Schedule a Repair Diagnostic</option>
                    <option value="replace">Free Replacement Estimate Bid</option>
                    <option value="maintenance">Maintenance Agreements</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-msg" className="block text-xs font-semibold text-slate-500 mb-1.5">
                    Your Message
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Provide details about your query..."
                    className="w-full text-sm px-3.5 py-2.5 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-secondary focus:border-secondary bg-white resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-accent hover:bg-amber-600 text-slate-900 font-bold rounded-lg shadow transition text-sm cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

        </div>
      </section>

      {/* Styled SVG map overlay for visuals */}
      <section className="bg-background-ice border-t border-slate-150 py-12 px-4 sm:px-6 md:px-8">
        <div className="max-w-4xl mx-auto space-y-4 text-center">
          <div className="flex items-center justify-center space-x-2 text-primary font-bold">
            <Info className="w-5 h-5 text-secondary" />
            <h3 className="font-headings text-sm">Location Shop Highlights</h3>
          </div>
          <div className="w-full max-w-2xl mx-auto aspect-[16/9] bg-slate-100 rounded-xl border border-slate-200 overflow-hidden shadow-sm">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2851.95830640361!2d-85.4317767!3d44.3724464!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8818da784f948197%3A0x896fd35c5d55cc39!2sDonaldson%20Heating%20%26%20Cooling!5e0!3m2!1sen!2s!4v1780407705711!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Donaldson Heating & Cooling Location Map"
            ></iframe>
          </div>
        </div>
      </section>
    </>
  );
}
