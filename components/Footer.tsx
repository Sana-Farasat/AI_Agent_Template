import Link from 'next/link';
import { Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-linear-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-bold tracking-tighter">Aether</span>
            </div>
            <p className="text-zinc-500 max-w-xs">
              Autonomous AI Agents that actually work.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-16 gap-y-10 text-sm">
            <div>
              <h4 className="font-semibold mb-4 text-white">Product</h4>
              <div className="space-y-3 text-zinc-400">
                <Link href="#features" className="block hover:text-white">Features</Link>
                <Link href="#demo" className="block hover:text-white">Demo</Link>
                <Link href="#pricing" className="block hover:text-white">Pricing</Link>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-white">Company</h4>
              <div className="space-y-3 text-zinc-400">
                <Link href="#" className="block hover:text-white">About</Link>
                <Link href="#" className="block hover:text-white">Blog</Link>
                <Link href="#" className="block hover:text-white">Careers</Link>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-white">Resources</h4>
              <div className="space-y-3 text-zinc-400">
                <Link href="#" className="block hover:text-white">Documentation</Link>
                <Link href="#" className="block hover:text-white">Help Center</Link>
                <Link href="#" className="block hover:text-white">Community</Link>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-white">Legal</h4>
              <div className="space-y-3 text-zinc-400">
                <Link href="#" className="block hover:text-white">Privacy</Link>
                <Link href="#" className="block hover:text-white">Terms</Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-zinc-800 text-center text-zinc-500 text-sm">
          © 2026 Aether AI. Made with ❤️ for the future.
        </div>
      </div>
    </footer>
  );
}