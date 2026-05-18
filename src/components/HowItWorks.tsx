import { motion } from "framer-motion";
import { MessageSquare, FileText, CheckCircle2 } from "lucide-react";
const steps = [
  {
    icon: MessageSquare,
    title: "1. GET IN TOUCH",
    desc: "Call us on 0712345678 or send us a message. We respond immediately and assess your electrical need.",
  },
  {
    icon: FileText,
    title: "2. RECEIVE A QUOTE",
    desc: "Our certified electrician provides a clear, honest quote before any work starts. No surprises.",
  },
  {
    icon: CheckCircle2,
    title: "3. WORK COMPLETED",
    desc: "We complete the job to the highest standard, test everything thoroughly, and leave your property clean.",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-24 bg-zinc-900">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="text-center mb-20">
          <div className="inline-block px-4 py-1 bg-amber-400/10 border border-amber-400/30 rounded-full text-amber-400 text-xs font-black uppercase tracking-widest mb-6">
            Our Process
          </div>
          <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-white">HOW IT WORKS</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-10 left-1/4 right-1/4 h-0.5 bg-amber-400/30 z-0" />
          
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative z-10 flex flex-col items-center text-center bg-zinc-950 border border-zinc-700 p-10 hover:border-amber-400/50 transition-all duration-300"
            >
              <div className="w-20 h-20 bg-amber-400 flex items-center justify-center text-zinc-950 mb-8 shadow-lg shadow-amber-400/20">
                <step.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-black uppercase tracking-tight text-white mb-4">{step.title}</h3>
              <p className="text-zinc-400 leading-relaxed font-medium">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;