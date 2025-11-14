import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { OrdersApi, type Order } from "@/lib/api";
import { Package, Clock, CheckCircle2, XCircle, Loader2, Calendar, MapPin, CreditCard, Star } from "lucide-react";

const MyBookings = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [bookings, setBookings] = useState<Order[]>([]);

  useEffect(() => {
    if (!user) {
      toast({
        title: "Login Required",
        description: "Please login to view your bookings",
        variant: "destructive",
      });
      navigate("/login");
      return;
    }

    const fetchBookings = async () => {
      try {
        const response = await OrdersApi.getByUserEmail(user.email);
        setBookings(response.orders);
      } catch (error: any) {
        toast({
          title: "Error",
          description: error?.message || "Failed to load your bookings",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [user, navigate, toast]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-yellow-500";
      case "confirmed": return "bg-blue-500";
      case "in-progress": return "bg-purple-500";
      case "completed": return "bg-green-500";
      case "cancelled": return "bg-red-500";
      default: return "bg-gray-500";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending": return <Clock className="h-4 w-4" />;
      case "confirmed": return <CheckCircle2 className="h-4 w-4" />;
      case "in-progress": return <Loader2 className="h-4 w-4 animate-spin" />;
      case "completed": return <CheckCircle2 className="h-4 w-4" />;
      case "cancelled": return <XCircle className="h-4 w-4" />;
      default: return <Package className="h-4 w-4" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-secondary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold mb-2">My Bookings</h1>
          <p className="text-muted-foreground">Track and manage your service bookings</p>
        </div>

        {bookings.length === 0 ? (
          <Card className="p-12 text-center animate-fade-in">
            <Package className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h2 className="text-2xl font-semibold mb-2">No Bookings Yet</h2>
            <p className="text-muted-foreground mb-6">
              You haven't booked any services yet. Browse our services to get started!
            </p>
            <Button variant="secondary" onClick={() => navigate("/services")}>
              Browse Services
            </Button>
          </Card>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking, index) => (
              <Card key={booking._id} className="p-6 hover:shadow-hover transition-all animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-semibold">{booking.serviceName}</h3>
                      <Badge className={`${getStatusColor(booking.orderStatus)} text-white flex items-center gap-1`}>
                        {getStatusIcon(booking.orderStatus)}
                        <span className="capitalize">{booking.orderStatus.replace('-', ' ')}</span>
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">
                      Order #{booking.orderNumber}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-secondary">
                      ₹{booking.amount.toLocaleString()}
                    </div>
                    {booking.discountAmount && booking.discountAmount > 0 && (
                      <p className="text-xs text-green-600 mb-1">
                        Saved ₹{booking.discountAmount}
                      </p>
                    )}
                    <Badge variant={booking.paymentStatus === "paid" ? "default" : "outline"} className="mt-1">
                      {booking.paymentMethod === "online" ? "Paid Online" : "Cash on Delivery"}
                    </Badge>
                  </div>
                </div>

                <Separator className="my-4" />

                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-start">
                    <Calendar className="h-4 w-4 mr-2 text-secondary mt-0.5" />
                    <div>
                      <p className="font-medium">Booking Date</p>
                      <p className="text-muted-foreground">
                        {booking.bookingDate 
                          ? new Date(booking.bookingDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
                          : new Date(booking.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
                        }
                      </p>
                      {booking.bookingTimeSlot && (
                        <p className="text-muted-foreground text-xs">Time: {booking.bookingTimeSlot}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-start">
                    <MapPin className="h-4 w-4 mr-2 text-secondary mt-0.5" />
                    <div>
                      <p className="font-medium">Service Address</p>
                      <p className="text-muted-foreground">{booking.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CreditCard className="h-4 w-4 mr-2 text-secondary mt-0.5" />
                    <div>
                      <p className="font-medium">Payment Method</p>
                      <p className="text-muted-foreground capitalize">{booking.paymentMethod === "online" ? "Online Payment" : "Cash on Delivery"}</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Package className="h-4 w-4 mr-2 text-secondary mt-0.5" />
                    <div>
                      <p className="font-medium">Order Status</p>
                      <p className="text-muted-foreground capitalize">{booking.orderStatus.replace('-', ' ')}</p>
                    </div>
                  </div>
                </div>

                {booking.promoCode && (
                  <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg text-sm">
                    <p className="text-green-800">
                      <strong>Promo Code Applied:</strong> {booking.promoCode} (₹{booking.discountAmount} discount)
                    </p>
                  </div>
                )}

                <div className="mt-4 pt-4 border-t border-border flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => navigate("/contact")}>
                    Contact Support
                  </Button>
                  {booking.orderStatus === "completed" && (
                    <>
                      <Link to={`/review/${booking._id}`}>
                        <Button variant="secondary" size="sm">
                          <Star className="h-4 w-4 mr-1" />
                          Write Review
                        </Button>
                      </Link>
                      <Button variant="outline" size="sm" onClick={() => navigate("/services")}>
                        Book Again
                      </Button>
                    </>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}

        <Card className="p-6 mt-8 bg-muted/50 animate-fade-in">
          <h3 className="font-semibold mb-3">Need Help?</h3>
          <p className="text-sm text-muted-foreground mb-4">
            If you have any questions about your bookings, feel free to contact our support team.
          </p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => navigate("/contact")}>
              Contact Us
            </Button>
            <Button variant="outline" size="sm" asChild>
              <a href="https://wa.me/918003032800" target="_blank" rel="noopener noreferrer">
                WhatsApp Support
              </a>
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default MyBookings;


