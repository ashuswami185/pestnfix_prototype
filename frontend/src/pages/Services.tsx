import { useEffect, useState } from "react";
import { Bug, Droplets, Sparkles, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { ServicesApi, type Service } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

const categoryIcons: Record<string, any> = {
  'pest-control': Bug,
  'waterproofing': Droplets,
  'cleaning': Sparkles,
  'maintenance': Shield,
};

const Services = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await ServicesApi.getAll();
        setServices(response.services);
      } catch (error: any) {
        toast({
          title: "Error",
          description: "Failed to load services. Please try again.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, [toast]);

  return (
    <div className="min-h-screen py-12">
      {/* Header */}
      <section className="gradient-hero py-16 mb-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in">Our Services</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto animate-fade-in">
            Comprehensive pest control, waterproofing, and maintenance solutions tailored to your needs. 
            All services backed by our satisfaction guarantee.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="container mx-auto px-4 mb-16">
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-secondary" />
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const IconComponent = categoryIcons[service.category] || Bug;
              return (
                <Link to={`/service/${service.slug}`} key={service._id}>
                  <Card className="p-6 hover:shadow-hover transition-all duration-300 h-full animate-fade-in" style={{ animationDelay: `${index * 50}ms` }}>
                    <div className="w-14 h-14 rounded-full bg-accent/30 flex items-center justify-center mb-4">
                      <IconComponent className="h-7 w-7 text-secondary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{service.name}</h3>
                    <p className="text-muted-foreground mb-4">{service.shortDescription}</p>
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
                      <span className="text-2xl font-bold text-secondary">₹{service.price.toLocaleString()}</span>
                      <Button variant="secondary" size="sm">View Details</Button>
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* Process Section */}
      <section className="bg-muted/30 py-16 mb-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Process</h2>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-center gap-8">
            {[
              { step: "01", title: "Consultation", description: "Schedule a free consultation to discuss your needs" },
              { step: "02", title: "Inspection", description: "Our experts conduct a thorough inspection of your property" },
              { step: "03", title: "Treatment", description: "We implement the most effective solution for your situation" },
              { step: "04", title: "Follow-up", description: "Regular follow-ups to ensure lasting results" },
            ].map((item, index) => (
              <div key={index} className="flex flex-col md:flex-row items-center">
                <div className="text-center animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="w-16 h-16 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground max-w-[200px]">{item.description}</p>
                </div>
                {index < 3 && (
                  <div className="hidden md:block w-16 h-1 bg-secondary mx-4 flex-shrink-0" />
                )}
                {index < 3 && (
                  <div className="md:hidden w-1 h-8 bg-secondary my-4" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4">
        <div className="gradient-card rounded-2xl p-12 text-center shadow-hover">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Need a Custom Solution?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Every property is unique. Contact us for a customized service plan that fits your specific requirements.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/services">
              <Button variant="secondary" size="lg">View All Services</Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg">Get a Quote</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
