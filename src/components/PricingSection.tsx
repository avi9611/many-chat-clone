// PricingSection.tsx
import React from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { CheckCircle2, Sparkles } from "lucide-react";

const plans = [
  {
    name: "Free Plan",
    price: "$0",
    period: "/month",
    features: [
      "Basic chat capabilities",
      "Limited message history",
      "Community support",
    ],
    cta: "Get Started",
    highlight: false,
  },
  {
    name: "Smart AI Plan",
    price: "$29",
    period: "/month",
    features: [
      "Advanced AI-powered chat",
      "Unlimited message history",
      "Priority support",
      "Early access to new features",
    ],
    cta: "Upgrade Now",
    highlight: true,
  },
];

export default function PricingSection() {
  return (
    <section className="w-full py-20 bg-white/90 flex flex-col items-center border-b border-gray-100 transition-all">
      <h2 className="text-4xl font-extrabold mb-4 text-blue-900 transition-all">Pricing</h2>
      <p className="mb-10 text-gray-700 text-lg text-center max-w-xl font-normal transition-all">
        Choose the plan that fits your needs. Upgrade anytime for advanced AI features.
      </p>
      <div className="flex flex-col md:flex-row gap-8 w-full max-w-4xl justify-center">
        {plans.map((plan, idx) => (
          <Card
            key={plan.name}
            className={`flex-1 flex flex-col items-center p-10 rounded-xl border border-gray-200 bg-white transition-all duration-300 ${
              plan.highlight
                ? "border-2 border-blue-600 bg-blue-50"
                : "bg-white"
            }`}
          >
            <div className="flex items-center gap-3 mb-4">
              {plan.highlight ? (
                <Sparkles className="text-blue-600" size={24} />
              ) : (
                <CheckCircle2 className="text-blue-400" size={22} />
              )}
              <span
                className={`text-xl font-semibold ${
                  plan.highlight ? "text-blue-700" : "text-gray-800"
                }`}
              >
                {plan.name}
              </span>
            </div>
            <div className="flex items-end mb-8">
              <span className={`text-4xl font-bold ${plan.highlight ? "text-blue-700" : "text-gray-900"}`}>{plan.price}</span>
              <span className="text-gray-500 ml-2 mb-1 text-lg">{plan.period}</span>
            </div>
            <ul className="mb-8 w-full">
              {plan.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-3 text-gray-700 mb-3 font-normal"
                >
                  <CheckCircle2 className="text-blue-300" size={18} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <Button
              className={`w-full py-3 text-lg font-semibold rounded-lg transition-all duration-300 ${
                plan.highlight
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "bg-gray-100 text-blue-700 hover:bg-blue-50"
              }`}
              size="lg"
            >
              {plan.cta}
            </Button>
          </Card>
        ))}
      </div>
    </section>
  );
}