import { Clock, MapPin, MessageSquare, Phone } from "lucide-react";
const FooterSection = () => {
  return (
    <footer className="bg-zinc-950 text-white py-20 overflow-hidden relative border-t border-zinc-800">
      <div className="container mx-auto px-6 sm:px-8 relative z-10">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#" className="flex flex-col mb-8">
              <span className="font-black text-4xl tracking-tight text-amber-400 leading-none uppercase">
                BRIGHT
              </span>
              <span className="font-black text-sm tracking-[0.2em] text-zinc-500 uppercase leading-none mt-1">
                CURRENT LTD
              </span>
            </a>
            <p className="text-zinc-400 leading-relaxed max-w-sm mb-10 font-medium">
              Your local, fully insured and certified electrical professionals serving Beckton, Newham and Greater London. Quality workmanship guaranteed on every job.
            </p>
            <div className="flex gap-4">
               <div className="w-12 h-12 bg-amber-400/10 flex items-center justify-center border border-amber-400/20">
                 <Clock className="w-6 h-6 text-amber-400" />
               </div>
               <div>
                 <p className="font-black text-white uppercase tracking-wide">24/7 Emergency Cover</p>
                 <p className="text-sm text-zinc-500 font-medium">Available Every Day of the Year</p>
               </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-black text-lg uppercase tracking-wide mb-8 text-white">Contact Us</h4>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="w-12 h-12 bg-amber-400/10 flex items-center justify-center border border-amber-400/20">
                  <Phone className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-zinc-500 mb-1 font-bold">24/7 Helpline</p>
                  <a href="tel:0712345678" className="text-2xl font-black hover:text-amber-400 transition-colors">0712345678</a>
                </div>
              </li>
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="font-black text-lg uppercase tracking-wide mb-8 text-white">Locations Served</h4>
            <div className="flex gap-4">
              <MapPin className="w-5 h-5 text-amber-400 flex-shrink-0 mt-1" />
              <p className="text-zinc-400 leading-relaxed text-sm font-medium">
                Oliver Gardens, Beckton, London Borough of Newham, Greater London, E6 5SB and surrounding East London areas.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-6 text-zinc-500 text-xs font-black tracking-widest uppercase">
          <p>&copy; {new Date().getFullYear()} BRIGHT CURRENT LTD. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-amber-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-amber-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
      
      {/* Decorative background element */}
      <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-amber-400/5 blur-[100px]" />
    </footer>
  );
};

export default FooterSection;