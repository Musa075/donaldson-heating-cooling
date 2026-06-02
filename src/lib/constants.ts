// Business Constants
export const BUSINESS_INFO = {
  name: "Donaldson Heating & Cooling",
  phone: "(231) 878-7600",
  phoneRaw: "2318787600",
  address: "8766 No 20 1/2 Rd, Manton, MI 49663",
  addressShort: "Manton, MI",
  email: "info@donaldsonheatingcooling.com",
  hours: [
    { days: "Monday - Friday", time: "8:00 AM - 5:00 PM" },
    { days: "Saturday", time: "8:00 AM - 12:00 PM" },
    { days: "Sunday", time: "Emergency Only" },
  ],
  emergencyHours: "24/7 Emergency Service Available",
};

// Navigation Links
export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "#",
    submenu: [
      { label: "Heating Services", href: "/heating" },
      { label: "AC Services", href: "/cooling" },
      { label: "HVAC Repair", href: "/repair" },
      { label: "Maintenance Plans", href: "/maintenance" },
    ],
  },
  { label: "Service Areas", href: "/service-areas" },
  { label: "Reviews", href: "/reviews" },
  { label: "Financing", href: "/financing" },
  { label: "Contact", href: "/contact" },
];

// Service Data
export const SERVICES = [
  {
    id: "heating",
    title: "Heating Services",
    shortDesc: "Furnace Repair, Furnace Installation, Heat Pump Services",
    description: "Prepare your home for Northern Michigan's freezing winters. We offer expert furnace installation, fast repairs, and heat pump optimization.",
    icon: "Flame",
    href: "/heating",
    features: ["Furnace Repair", "Furnace Installation", "Heat Pump Services", "Seasonal Safety Inspections"],
  },
  {
    id: "cooling",
    title: "Air Conditioning",
    shortDesc: "AC Repair, AC Installation, Seasonal Tune-Ups",
    description: "Stay cool and comfortable during the humid summer months. Count on us for energy-efficient AC installation and prompt repairs.",
    icon: "Snowflake",
    href: "/cooling",
    features: ["AC Repair", "AC Installation", "Seasonal Tune-Ups", "Ductless Mini-Splits"],
  },
  {
    id: "repair",
    title: "HVAC Repair",
    shortDesc: "Diagnostics, System Troubleshooting, Emergency Repairs",
    description: "Is your system acting up? Our certified technicians diagnose errors fast, offer honest recommendations, and perform long-lasting repairs.",
    icon: "Wrench",
    href: "/repair",
    features: ["System Troubleshooting", "Component Replacements", "Emergency Callouts", "All Major Brands Serviced"],
  },
  {
    id: "maintenance",
    title: "Maintenance Plans",
    shortDesc: "Preventive Service, Efficiency Optimization, Priority Scheduling",
    description: "Avoid unexpected breakdowns and lower utility bills. Our annual tune-ups keep your systems running at peak performance.",
    icon: "ShieldCheck",
    href: "/maintenance",
    features: ["Bi-annual Tune-Ups", "Priority Scheduling", "Discounts on Repairs", "Extended Equipment Life"],
  },
];

// Service Areas
export const SERVICE_AREAS = [
  { name: "Manton", zipcode: "49663", distance: "Local" },
  { name: "Cadillac", zipcode: "49601", distance: "15 miles" },
  { name: "Mesick", zipcode: "49668", distance: "12 miles" },
  { name: "Lake City", zipcode: "49651", distance: "18 miles" },
  { name: "Buckley", zipcode: "49620", distance: "14 miles" },
  { name: "Fife Lake", zipcode: "49633", distance: "16 miles" },
];

// Testimonials
export const TESTIMONIALS = [
  {
    name: "James K.",
    location: "Manton, MI",
    rating: 5,
    date: "May 2026",
    text: "Donaldson Heating & Cooling saved us when our furnace stopped working on a freezing January night. Fast response, super polite, and honest pricing!",
  },
  {
    name: "Sarah L.",
    location: "Cadillac, MI",
    rating: 5,
    date: "April 2026",
    text: "We had them install a new AC system. The technicians were neat, professional, and finished ahead of schedule. Highly recommend Donaldson!",
  },
  {
    name: "Robert M.",
    location: "Lake City, MI",
    rating: 5,
    date: "March 2026",
    text: "Honest recommendations. Another company said we needed an entire replacement, but Donaldson fixed a simple electrical issue for a fraction of the cost.",
  },
  {
    name: "Emily B.",
    location: "Mesick, MI",
    rating: 5,
    date: "May 2026",
    text: "We joined their maintenance plan last year. Our utility bills are lower and we have total peace of mind. Exceptional customer service!",
  },
];

// FAQs
export const FAQS = [
  {
    question: "How often should HVAC systems be serviced?",
    answer: "We recommend servicing your heating system in the fall and your cooling system in the spring. Regular bi-annual maintenance extends the life of your equipment and improves efficiency.",
  },
  {
    question: "Do you offer emergency HVAC repairs?",
    answer: "Yes! We provide emergency support throughout Manton and surrounding Northern Michigan communities. If your heat goes out in the middle of winter, call us at (231) 878-7600 immediately.",
  },
  {
    question: "What brands of HVAC systems do you service?",
    answer: "We service and repair all major brands of central air conditioners, furnaces, heat pumps, and ductless mini-splits. For new installations, we offer leading energy-efficient models.",
  },
  {
    question: "How long does a new HVAC installation take?",
    answer: "Most residential furnace or AC replacements can be completed in a single day. Complex configurations or full new construction installations may take 2 to 3 days. We always clean up fully before leaving.",
  },
  {
    question: "How can I improve my home's energy efficiency?",
    answer: "Simple steps include upgrading to a programmable smart thermostat, sealing duct leaks, replacing air filters monthly, and keeping up with seasonal maintenance. Upgrading old units to high-SEER/AFUE units offers the largest savings.",
  },
];
