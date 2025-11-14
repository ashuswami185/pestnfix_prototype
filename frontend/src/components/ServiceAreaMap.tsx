import { useState } from "react";
import { MapPin, CheckCircle2, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

const ServiceAreaMap = () => {
  const [pincode, setPincode] = useState("");
  const [isServiceable, setIsServiceable] = useState<boolean | null>(null);

  const areas = [
    "Hyderabad", "Secunderabad", "Kukatpally", "Madhapur", "Gachibowli",
    "Hitech City", "Jubilee Hills", "Banjara Hills", "Begumpet", "Somajiguda",
    "Ameerpet", "SR Nagar", "Miyapur", "Kondapur", "Manikonda",
    "Financial District", "Uppal", "LB Nagar", "Dilsukhnagar", "Mehdipatnam"
  ];

  const handleCheckPincode = () => {
    // Mock validation - in real app, check against API
    const validPincodes = ["500001", "500002", "500003", "500004", "500081", "500032"];
    const isValid = validPincodes.includes(pincode) || pincode.startsWith("500");
    setIsServiceable(isValid);
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">We Serve Your Area!</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional services available across Hyderabad and surrounding areas
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Pincode Checker */}
          <Card className="p-6 mb-8 shadow-hover">
            <h3 className="text-xl font-semibold mb-4 text-center">Check Service Availability</h3>
            <div className="flex gap-2 max-w-md mx-auto">
              <Input
                type="text"
                placeholder="Enter your pincode (e.g., 500001)"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                maxLength={6}
                className="flex-1"
              />
              <Button onClick={handleCheckPincode} variant="secondary">
                <Search className="h-5 w-5 md:mr-2" />
                <span className="hidden md:inline">Check</span>
              </Button>
            </div>

            {isServiceable !== null && (
              <div className={`mt-4 p-4 rounded-lg text-center ${
                isServiceable ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"
              }`}>
                {isServiceable ? (
                  <>
                    <CheckCircle2 className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <p className="font-semibold text-green-900">Great news! We serve your area 🎉</p>
                    <p className="text-sm text-green-700 mt-1">Book now to get service within 24-48 hours</p>
                  </>
                ) : (
                  <>
                    <MapPin className="h-8 w-8 text-red-600 mx-auto mb-2" />
                    <p className="font-semibold text-red-900">Service not available in this area yet</p>
                    <p className="text-sm text-red-700 mt-1">We're expanding soon! Leave your details to get notified</p>
                  </>
                )}
              </div>
            )}
          </Card>

          {/* Service Areas Grid */}
          <div className="text-center mb-4">
            <h3 className="text-2xl font-bold">Our Service Locations</h3>
            <p className="text-muted-foreground">We're proud to serve these areas in Hyderabad</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {areas.map((area, index) => (
              <div
                key={area}
                className="flex items-center gap-2 p-3 bg-secondary/5 rounded-lg hover:bg-secondary/10 transition-colors animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <MapPin className="h-4 w-4 text-secondary flex-shrink-0" />
                <span className="text-sm font-medium">{area}</span>
              </div>
            ))}
          </div>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Don't see your area? <a href="/contact" className="text-secondary font-semibold hover:underline">Contact us</a> - we're expanding rapidly!
          </p>
        </div>
      </div>
    </section>
  );
};

export default ServiceAreaMap;

