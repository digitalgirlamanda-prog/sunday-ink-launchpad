export const PACKAGES = [
  {
    name: "Essentials",
    price: "$749",
    setup: "$1,499",
    audience: "For teams that need help answering calls.",
    features: ["AI call answering", "Business FAQs", "Lead capture and handoff"],
  },
  {
    name: "AI Receptionist Pro",
    price: "$1,499",
    setup: "$2,999",
    audience: "For businesses built around appointments.",
    features: ["Everything in Essentials", "Appointment scheduling", "Follow-up reminders"],
  },
  {
    name: "Business Automation Suite",
    price: "$2,499",
    setup: "$4,999",
    audience: "For teams connecting calls to operations.",
    features: ["Everything in Pro", "CRM integration", "Custom automated workflows"],
  },
] as const;
