import { useState, useEffect } from "react";
import { CheckCircle2, X } from "lucide-react";

interface Notification {
  id: number;
  name: string;
  location: string;
  service: string;
  action: string;
  timeAgo: string;
}

const mockNotifications: Notification[] = [
  { id: 1, name: "Raj S.", location: "Mumbai", service: "Pest Control", action: "just booked", timeAgo: "2 minutes ago" },
  { id: 2, name: "Priya M.", location: "Hyderabad", service: "Waterproofing", action: "completed service", timeAgo: "5 minutes ago" },
  { id: 3, name: "Amit K.", location: "Pune", service: "Sanitization", action: "just booked", timeAgo: "8 minutes ago" },
  { id: 4, name: "Sneha R.", location: "Bangalore", service: "Deep Cleaning", action: "just booked", timeAgo: "12 minutes ago" },
  { id: 5, name: "Vikram P.", location: "Delhi", service: "Termite Control", action: "completed service", timeAgo: "15 minutes ago" },
  { id: 6, name: "Ananya D.", location: "Chennai", service: "Cockroach Control", action: "just booked", timeAgo: "18 minutes ago" },
  { id: 7, name: "Karthik N.", location: "Hyderabad", service: "Commercial Cleaning", action: "just booked", timeAgo: "22 minutes ago" },
  { id: 8, name: "Divya S.", location: "Kolkata", service: "Waterproofing", action: "completed service", timeAgo: "25 minutes ago" },
];

const SocialProofNotification = () => {
  const [currentNotification, setCurrentNotification] = useState<Notification | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [notificationIndex, setNotificationIndex] = useState(0);

  useEffect(() => {
    // Show first notification after 5 seconds
    const initialDelay = setTimeout(() => {
      showNotification();
    }, 5000);

    return () => clearTimeout(initialDelay);
  }, []);

  const showNotification = () => {
    const notification = mockNotifications[notificationIndex];
    setCurrentNotification(notification);
    setIsVisible(true);

    // Auto-hide after 5 seconds
    setTimeout(() => {
      setIsVisible(false);
    }, 5000);

    // Show next notification after 20 seconds
    setTimeout(() => {
      setNotificationIndex((prev) => (prev + 1) % mockNotifications.length);
      showNotification();
    }, 20000);
  };

  const handleClose = () => {
    setIsVisible(false);
  };

  if (!isVisible || !currentNotification) return null;

  return (
    <div className="fixed bottom-20 md:bottom-4 left-4 z-40 max-w-sm animate-fade-in">
      <div className="bg-white rounded-lg shadow-2xl border border-secondary/20 p-4 flex items-start gap-3">
        <div className="flex-shrink-0 mt-1">
          <CheckCircle2 className="h-6 w-6 text-green-500" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-gray-900">
            <span className="text-secondary">{currentNotification.name}</span> from {currentNotification.location}
          </p>
          <p className="text-sm text-gray-600 mt-0.5">
            {currentNotification.action} <span className="font-medium">{currentNotification.service}</span>
          </p>
          <p className="text-xs text-gray-400 mt-1">{currentNotification.timeAgo}</p>
        </div>
        <button
          onClick={handleClose}
          className="flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="Close notification"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default SocialProofNotification;

