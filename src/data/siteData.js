// src/data/siteData.js

export const siteData = {
  brand: "Nova AI",
  heroBadge: "AI Startup Template",
  tagline: "Launch smarter with AI-powered workflows",
  subtext:
    "A premium React landing page template for startups, SaaS products, and waitlist launches.",
  ctaPrimary: "Start Free Trial",
  ctaSecondary: "View Demo",

  // NOTE: short social-proof style trust items under hero buttons
  trustItems: ["Fast setup", "Responsive design", "Easy to customize"],

  features: [
    {
      id: 1,
      title: "Smart automation",
      text: "Automate repetitive work and keep your team moving faster."
    },
    {
      id: 2,
      title: "Real-time insights",
      text: "Track performance and uncover trends with a clean modern dashboard."
    },
    {
      id: 3,
      title: "Easy integrations",
      text: "Connect with the tools your customers already use every day."
    }
  ],

  pricing: [
    {
      id: 1,
      name: "Starter",
      price: "$19",
      text: "Great for simple launches and early-stage products.",
      highlight: false
    },
    {
      id: 2,
      name: "Pro",
      price: "$49",
      text: "Ideal for startups that want more polish and flexibility.",
      highlight: true
    },
    {
      id: 3,
      name: "Scale",
      price: "$99",
      text: "Built for growing teams that want a premium presentation.",
      highlight: false
    }
  ],

  faqs: [
    {
      id: 1,
      question: "Is this easy to customize?",
      answer: "Yes. All major content can be updated from one simple data file."
    },
    {
      id: 2,
      question: "Is it responsive?",
      answer: "Yes. The layout adapts cleanly across desktop, tablet, and mobile screens."
    },
    {
      id: 3,
      question: "What is it built with?",
      answer: "React, Vite, CSS, and Framer Motion."
    }
  ]
};