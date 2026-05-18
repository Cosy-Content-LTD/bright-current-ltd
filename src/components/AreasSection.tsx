import { MapPin } from "lucide-react";
const areas = [
  "Oliver Gardens",
  "Beckton",
  "Newham",
  "East Ham",
  "Custom House",
  "Royal Docks",
  "Canning Town",
  "Silvertown",
];

const AreasSection = () => {
  return (
    <section className="py-24 bg-zinc-950 border-t border-zinc-800">
      <div className="container mx-auto px-6 sm:px-8 text-center">
        <div className="inline-block px-4 py-1 bg-amber-400/10 border border-amber-400/30 rounded-full text-amber-400 text-xs font-black uppercase tracking-widest mb-8">
          Coverage
        </div>
        <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-white mb-4">SERVICE AREAS</h2>
        <p className="text-zinc-400 font-medium mb-14 text-lg">Serving Beckton, Newham and surrounding East London areas</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {areas.map((area) => (
            <div key={area} className="flex items-center justify-center gap-2 p-4 border border-zinc-700 bg-zinc-900 text-sm font-black uppercase tracking-wide text-white hover:border-amber-400 hover:text-amber-400 transition-all duration-200">
              <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0" />
              {area}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AreasSection;