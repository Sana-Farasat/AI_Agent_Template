'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/80 backdrop-blur-lg border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-linear-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-2xl font-bold tracking-tighter">Aether</span>
              <span className="text-xs text-zinc-500 block -mt-1">AI Agents</span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-10">
            <Link href="#features" className="text-zinc-400 hover:text-white transition-colors">Features</Link>
            <Link href="#demo" className="text-zinc-400 hover:text-white transition-colors">Demo</Link>
            <Link href="#pricing" className="text-zinc-400 hover:text-white transition-colors">Pricing</Link>
            <Link href="#faq" className="text-zinc-400 hover:text-white transition-colors">FAQ</Link>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="text-zinc-400 hover:text-white"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>

            <Button variant="outline" className="hidden md:flex border-zinc-700 hover:bg-zinc-900">
              Log in
            </Button>

            <Button className="bg-white text-black hover:bg-white/90 font-medium">
              Get Started Free
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-6 border-t border-zinc-800">
            <div className="flex flex-col gap-6 text-center">
              <Link href="#features" className="text-lg text-zinc-400 hover:text-white">Features</Link>
              <Link href="#demo" className="text-lg text-zinc-400 hover:text-white">Demo</Link>
              <Link href="#pricing" className="text-lg text-zinc-400 hover:text-white">Pricing</Link>
              <Link href="#faq" className="text-lg text-zinc-400 hover:text-white">FAQ</Link>
              
              <div className="pt-4 border-t border-zinc-800 flex flex-col gap-4">
                <Button variant="outline">Log in</Button>
                <Button>Get Started Free</Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}