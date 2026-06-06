'use client';

import { motion } from 'framer-motion';
import { Brain, Zap, Globe, Shield, Users, Code2, Sparkles, Clock } from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: "Autonomous Intelligence",
    desc: "Agents that think, plan, and execute tasks independently with memory & reasoning.",
    color: "violet"
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    desc: "Deploy agents in seconds. Real-time responses with sub-second latency.",
    color: "fuchsia"
  },
  {
    icon: Globe,
    title: "Web + Tools",
    desc: "Browse internet, use APIs, send emails, and control 500+ tools natively.",
    color: "cyan"
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    desc: "SOC2, GDPR compliant. Your data stays private. Full audit logs.",
    color: "emerald"
  },
  {
    icon: Users,
    title: "Team Collaboration",
    desc: "Share agents with your team. Role-based access and shared memory.",
    color: "amber"
  },
  {
    icon: Code2,
    title: "Code + No-Code",
    desc: "Use visual builder or write custom logic in TypeScript/Python.",
    color: "rose"
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-zinc-950">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900 border border-zinc-800 mb-4">
            <Sparkles className="w-4 h-4 text-violet-400" />
            <span className="uppercase text-sm tracking-widest text-zinc-400">Capabilities</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold tracking-tighter">
            Built for the future of work
          </h2>
          <p className="mt-4 text-xl text-zinc-400 max-w-2xl mx-auto">
            Everything you need to create powerful AI agents that deliver real results.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="group relative bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 hover:border-violet-500/30 transition-all duration-300"
            >
              <div className={`w-14 h-14 rounded-2xl bg-linear-to-br from-${feature.color}-500/10 to-transparent flex items-center justify-center mb-6 group-hover:scale-110 transition`}>
                <feature.icon className={`w-8 h-8 text-${feature.color}-400`} />
              </div>
              
              <h3 className="text-2xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{feature.desc}</p>

              {/* Subtle shine effect */}
              <div className="absolute inset-0 bg-linear-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 rounded-3xl transition pointer-events-none" />
            </motion.div>
          ))}

          {/* Highlight Card - Bigger one */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="md:col-span-2 lg:col-span-1 lg:row-span-2 bg-linear-to-br from-zinc-900 to-zinc-950 border border-violet-500/30 rounded-3xl p-10 flex flex-col justify-between hover:border-violet-500/60 transition-all"
          >
            <div>
              <div className="uppercase text-xs tracking-widest text-violet-400 mb-4">Most Popular</div>
              <h3 className="text-4xl font-bold leading-tight">Memory That Lasts Forever</h3>
              <p className="text-zinc-400 mt-6 text-lg">
                Your agents remember every conversation, project, and preference across months.
              </p>
            </div>
            
            <div className="mt-12 text-7xl opacity-10">🧠</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}