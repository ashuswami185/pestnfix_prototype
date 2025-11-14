import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ServicesApi, type Service } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CheckCircle2, Clock, ArrowLeft, Loader2, Shield, Award, Users, Star, Phone, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;

    const fetchService = async () => {
      try {
        setLoading(true);
        const response = await ServicesApi.getBySlug(slug);
        setService(response.service);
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
  }, [slug, navigate, toast]);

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

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Back Button */}
        <Link to="/services" className="inline-flex items-center text-secondary hover:underline mb-8">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Services
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header with Badges */}
            <div className="animate-fade-in">
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="secondary" className="text-sm">
                  <Award className="h-3 w-3 mr-1" />
                  Certified Service
                </Badge>
                <Badge variant="outline" className="text-sm">
                  <Shield className="h-3 w-3 mr-1" />
                  Warranty Included
                </Badge>
                <Badge variant="outline" className="text-sm capitalize">
                  {service.category.replace('-', ' ')}
                </Badge>
              </div>
              <h1 className="text-4xl font-bold mb-4">{service.name}</h1>
              <p className="text-xl text-muted-foreground">{service.shortDescription}</p>
              
              {/* Quick Stats */}
              <div className="flex flex-wrap gap-6 mt-6 text-sm">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-2 text-secondary" />
                  <span>Duration: <strong>{service.duration}</strong></span>
                </div>
                <div className="flex items-center">
                  <Star className="h-4 w-4 mr-2 text-yellow-500" />
                  <span><strong>4.8</strong> Rating (250+ reviews)</span>
                </div>
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-2 text-secondary" />
                  <span><strong>500+</strong> Customers Served</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <Card className="p-6 animate-fade-in">
              <h2 className="text-2xl font-semibold mb-4">About This Service</h2>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                {service.fullDescription}
              </p>
            </Card>

            {/* Features */}
            <Card className="p-6 animate-fade-in">
              <h2 className="text-2xl font-semibold mb-4">What's Included</h2>
              <ul className="grid md:grid-cols-2 gap-3">
                {service.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-secondary mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Why Choose This Service */}
            <Card className="p-6 animate-fade-in bg-gradient-to-br from-secondary/5 to-accent/5 border-secondary/20">
              <h2 className="text-2xl font-semibold mb-4">Why Choose This Service?</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <Shield className="h-5 w-5 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">100% Safe & Eco-Friendly</h3>
                    <p className="text-sm text-muted-foreground">Using certified chemicals that are safe for your family and pets</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <Award className="h-5 w-5 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Expert Technicians</h3>
                    <p className="text-sm text-muted-foreground">Certified professionals with years of experience</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="h-5 w-5 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Quality Guarantee</h3>
                    <p className="text-sm text-muted-foreground">Satisfaction guaranteed or we'll make it right</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="h-5 w-5 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Prompt Service</h3>
                    <p className="text-sm text-muted-foreground">On-time arrival and efficient completion</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Customer Testimonials */}
            <div className="animate-fade-in">
              <h2 className="text-2xl font-semibold mb-4">What Our Customers Say</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <Card className="p-4">
                  <div className="flex items-center mb-3">
                    <div className="flex text-yellow-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <span className="ml-2 text-sm text-muted-foreground">2 days ago</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    "Excellent service! The team was professional and thorough. Highly recommend!"
                  </p>
                  <p className="text-sm font-semibold">- Priya Sharma</p>
                </Card>
                <Card className="p-4">
                  <div className="flex items-center mb-3">
                    <div className="flex text-yellow-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <span className="ml-2 text-sm text-muted-foreground">1 week ago</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    "Great value for money. The results exceeded my expectations."
                  </p>
                  <p className="text-sm font-semibold">- Rajesh Kumar</p>
                </Card>
              </div>
            </div>
          </div>

          {/* Sidebar - Pricing Card */}
          <div className="lg:col-span-1 space-y-4">
            <Card className="p-6 sticky top-24 shadow-hover animate-fade-in">
              <div className="text-center mb-6">
                <p className="text-sm text-muted-foreground mb-2">Starting From</p>
                <div className="text-4xl font-bold text-secondary mb-2">
                  ₹{service.price.toLocaleString()}
                </div>
                <div className="flex items-center justify-center text-muted-foreground">
                  <Clock className="h-4 w-4 mr-2" />
                  <span>{service.duration}</span>
                </div>
              </div>

              <Button
                variant="secondary"
                size="lg"
                className="w-full mb-3"
                onClick={() => navigate(`/book/${service.slug}`)}
              >
                Book This Service
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="w-full mb-4"
                onClick={() => navigate('/contact')}
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                Get Free Quote
              </Button>

              <Separator className="my-4" />

              <div className="space-y-3">
                <h3 className="font-semibold text-sm">Service Details:</h3>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Category:</span>
                  <span className="font-medium capitalize">{service.category.replace('-', ' ')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Duration:</span>
                  <span className="font-medium">{service.duration}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Warranty:</span>
                  <span className="font-medium text-green-600">✓ Included</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Response:</span>
                  <span className="font-medium">Within 24hrs</span>
                </div>
              </div>

              <Separator className="my-4" />

              <div className="space-y-3">
                <h3 className="font-semibold text-sm flex items-center">
                  <Shield className="h-4 w-4 mr-2 text-secondary" />
                  Safe & Secure
                </h3>
                <div className="space-y-2 text-xs text-muted-foreground">
                  <div className="flex items-center">
                    <CheckCircle2 className="h-3 w-3 mr-2 text-green-600" />
                    <span>Verified professionals</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle2 className="h-3 w-3 mr-2 text-green-600" />
                    <span>Secure payment</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle2 className="h-3 w-3 mr-2 text-green-600" />
                    <span>Quality guaranteed</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-gradient-to-r from-secondary/10 to-accent/10 rounded-lg border border-secondary/20">
                <p className="text-xs text-center mb-2">
                  <strong>💳 Flexible Payment Options</strong>
                </p>
                <p className="text-xs text-muted-foreground text-center">
                  Pay online or choose Cash on Delivery at checkout
                </p>
              </div>
            </Card>

            {/* Contact Card */}
            <Card className="p-4 animate-fade-in">
              <h3 className="font-semibold mb-3 text-sm">Need Help?</h3>
              <div className="space-y-2">
                <a href="tel:+918003032800" className="flex items-center text-sm hover:text-secondary transition-colors">
                  <Phone className="h-4 w-4 mr-2 text-secondary" />
                  <span>+91 8003032800</span>
                </a>
                <a href="https://wa.me/918003032800" target="_blank" rel="noopener noreferrer" className="flex items-center text-sm hover:text-secondary transition-colors">
                  <MessageCircle className="h-4 w-4 mr-2 text-green-600" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;

