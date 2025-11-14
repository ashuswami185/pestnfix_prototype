import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { ServicesApi, OrdersApi, PromoApi, type Service } from "@/lib/api";
import { CheckCircle2, Loader2, CreditCard, Banknote, ArrowLeft, Tag, Calendar } from "lucide-react";

declare global {
  interface Window {
    Razorpay: any;
  }
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  handler: (response: any) => void;
  prefill: {
    name: string;
    email: string;
    contact: string;
  };
  theme: {
    color: string;
  };
}

const ServiceBooking = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  
  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");
  const [promoValidating, setPromoValidating] = useState(false);
  const [promoApplied, setPromoApplied] = useState(false);
  const [discount, setDiscount] = useState(0);
  const [finalAmount, setFinalAmount] = useState(0);

  const timeSlots = [
    "9:00 AM - 11:00 AM",
    "11:00 AM - 1:00 PM",
    "1:00 PM - 3:00 PM",
    "3:00 PM - 5:00 PM",
    "5:00 PM - 7:00 PM",
  ];

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    bookingDate: "",
    bookingTimeSlot: "",
    promoCode: "",
    message: "",
    paymentMethod: "online" as "online" | "cod",
  });

  useEffect(() => {
    if (!slug) return;

    const fetchService = async () => {
      try {
        setLoading(true);
        const response = await ServicesApi.getBySlug(slug);
        setService(response.service);
        setFinalAmount(response.service.price);

        // Pre-fill user data if logged in
        if (user) {
          setFormData(prev => ({
            ...prev,
            name: user.name || "",
            email: user.email || "",
          }));
        }
      } catch (error: any) {
        toast({
          title: "Service Not Found",
          description: error?.message || "The requested service could not be found.",
          variant: "destructive",
        });
        navigate("/services");
      } finally {
        setLoading(false);
      }
    };

    fetchService();
  }, [slug, navigate, toast, user]);

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleApplyPromo = async () => {
    if (!service || !formData.promoCode) return;

    setPromoValidating(true);
    try {
      const response = await PromoApi.validate({
        code: formData.promoCode,
        serviceId: service._id,
        amount: service.price,
        userEmail: formData.email,
      });

      setDiscount(response.discountAmount);
      setFinalAmount(response.finalAmount);
      setPromoApplied(true);

      toast({
        title: "Promo Code Applied!",
        description: `You saved ₹${response.discountAmount}`,
      });
    } catch (error: any) {
      toast({
        title: "Invalid Promo Code",
        description: error?.message || "Please check and try again",
        variant: "destructive",
      });
    } finally {
      setPromoValidating(false);
    }
  };

  const handleRemovePromo = () => {
    if (!service) return;
    setPromoApplied(false);
    setDiscount(0);
    setFinalAmount(service.price);
    setFormData({ ...formData, promoCode: "" });
  };

  const handleNext = () => {
    if (step === 1) {
      if (!formData.name || !formData.email || !formData.phone || !formData.address) {
        toast({
          title: "Required Fields",
          description: "Please fill in all required fields",
          variant: "destructive",
        });
        return;
      }
    }
    if (step === 2) {
      if (!formData.bookingDate || !formData.bookingTimeSlot) {
        toast({
          title: "Required Fields",
          description: "Please select booking date and time slot",
          variant: "destructive",
        });
        return;
      }
    }
    setStep(step + 1);
  };

  const handlePayment = async () => {
    if (!service) return;

    setIsSubmitting(true);
    try {
      const orderResponse = await OrdersApi.create({
        serviceId: service._id,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        bookingDate: formData.bookingDate,
        bookingTimeSlot: formData.bookingTimeSlot,
        promoCode: promoApplied ? formData.promoCode : undefined,
        message: formData.message,
        paymentMethod: formData.paymentMethod,
        userId: user?.id,
      });

      if (formData.paymentMethod === "cod") {
        // COD - Show confirmation
        setOrderNumber(orderResponse.order.orderNumber);
        setShowConfirmation(true);
        toast({
          title: "Booking Confirmed!",
          description: "Your service has been booked successfully.",
        });
      } else {
        // Online payment - Open Razorpay
        const options: RazorpayOptions = {
          key: import.meta.env.VITE_RAZORPAY_KEY_ID as string,
          amount: orderResponse.order.amount * 100,
          currency: "INR",
          name: "PestnFix",
          description: service.name,
          order_id: orderResponse.order.razorpayOrderId || "",
          handler: async function (response: any) {
            try {
              await OrdersApi.verifyPayment({
                orderId: orderResponse.order.id,
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature,
              });
              
              setOrderNumber(orderResponse.order.orderNumber);
              setShowConfirmation(true);
              toast({
                title: "Payment Successful!",
                description: "Your booking has been confirmed.",
              });
            } catch (error: any) {
              toast({
                title: "Payment Verification Failed",
                description: error?.message || "Please contact support.",
                variant: "destructive",
              });
            }
          },
          prefill: {
            name: formData.name,
            email: formData.email,
            contact: formData.phone,
          },
          theme: {
            color: "#1a4d4d",
          },
        };

        if (!window.Razorpay) {
          toast({
            title: "Payment Error",
            description: "Razorpay not loaded. Please refresh the page.",
            variant: "destructive",
          });
          return;
        }

        const razorpayInstance = new window.Razorpay(options);
        razorpayInstance.on("payment.failed", function (response: any) {
          toast({
            title: "Payment Failed",
            description: response.error.description || "Please try again.",
            variant: "destructive",
          });
        });
        razorpayInstance.open();
      }
    } catch (error: any) {
      toast({
        title: "Booking Failed",
        description: error?.message || "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-secondary" />
      </div>
    );
  }

  if (!service) {
    return null;
  }

  if (showConfirmation) {
    return (
      <div className="min-h-screen flex items-center justify-center py-12 px-4">
        <div className="max-w-md w-full text-center animate-fade-in">
          <Card className="p-8 shadow-hover">
            <div className="w-20 h-20 rounded-full bg-accent/30 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="h-12 w-12 text-secondary" />
            </div>
            <h2 className="text-3xl font-bold mb-4">Booking Confirmed!</h2>
            <p className="text-muted-foreground mb-6">
              Thank you for choosing PestnFix. We've received your booking and will contact you within 24 hours.
            </p>
            <div className="bg-muted/50 rounded-lg p-4 mb-6 text-left">
              <p className="text-sm mb-2"><strong>Order Number:</strong> {orderNumber}</p>
              <p className="text-sm mb-2"><strong>Service:</strong> {service.name}</p>
              <p className="text-sm mb-2"><strong>Name:</strong> {formData.name}</p>
              <p className="text-sm mb-2"><strong>Email:</strong> {formData.email}</p>
              <p className="text-sm"><strong>Phone:</strong> {formData.phone}</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => navigate("/my-bookings")} className="flex-1">
                View My Bookings
              </Button>
              <Button variant="secondary" onClick={() => navigate("/services")} className="flex-1">
                Book Another
              </Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        <Link to={`/service/${service.slug}`} className="inline-flex items-center text-secondary hover:underline mb-8">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Service Details
        </Link>

        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold mb-4">Book: {service.name}</h1>
          <p className="text-muted-foreground">Complete the form below to schedule your service</p>
        </div>

        <Card className="p-8 shadow-card">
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

          {/* Step 1: Details */}
          {step === 1 && (
            <div className="space-y-4 animate-fade-in">
              <h2 className="text-2xl font-semibold mb-4">Your Details</h2>
              <div>
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="address">Service Address *</Label>
                <Textarea
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                  rows={3}
                />
              </div>
              <Button onClick={handleNext} variant="secondary" className="w-full">
                Next Step
              </Button>
            </div>
          )}

          {/* Step 2: Date & Time */}
          {step === 2 && (
            <div className="space-y-4 animate-fade-in">
              <h2 className="text-2xl font-semibold mb-4">Select Date & Time</h2>
              <div>
                <Label htmlFor="bookingDate">Preferred Date *</Label>
                <Input
                  id="bookingDate"
                  type="date"
                  value={formData.bookingDate}
                  onChange={(e) => handleInputChange("bookingDate", e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Select your preferred service date
                </p>
              </div>
              <div>
                <Label htmlFor="bookingTimeSlot">Preferred Time Slot *</Label>
                <Select 
                  value={formData.bookingTimeSlot} 
                  onValueChange={(value) => handleInputChange("bookingTimeSlot", value)}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Choose a time slot" />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map((slot) => (
                      <SelectItem key={slot} value={slot}>
                        {slot}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground mt-1">
                  Our team will confirm the exact timing
                </p>
              </div>
              <div>
                <Label htmlFor="message">Additional Message (Optional)</Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => handleInputChange("message", e.target.value)}
                  rows={3}
                  placeholder="Any specific requirements or instructions..."
                />
              </div>
              <div className="flex gap-4">
                <Button onClick={() => setStep(1)} variant="outline" className="w-full">
                  Back
                </Button>
                <Button onClick={handleNext} variant="secondary" className="w-full">
                  Next Step
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Payment & Promo */}
          {step === 3 && (
            <div className="space-y-4 animate-fade-in">
              <h2 className="text-2xl font-semibold mb-4">Payment & Confirmation</h2>

              {/* Promo Code Input */}
              <div className="space-y-2">
                <Label htmlFor="promoCode">Promo Code (Optional)</Label>
                <div className="flex gap-2">
                  <Input
                    id="promoCode"
                    value={formData.promoCode}
                    onChange={(e) => handleInputChange("promoCode", e.target.value)}
                    placeholder="Enter promo code"
                    disabled={promoApplied}
                  />
                  {promoApplied ? (
                    <Button type="button" variant="outline" onClick={handleRemovePromo}>
                      Remove
                    </Button>
                  ) : (
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={handleApplyPromo}
                      disabled={promoValidating || !formData.promoCode}
                    >
                      {promoValidating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Tag className="h-4 w-4" />}
                      {promoValidating ? "Applying..." : "Apply"}
                    </Button>
                  )}
                </div>
                {promoApplied && (
                  <p className="text-sm text-green-600 flex items-center">
                    <CheckCircle2 className="h-4 w-4 mr-1" /> Promo code applied! You saved ₹{discount.toLocaleString()}
                  </p>
                )}
              </div>

              {/* Payment Method Selection */}
              <div className="space-y-3">
                <h3 className="font-semibold text-lg">Choose Payment Method</h3>
                <div
                  onClick={() => handleInputChange("paymentMethod", "online")}
                  className={`flex items-start space-x-3 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    formData.paymentMethod === "online"
                      ? "border-secondary bg-secondary/10"
                      : "border-border hover:bg-accent/50"
                  }`}
                >
                  <div className="flex items-center pt-1">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      formData.paymentMethod === "online"
                        ? "border-secondary"
                        : "border-muted-foreground"
                    }`}>
                      {formData.paymentMethod === "online" && (
                        <div className="w-3 h-3 rounded-full bg-secondary"></div>
                      )}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <CreditCard className="h-5 w-5 mr-2 text-secondary" />
                      <span className="font-semibold">Pay Online</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Secure payment via Razorpay. Pay with cards, UPI, or net banking.
                    </p>
                  </div>
                </div>

                <div
                  onClick={() => handleInputChange("paymentMethod", "cod")}
                  className={`flex items-start space-x-3 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    formData.paymentMethod === "cod" 
                      ? "border-secondary bg-secondary/10" 
                      : "border-border hover:bg-accent/50"
                  }`}
                >
                  <div className="flex items-center pt-1">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      formData.paymentMethod === "cod" 
                        ? "border-secondary" 
                        : "border-muted-foreground"
                    }`}>
                      {formData.paymentMethod === "cod" && (
                        <div className="w-3 h-3 rounded-full bg-secondary"></div>
                      )}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <Banknote className="h-5 w-5 mr-2 text-secondary" />
                      <span className="font-semibold">Cash on Delivery</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Pay after service completion. Cash or UPI accepted.
                    </p>
                  </div>
                </div>
              </div>

              {/* Booking Summary */}
              <div className="bg-muted/50 rounded-lg p-4">
                <h3 className="font-semibold mb-2">Order Summary</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Service:</span>
                    <span className="font-medium">{service.name}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Date:</span>
                    <span className="font-medium">
                      {formData.bookingDate ? new Date(formData.bookingDate).toLocaleDateString('en-IN', { 
                        day: 'numeric', 
                        month: 'long', 
                        year: 'numeric' 
                      }) : 'Not selected'}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Time Slot:</span>
                    <span className="font-medium">{formData.bookingTimeSlot || 'Not selected'}</span>
                  </div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Service Price:</span>
                    <span>₹{service.price.toLocaleString()}</span>
                  </div>
                  {promoApplied && discount > 0 && (
                    <div className="flex justify-between text-sm text-green-600 mb-1">
                      <span>Discount:</span>
                      <span>- ₹{discount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-lg font-bold mt-2 border-t border-border pt-2">
                    <span>Total Amount:</span>
                    <span>₹{finalAmount.toLocaleString()}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    Payment Method: <span className="capitalize">{formData.paymentMethod === "online" ? "Online" : "Cash on Delivery"}</span>
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Button type="button" onClick={() => setStep(2)} variant="outline" className="w-full">
                  Back
                </Button>
                <Button type="button" onClick={handlePayment} variant="secondary" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <span className="inline-flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" /> Processing...</span>
                  ) : (
                    formData.paymentMethod === "online" ? "Proceed to Payment" : "Confirm Booking"
                  )}
                </Button>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default ServiceBooking;

