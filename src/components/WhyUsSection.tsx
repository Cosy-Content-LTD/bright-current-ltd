import { ShieldCheck, Clock, CreditCard, Award } from "lucide-react";
import { motion } from "framer-motion";
const features = [
  {
    icon: Clock,
    title: "24/7 Emergency Cover",
    desc: "Electrical emergencies can&apos;t wait. Our certified electricians are on call around the clock, every day of the year.",
  },
  {
    icon: CreditCard,
    title: "Transparent Pricing",
    desc: "No hidden charges. We provide clear, upfront quotes before any work begins so you stay in control.",
  },
  {
    icon: ShieldCheck,
    title: "Fully Certified & Insured",
    desc: "All work is carried out by fully insured, certified professionals meeting the highest industry standards.",
  },
  {
    icon: Award,
    title: "5-Star Rated Service",
    desc: "Consistently rated 5 stars by our clients across Beckton, Newham and Greater London for quality and reliability.",
  },
];

const WhyUsSection = () => {
  return (
    <section className="py-24 bg-zinc-900">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-block px-4 py-1 bg-amber-400/10 border border-amber-400/30 rounded-full text-amber-400 text-xs font-black uppercase tracking-widest mb-6">
            Why Choose Us
          </div>
          <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-white mb-6">
            WHY BRIGHT CURRENT LTD?
          </h2>
          <p className="text-zinc-400 text-lg font-medium">The trusted electrical choice for homeowners and businesses across Beckton and East London for over 5 years.</p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-0 border border-zinc-700 rounded-2xl overflow-hidden">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`flex flex-col p-10 group hover:bg-amber-400/5 transition-all duration-300 border-t-4 border-amber-400 ${
                i < 3 ? "border-r border-zinc-700" : ""
              }`}
            >
              <div className="w-14 h-14 rounded-none bg-amber-400/10 flex items-center justify-center mb-8 group-hover:bg-amber-400 transition-colors duration-300">
                <f.icon className="w-7 h-7 text-amber-400 group-hover:text-zinc-950 transition-colors" />
              </div>
              <h3 className="text-lg font-black uppercase tracking-tight text-white mb-3">{f.title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed font-medium">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;