import { Bug, Droplets, Sparkles, Building2, Shield, Zap } from "lucide-react";
import ServiceCard from "@/components/ServiceCard";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Services = () => {
  const services = [
    {
      icon: Bug,
      title: "Residential Pest Control",
      description: "Protect your home from termites, rodents, cockroaches, and other common household pests with our safe and effective treatments.",
    },
    {
      icon: Building2,
      title: "Commercial Pest Control",
      description: "Keep your business pest-free with our specialized commercial solutions for offices, restaurants, warehouses, and retail spaces.",
    },
    {
      icon: Droplets,
      title: "Waterproofing Services",
      description: "Comprehensive waterproofing solutions including terrace, basement, bathroom, and exterior wall waterproofing to prevent water damage.",
    },
    {
      icon: Sparkles,
      title: "Deep Cleaning & Sanitization",
      description: "Professional deep cleaning and sanitization services using hospital-grade disinfectants for homes and commercial properties.",
    },
    {
      icon: Shield,
      title: "Preventive Maintenance",
      description: "Regular inspection and maintenance programs to prevent pest infestations and water damage before they become major problems.",
    },
    {
      icon: Zap,
      title: "Emergency Services",
      description: "24/7 emergency response for urgent pest control or waterproofing issues. We're here when you need us most.",
    },
  ];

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
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 50}ms` }}>
              <ServiceCard {...service} />
            </div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-muted/30 py-16 mb-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Process</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Consultation", description: "Schedule a free consultation to discuss your needs" },
              { step: "02", title: "Inspection", description: "Our experts conduct a thorough inspection of your property" },
              { step: "03", title: "Treatment", description: "We implement the most effective solution for your situation" },
              { step: "04", title: "Follow-up", description: "Regular follow-ups to ensure lasting results" },
            ].map((item, index) => (
              <div key={index} className="text-center animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="w-16 h-16 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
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
            <Link to="/booking">
              <Button variant="secondary" size="lg">Book a Service</Button>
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
