import { MessageSquare, Phone, ShieldCheck, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import heroImg from "@/assets/hero-plumbing.jpg";
const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-zinc-950 bg-center bg-cover bg-no-repeat overflow-hidden"
      style={{ backgroundImage: `url('https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1600&q=80')` }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-zinc-950/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/95 via-zinc-950/75 to-zinc-950/30" />

      <div className="container mx-auto px-6 sm:px-8 relative z-10 py-32">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs font-black uppercase tracking-widest mb-8">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              London&apos;s Trusted Electricians
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight text-white leading-[1.0] mb-8">
              POWER YOUR
              <br />
              <span className="text-amber-400">PROPERTY</span>
              <br />
              WITH CONFIDENCE
            </h1>

            <div className="flex items-center gap-4 mb-8">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-sm font-bold text-white">
                5.0/5 <span className="text-zinc-400 font-normal ml-1">based on 80+ verified reviews</span>
              </p>
            </div>

            <p className="text-lg text-zinc-300 leading-relaxed max-w-2xl mb-10">
              Fully insured, certified electrical professionals serving Beckton and the London Borough of Newham. From emergency call-outs to full rewires — we get it done right, first time.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-14">
              <Button size="lg" className="h-16 px-10 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 shadow-xl shadow-amber-400/20 font-black text-xl gap-4 group hover:scale-105 transition-all duration-200" asChild>
                <a href="tel:0712345678">
                  <Phone className="h-6 w-6 group-hover:animate-shake" />
                  Call 0712345678
                </a>
              </Button>
              <Button size="lg" variant="outline" className="h-16 px-10 rounded-xl border-2 border-white/30 text-white hover:bg-white/10 hover:border-amber-400 font-bold text-xl gap-4 hover:scale-105 transition-all duration-200" asChild>
                <a href="#services">
                  Our Services
                </a>
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm text-zinc-400 border-t border-zinc-700 pt-8">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-amber-400" />
                <span className="font-bold text-white">Fully Insured</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-amber-400" />
                <span className="font-bold text-white">Certified Professionals</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Floating stats card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 inline-flex bg-zinc-900 border border-zinc-700 rounded-2xl overflow-hidden divide-x divide-zinc-700"
        >
          <div className="px-8 py-6">
            <p className="text-4xl font-black text-amber-400">5+</p>
            <p className="text-[10px] uppercase font-black tracking-widest text-zinc-400 mt-1">Years Experience</p>
          </div>
          <div className="px-8 py-6">
            <p className="text-4xl font-black text-amber-400">24/7</p>
            <p className="text-[10px] uppercase font-black tracking-widest text-zinc-400 mt-1">Emergency Cover</p>
          </div>
          <div className="px-8 py-6">
            <p className="text-4xl font-black text-amber-400">100%</p>
            <p className="text-[10px] uppercase font-black tracking-widest text-zinc-400 mt-1">Satisfaction</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;