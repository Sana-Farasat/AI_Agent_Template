'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: "How is Aether different from ChatGPT?",
    a: "ChatGPT is a chatbot. Aether is an autonomous agent that can take actions, remember context for months, use tools, and work without constant supervision."
  },
  {
    q: "Do I need coding experience?",
    a: "No. You can build powerful agents using our visual builder. Developers can also extend them with custom code."
  },
  {
    q: "Is my data private?",
    a: "Yes. We are SOC2 compliant. Your data is never used to train public models unless you explicitly allow it."
  },
  {
    q: "Can I cancel my subscription anytime?",
    a: "Yes. You can cancel or pause anytime with no penalties. We also offer 14-day money back guarantee."
  },
  {
    q: "What kind of agents can I build?",
    a: "Research agents, content creators, sales agents, customer support, personal assistants, data analysts — almost anything."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-zinc-950">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold tracking-tighter">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="border border-zinc-800 rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-8 py-6 flex justify-between items-center text-left hover:bg-zinc-900 transition"
              >
                <span className="text-lg font-medium">{faq.q}</span>
                <ChevronDown className={`w-5 h-5 transition ${openIndex === index ? 'rotate-180' : ''}`} />
              </button>
              
              {openIndex === index && (
                <div className="px-8 pb-8 text-zinc-400 leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}