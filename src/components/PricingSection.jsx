import React from "react";

const plans = [
  {
    name: "Basic",
    price: "$50/mo",
    seats: "3 Seats",
    features: [
      "2-Way Text & Email Conversations",
      "GMB Messaging & Web Chat",
      "Reputation Management",
      "Facebook Messenger",
      "CRM & Calendar (Schedule App)"
    ],
  },
  {
    name: "Standard",
    price: "$150/mo",
    seats: "5 Seats",
    features: [
      "Everything in Basic",
      "Email & SMS Marketing",
      "Funnels",
      "AI Content Generation (50 Credits/Mo)",
      "Campaigns & Missed Call Text Back"
    ],
  },
  {
    name: "Premium",
    price: "$250/mo",
    seats: "Unlimited Seats",
    features: [
      "Everything in Standard",
      "Unlimited Funnels",
      "AI Content Generation (200 Credits/Mo)",
      "Blogs, Memberships & Websites",
      "Advanced Automations & Workflows"
    ],
  },
  {
    name: "Enterprise",
    price: "Custom Pricing",
    seats: "Unlimited Seats",
    features: [
      "Everything in Premium",
      "Dedicated Account Manager",
      "HIPAA Compliance & SLA Support",
      "Custom Integrations & White Label Mobile App",
      "Enterprise-grade Security Audit"
    ],
  },
];

export default function PricingSection() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Pricing Plans</h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className="bg-gray-50 rounded-2xl shadow hover:shadow-lg transition p-6 flex flex-col"
            >
              <h3 className="text-xl font-bold mb-2 text-center">{plan.name}</h3>
              <p className="text-center text-sm text-gray-600 mb-4">
                {plan.seats}
              </p>
              <p className="text-center text-3xl font-bold text-blue-600 mb-6">
                {plan.price}
              </p>
              <ul className="space-y-2 flex-1">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <span className="text-green-500">✅</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              <button className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg">
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
