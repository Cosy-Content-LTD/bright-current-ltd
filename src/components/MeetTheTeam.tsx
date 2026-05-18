import { CheckCircle2, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import teamImg from "@/assets/about-plumbing.jpg";
const MeetTheTeam = () => {
  return (
    <section className="py-24 bg-zinc-950">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80"
              alt="Bright Current Ltd Professional Electrician Team" 
              className="w-full h-full object-cover aspect-[4/5] filter saturate-[0.85] contrast-[1.1]"
            />
            <div className="absolute bottom-0 inset-x-0 p-8 bg-gradient-to-t from-black/90 to-transparent text-white">
              <p className="text-xl font-black uppercase tracking-tight">&quot;We treat every property as if it were our own. Safety and quality are non-negotiable.&quot;</p>
            </div>
            <div className="absolute top-0 left-0 w-1 h-full bg-amber-400" />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-block px-4 py-1 bg-amber-400/10 border border-amber-400/30 rounded-full text-amber-400 text-xs font-black uppercase tracking-widest mb-8">
              About Us
            </div>
            <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-white mb-6">MEET THE BRIGHT CURRENT TEAM</h2>
            <p className="text-zinc-400 leading-relaxed mb-10 text-lg font-medium">
              With over 5 years of dedicated electrical service across Beckton and Greater London, our team of certified professionals brings expertise, reliability and a commitment to safety to every single job.
            </p>
            
            <ul className="space-y-5 mb-12">
              {[
                "5+ Years Electrical Experience in East London",
                "Fully Insured & Certified Professionals",
                "NICEIC Approved & Part P Compliant",
                "Dedicated Beckton & Newham Based Team",
              ].map((item) => (
                <li key={item} className="flex items-center gap-4">
                  <div className="w-6 h-6 bg-amber-400 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-zinc-950" />
                  </div>
                  <span className="font-bold text-white uppercase tracking-wide text-sm">{item}</span>
                </li>
              ))}
            </ul>
            
            <Button size="lg" className="h-14 px-8 rounded-none font-black uppercase tracking-wide bg-amber-400 hover:bg-amber-300 text-zinc-950 shadow-lg shadow-amber-400/20 hover:scale-105 transition-all duration-200" asChild>
              <a href="tel:0712345678">
                <Phone className="w-5 h-5" />
                Call Directly: 0712345678
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MeetTheTeam;