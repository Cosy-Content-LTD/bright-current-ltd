import { MessageSquare, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
const MobileCTA = () => {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-50 p-4 bg-zinc-950/95 backdrop-blur-lg border-t border-zinc-800 flex gap-3">
      <Button className="flex-1 gap-3 h-14 text-base font-black uppercase tracking-wide bg-amber-400 text-zinc-950 shadow-lg shadow-amber-400/20 hover:bg-amber-300 transition-all duration-200" asChild>
        <a href="tel:0712345678">
          <Phone className="h-5 w-5 animate-shake" />
          Call 0712345678
        </a>
      </Button>
    </div>
  );
};

export default MobileCTA;