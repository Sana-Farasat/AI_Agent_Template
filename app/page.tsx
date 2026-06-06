import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Demo from '../components/Demo';
import Pricing from '../components/Pricing';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 overflow-hidden">
      <Navbar />
      <Hero />
      <Features />
      <Demo />
      <Pricing />
      <Testimonials />
      <FAQ />
      <Footer />
    </main>
  );
}