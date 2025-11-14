import { Link, useLocation } from "react-router-dom";
import { Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

const FloatingBookButton = () => {
  const location = useLocation();
  
  // Pages where the floating button should NOT appear
  const hiddenPaths = [
    '/booking',
    '/book/',      // Any path starting with /book/
    '/about',
    '/contact',
    '/login',
    '/signup',
    '/my-bookings',
    '/referral',
  ];
  
  // Check if current path should hide the button
  const shouldHide = hiddenPaths.some(path => 
    location.pathname === path || location.pathname.startsWith(path)
  );
  
  // Don't render if on a hidden path
  if (shouldHide) {
    return null;
  }
  
  return (
    <Link to="/services" className="fixed bottom-24 md:bottom-8 right-4 md:right-8 z-40 animate-float">
      <Button 
        variant="secondary" 
        size="lg" 
        className="rounded-full shadow-hover h-12 md:h-14 px-4 md:px-6"
      >
        <Calendar className="mr-2 h-4 md:h-5 w-4 md:w-5" />
        <span className="text-sm md:text-base">Book Now</span>
      </Button>
    </Link>
  );
};

export default FloatingBookButton;
