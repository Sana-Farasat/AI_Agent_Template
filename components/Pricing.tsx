'use client';

import { Button } from '@/components/ui/button';
import { Check, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const plans = [
  {
    name: "Starter",
    price: "0",
    period: "/month",
    description: "Perfect for trying AI agents",
    features: [
      "1 Active Agent",
      "Basic Memory",
      "Web Browsing",
      "Community Support",
      "100 Messages/month"
    ],
    buttonText: "Get Started Free",
    popular: false,
    buttonVariant: "outline" as const
  },
  {
    name: "Pro",
    price: "29",
    period: "/month",
    description: "Best for individuals & freelancers",
    features: [
      "5 Active Agents",
      "Advanced Memory & Reasoning",
      "Unlimited Messages",
      "Priority Support",
      "Team Sharing",
      "500+ Integrations",
      "Custom Tools"
    ],
    buttonText: "Start Pro Trial",
    popular: true,
    buttonVariant: "default" as const
  },
  {
    name: "Enterprise",
    price: "99",
    period: "/month",
    description: "For teams & companies",
    features: [
      "Unlimited Agents",
      "Dedicated Infrastructure",
      "SSO & Advanced Security",
      "Custom AI Models",
      "Priority Training",
      "Audit Logs & Compliance",
      "24/7 Dedicated Support"
    ],
    buttonText: "Contact Sales",
    popular: false,
    buttonVariant: "outline" as const
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-zinc-950">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold tracking-tighter">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 text-xl text-zinc-400">
            Start free. Scale when you need more power.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`relative bg-zinc-900 border rounded-3xl p-8 flex flex-col h-full transition-all hover:border-violet-500/50 ${
                plan.popular ? 'border-violet-500 scale-105 shadow-2xl shadow-violet-500/20' : 'border-zinc-800'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-1 bg-violet-600 text-white text-sm font-medium rounded-full flex items-center gap-1">
                  <Star className="w-4 h-4" /> Most Popular
                </div>
              )}

              <div>
                <h3 className="text-2xl font-semibold">{plan.name}</h3>
                <p className="text-zinc-400 mt-2">{plan.description}</p>
              </div>

              <div className="mt-8 mb-8">
                <span className="text-6xl font-bold tracking-tighter">${plan.price}</span>
                <span className="text-zinc-400">{plan.period}</span>
              </div>

              <ul className="space-y-4 mb-10 flex-1">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" />
                    <span className="text-zinc-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button 
                size="lg" 
                variant={plan.buttonVariant}
                className={`w-full py-7 text-lg rounded-2xl ${plan.popular ? 'bg-white text-black hover:bg-white/90' : ''}`}
              >
                {plan.buttonText}
              </Button>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-zinc-500 mt-12 text-sm">
          14-day money-back guarantee • Cancel anytime • No hidden fees
        </p>
      </div>
    </section>
  );
}