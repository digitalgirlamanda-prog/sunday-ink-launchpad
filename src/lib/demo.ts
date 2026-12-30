export const scenarios = [
  {
    name: "Med spa",
    service: "first facial consultation",
    question: "I’ve never had a facial. Where do I start?",
    answer:
      "We can start with a consultation so a provider can talk you through your options. Would you prefer Tuesday morning or Thursday afternoon?",
    follow: "Thursday afternoon, please.",
    reply: "I have 2:30 or 4 on Thursday. Which works better for your consultation?",
  },
  {
    name: "Dental",
    service: "new patient cleaning",
    question: "Are you taking new patients?",
    answer:
      "Yes, we are. Would you like a routine exam and cleaning, or do you need to speak with the dentist about a concern?",
    follow: "Just a cleaning and exam.",
    reply:
      "I can offer Wednesday at 9 or Friday at 11 for a new patient visit. Do either of those work?",
  },
  {
    name: "Home services",
    service: "air conditioning repair",
    question: "My AC stopped cooling. Can someone come today?",
    answer:
      "I can check the dispatch schedule. Is the system still running and blowing warm air, or has it shut off completely?",
    follow: "It’s running, but the air is warm.",
    reply:
      "I’ll flag that for the technician. We have a window from 3 to 5 today. Would you like me to request it?",
  },
];
