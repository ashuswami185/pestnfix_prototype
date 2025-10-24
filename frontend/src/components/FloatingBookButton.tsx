import { Link } from "react-router-dom";
import { Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

const FloatingBookButton = () => {
  return (
    <Link to="/booking" className="fixed bottom-8 right-8 z-40 animate-float">
      <Button 
        variant="secondary" 
        size="lg" 
        className="rounded-full shadow-hover h-14 px-6"
      >
        <Calendar className="mr-2 h-5 w-5" />
        Book Now
      </Button>
    </Link>
  );
};

export default FloatingBookButton;
