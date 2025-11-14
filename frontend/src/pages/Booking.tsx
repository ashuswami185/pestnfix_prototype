import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { BookingApi } from "@/lib/api";
import { CheckCircle2, Loader2 } from "lucide-react";

const Booking = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    service: "",
    name: "",
    email: "",
    phone: "",
    address: "",
    message: "",
  });
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const services = [
    "Pest Control - Residential",
    "Pest Control - Commercial",
    "Waterproofing",
    "Deep Cleaning & Sanitization",
    "Preventive Maintenance",
    "Emergency Service",
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleNext = () => {
    if (step === 1 && !formData.service) {
      toast({
        title: "Service Required",
        description: "Please select a service to continue",
        variant: "destructive",
      });
      return;
    }
    if (step === 2) {
      if (!formData.name || !formData.email || !formData.phone || !formData.address) {
        toast({
          title: "Required Fields",
          description: "Please fill in all required fields",
          variant: "destructive",
        });
        return;
      }
    }
    setStep(step + 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await BookingApi.create(formData);
      setShowConfirmation(true);
      toast({
        title: "Booking Confirmed!",
        description: "We'll contact you shortly to confirm your appointment.",
      });
    } catch (err: any) {
      toast({
        title: "Booking Failed",
        description: err?.message || "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (showConfirmation) {
    return (
      <div className="min-h-screen flex items-center justify-center py-12 px-4">
        <div className="max-w-md w-full text-center animate-fade-in">
          <div className="gradient-card rounded-2xl p-8 shadow-hover">
            <div className="w-20 h-20 rounded-full bg-accent/30 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="h-12 w-12 text-secondary" />
            </div>
            <h2 className="text-3xl font-bold mb-4">Booking Confirmed!</h2>
            <p className="text-muted-foreground mb-6">
              Thank you for choosing PestnFix. We've received your booking request and will contact you within 24 hours to confirm your appointment.
            </p>
            <div className="bg-muted/50 rounded-lg p-4 mb-6 text-left">
              <p className="text-sm mb-2"><strong>Service:</strong> {formData.service}</p>
              <p className="text-sm mb-2"><strong>Name:</strong> {formData.name}</p>
              <p className="text-sm mb-2"><strong>Email:</strong> {formData.email}</p>
              <p className="text-sm"><strong>Phone:</strong> {formData.phone}</p>
            </div>
            <Button 
              variant="secondary" 
              onClick={() => {
                setShowConfirmation(false);
                setStep(1);
                setFormData({ service: "", name: "", email: "", phone: "", address: "", message: "" });
              }}
            >
              Book Another Service
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold mb-4">Book a Service</h1>
          <p className="text-muted-foreground">Complete the form below to schedule your service</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="gradient-card rounded-2xl p-8 shadow-card">
          {/* Progress Steps */}
          <div className="flex items-center gap-2 mb-8 animate-fade-in">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold flex-shrink-0 transition-colors ${
              step >= 1 ? "bg-secondary text-secondary-foreground" : "bg-muted text-muted-foreground"
            }`}>
              1
            </div>
            <div className={`flex-1 h-1 transition-colors ${step > 1 ? "bg-secondary" : "bg-muted"}`} />
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold flex-shrink-0 transition-colors ${
              step >= 2 ? "bg-secondary text-secondary-foreground" : "bg-muted text-muted-foreground"
            }`}>
              2
            </div>
            <div className={`flex-1 h-1 transition-colors ${step > 2 ? "bg-secondary" : "bg-muted"}`} />
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold flex-shrink-0 transition-colors ${
              step >= 3 ? "bg-secondary text-secondary-foreground" : "bg-muted text-muted-foreground"
            }`}>
              3
            </div>
          </div>
          {/* Step 1: Choose Service */}
          {step === 1 && (
            <div className="space-y-4 animate-fade-in">
              <h2 className="text-2xl font-semibold mb-4">Step 1: Choose Your Service</h2>
              <div>
                <Label htmlFor="service">Select Service *</Label>
                <Select value={formData.service} onValueChange={(value) => handleInputChange("service", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a service" />
                  </SelectTrigger>
                  <SelectContent>
                    {services.map((service) => (
                      <SelectItem key={service} value={service}>
                        {service}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button type="button" onClick={handleNext} variant="secondary" className="w-full">
                Next Step
              </Button>
            </div>
          )}

          {/* Step 2: Enter Details */}
          {step === 2 && (
            <div className="space-y-4 animate-fade-in">
              <h2 className="text-2xl font-semibold mb-4">Step 2: Your Details</h2>
              <div>
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  placeholder=""
                />
              </div>
              <div>
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  placeholder=""
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  placeholder=""
                />
              </div>
              <div>
                <Label htmlFor="address">Service Address *</Label>
                <Textarea
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                  placeholder="Enter your complete address"
                  rows={3}
                />
              </div>
              <div className="flex gap-4">
                <Button type="button" onClick={() => setStep(1)} variant="outline" className="w-full">
                  Back
                </Button>
                <Button type="button" onClick={handleNext} variant="secondary" className="w-full">
                  Next Step
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Confirm Booking */}
          {step === 3 && (
            <div className="space-y-4 animate-fade-in">
              <h2 className="text-2xl font-semibold mb-4">Step 3: Confirm Booking</h2>
              <div>
                <Label htmlFor="message">Additional Notes (Optional)</Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => handleInputChange("message", e.target.value)}
                  placeholder="Any special requirements or questions?"
                  rows={4}
                />
              </div>
              <div className="bg-muted/50 rounded-lg p-4">
                <h3 className="font-semibold mb-2">Booking Summary</h3>
                <p className="text-sm mb-1"><strong>Service:</strong> {formData.service}</p>
                <p className="text-sm mb-1"><strong>Name:</strong> {formData.name}</p>
                <p className="text-sm mb-1"><strong>Email:</strong> {formData.email}</p>
                <p className="text-sm mb-1"><strong>Phone:</strong> {formData.phone}</p>
                <p className="text-sm"><strong>Address:</strong> {formData.address}</p>
              </div>
              <div className="flex gap-4">
                <Button type="button" onClick={() => setStep(2)} variant="outline" className="w-full">
                  Back
                </Button>
                <Button type="submit" variant="secondary" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <span className="inline-flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" /> Processing...</span>
                  ) : (
                    "Confirm Booking"
                  )}
                </Button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Booking;
