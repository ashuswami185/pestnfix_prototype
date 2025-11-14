import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const StickyContactBar = () => {
  const phoneNumber = "8003032800";
  const whatsappNumber = "918003032800"; // Include country code for WhatsApp

  const handleCall = () => {
    window.location.href = `tel:${phoneNumber}`;
  };

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${whatsappNumber}?text=Hi, I'm interested in your services`, '_blank');
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-secondary text-white shadow-2xl animate-fade-in md:hidden">
      <div className="container mx-auto px-4 py-3">
        <div className="flex gap-2 justify-between items-center">
          <Button
            onClick={handleCall}
            className="flex-1 bg-white text-secondary hover:bg-white/90 font-semibold"
            size="lg"
          >
            <Phone className="mr-2 h-5 w-5" />
            Call Now
          </Button>
          <Button
            onClick={handleWhatsApp}
            className="flex-1 bg-green-500 text-white hover:bg-green-600 font-semibold"
            size="lg"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            WhatsApp
          </Button>
        </div>
      </div>
    </div>
  );
};

export default StickyContactBar;

