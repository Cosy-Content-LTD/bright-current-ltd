import { Star } from "lucide-react";
import { motion } from "framer-motion";
const reviews = [
  {
    name: "Daniel O.",
    location: "Beckton, E6",
    text: "Bright Current sorted my consumer unit upgrade in no time. Professional, tidy and the price was exactly as quoted. Brilliant service.",
  },
  {
    name: "Priya S.",
    location: "Newham, E16",
    text: "Had a complete rewire done by these guys. Turned up on time every day, minimal disruption and the finish was immaculate. Highly recommended.",
  },
  {
    name: "Marcus T.",
    location: "East Ham, E6",
    text: "Emergency call at 10pm — power out in half the house. They arrived within the hour, traced the fault and had everything running again fast. Exceptional.",
  },
];

const ReviewsSection = () => {
  return (
    <section className="py-24 bg-zinc-900">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-block px-4 py-1 bg-amber-400/10 border border-amber-400/30 rounded-full text-amber-400 text-xs font-black uppercase tracking-widest mb-6">
              Reviews
            </div>
            <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-white">WHAT OUR CLIENTS SAY</h2>
          </div>
          <div className="flex items-center gap-2 text-amber-400">
            <Star className="w-6 h-6 fill-amber-400" />
            <span className="font-black text-2xl text-white">5.0</span>
            <span className="text-zinc-400 text-sm font-medium">(80+ reviews)</span>
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 bg-zinc-950 border border-zinc-700 hover:border-amber-400/40 transition-all duration-300 flex flex-col h-full"
            >
              <div className="text-6xl font-black text-amber-400 leading-none mb-4">&ldquo;</div>
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-zinc-300 mb-8 flex-grow leading-relaxed font-medium">
                {r.text}
              </p>
              <div className="border-t border-zinc-700 pt-6">
                <p className="font-black text-white uppercase tracking-wide">{r.name}</p>
                <p className="text-xs text-amber-400 uppercase tracking-widest mt-1 font-bold">{r.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;