import React from "react";
import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import ServicesOverview from "@/components/sections/ServicesOverview";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import FeaturedService from "@/components/sections/FeaturedService";
import ServiceArea from "@/components/sections/ServiceArea";
import CustomerReviews from "@/components/sections/CustomerReviews";
import MaintenancePlan from "@/components/sections/MaintenancePlan";
import FinancingBanner from "@/components/sections/FinancingBanner";
import FAQSection from "@/components/sections/FAQSection";
import ContactCTA from "@/components/sections/ContactCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesOverview />
      <WhyChooseUs />
      <FeaturedService />
      <ServiceArea />
      <CustomerReviews />
      <MaintenancePlan />
      <FinancingBanner />
      <FAQSection />
      <ContactCTA />
    </>
  );
}
