import { useState, useEffect } from "react";
import { Flame, Eye, Clock, TrendingUp } from "lucide-react";

const UrgencyIndicator = () => {
  const [viewersCount, setViewersCount] = useState(15);
  const [slotsLeft, setSlotsLeft] = useState(3);
  const [timeLeft, setTimeLeft] = useState({ hours: 23, minutes: 59, seconds: 59 });

  // Simulate live viewers
  useEffect(() => {
    const interval = setInterval(() => {
      setViewersCount((prev) => {
        const change = Math.random() > 0.5 ? 1 : -1;
        const newCount = prev + change;
        return Math.max(10, Math.min(25, newCount)); // Keep between 10-25
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Countdown timer for offer
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        seconds--;
        
        if (seconds < 0) {
          seconds = 59;
          minutes--;
        }
        if (minutes < 0) {
          minutes = 59;
          hours--;
        }
        if (hours < 0) {
          hours = 23;
          minutes = 59;
          seconds = 59;
        }
        
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-gradient-to-r from-orange-50 via-red-50 to-orange-50 border-y border-orange-200 py-4">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
          {/* Live Viewers */}
          <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm animate-pulse">
            <Eye className="h-5 w-5 text-blue-500" />
            <span className="text-sm font-semibold">
              <span className="text-blue-600">{viewersCount}</span> people viewing now
            </span>
          </div>

          {/* Limited Slots */}
          <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm">
            <Flame className="h-5 w-5 text-orange-500 animate-pulse" />
            <span className="text-sm font-semibold">
              Only <span className="text-orange-600">{slotsLeft} slots</span> left today!
            </span>
          </div>

          {/* Countdown Timer */}
          <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm">
            <Clock className="h-5 w-5 text-red-500" />
            <span className="text-sm font-semibold">
              Offer ends in{" "}
              <span className="text-red-600 font-mono">
                {String(timeLeft.hours).padStart(2, '0')}:
                {String(timeLeft.minutes).padStart(2, '0')}:
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
            </span>
          </div>

          {/* Trending */}
        </div>
      </div>
    </section>
  );
};

export default UrgencyIndicator;

