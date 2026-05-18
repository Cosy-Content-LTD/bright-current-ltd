import { AlertTriangle, ChevronRight, Droplets, Flame, PenTool, Siren, Wrench } from "lucide-react";
import { motion } from "framer-motion";
const services = [
  {
    icon: Flame,
    title: "Electrical Installations",
    desc: "Full electrical installations for new builds and renovations. Sockets, lighting, consumer units and more, done to code.",
  },
  {
    icon: AlertTriangle,
    title: "Emergency Electrical",
    desc: "24/7 emergency response for power failures, tripped fuses, sparking outlets and any urgent electrical hazard.",
  },
  {
    icon: Droplets,
    title: "Fault Finding & Repair",
    desc: "Precision fault diagnostics using industry-leading equipment to locate and fix electrical faults fast.",
  },
  {
    icon: Wrench,
    title: "Consumer Unit Upgrades",
    desc: "Replace outdated fuse boxes with modern RCD-protected consumer units for maximum safety and compliance.",
  },
  {
    icon: PenTool,
    title: "Lighting Design & Fit",
    desc: "From LED downlights to smart lighting systems — we design and install solutions that transform your space.",
  },
  {
    icon: Siren,
    title: "Safety Inspections (EICR)",
    desc: "Electrical Installation Condition Reports for landlords, homebuyers and businesses. Certificates issued same day.",
  },
];

const ServicesSection = () => (
  <section id="services" className="py-24 bg-zinc-950">
    <div className="container mx-auto px-6 sm:px-8">
      <div className="max-w-3xl mb-16">
        <div className="inline-block px-4 py-1 bg-amber-400/10 border border-amber-400/30 rounded-full text-amber-400 text-xs font-black uppercase tracking-widest mb-6">
          What We Do
        </div>
        <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-tight mb-6">
          ELECTRICAL SERVICES
        </h2>
        <p className="text-zinc-400 text-lg font-medium">
          Comprehensive electrical solutions for homes and businesses across Beckton and the London Borough of Newham.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="group bg-zinc-900 rounded-none p-8 border-t-4 border-amber-400 border border-zinc-800 hover:bg-zinc-800 hover:shadow-xl hover:shadow-amber-400/5 transition-all duration-300 flex flex-col h-full"
          >
            <div className="w-12 h-12 bg-amber-400/10 flex items-center justify-center mb-6 group-hover:bg-amber-400 transition-colors">
              <s.icon className="h-6 w-6 text-amber-400 group-hover:text-zinc-950" />
            </div>
            <h3 className="text-xl font-black uppercase tracking-tight text-white mb-3">
              {s.title}
            </h3>
            <p className="text-zinc-400 leading-relaxed mb-6 flex-grow font-medium">
              {s.desc}
            </p>
            <a 
              href="tel:0712345678" 
              className="inline-flex items-center gap-2 text-sm font-black text-amber-400 uppercase tracking-wide group-hover:gap-3 transition-all"
            >
              Call to Book <ChevronRight className="w-4 h-4" />
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;