'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles, Play } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-20 flex items-center justify-center overflow-hidden">
    {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(at_50%_30%,rgba(139,92,246,0.15),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(at_70%_70%,rgba(236,72,153,0.15),transparent_50%)]" />

      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-700 bg-zinc-900/50 mb-8">
          <Sparkles className="w-4 h-4 text-violet-400" />
          <span className="text-sm text-zinc-400">Now in Early Access</span>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-tight"
        >
          Autonomous AI Agents <br />
          <span className="bg-linear-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
            That Actually Deliver
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-8 text-xl md:text-2xl text-zinc-400 max-w-3xl mx-auto"
        >
          Build, train, and deploy intelligent AI agents that work 24/7. 
          No more complex prompts. Just results.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Button size="lg" className="text-lg px-10 py-7 rounded-2xl bg-white text-black hover:bg-white/90 font-semibold group">
            Start Building Free
            <ArrowRight className="ml-3 group-hover:translate-x-1 transition" />
          </Button>

          <Button size="lg" variant="outline" className="text-lg px-8 py-7 rounded-2xl border-zinc-700 hover:bg-zinc-900">
            <Play className="mr-3" /> Watch 2min Demo
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12 text-sm text-zinc-500 flex items-center justify-center gap-8"
        >
          <div>✓ No credit card required</div>
          <div>✓ 10,000+ agents deployed</div>
          <div>✓ Used by teams at Vercel, OpenAI, Perplexity</div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2 text-zinc-500">
          <span className="text-xs tracking-widest">SCROLL TO EXPLORE</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            ↓
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}