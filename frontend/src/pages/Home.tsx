import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Bug, Droplets, Sparkles, Building2, Leaf, Award, Users, Clock } from "lucide-react";
import ServiceCard from "@/components/ServiceCard";
import FeatureCard from "@/components/FeatureCard";
import heroImage from "@/assets/hero-image.jpg";

const Home = () => {
  const services = [
    {
      icon: Bug,
      title: "Pest Control",
      description: "Comprehensive pest elimination for a safe, pest-free environment using eco-friendly methods.",
    },
    {
      icon: Droplets,
      title: "Waterproofing",
      description: "Advanced waterproofing solutions to protect your property from water damage and leaks.",
    },
    {
      icon: Sparkles,
      title: "Sanitization",
      description: "Professional sanitization services ensuring hygiene and safety for your spaces.",
    },
    {
      icon: Building2,
      title: "Commercial Cleaning",
      description: "Specialized cleaning services for offices, banks, apartments, and commercial buildings.",
    },
  ];

  const features = [
    {
      icon: Leaf,
      title: "Eco-Friendly Chemicals",
      description: "We use environmentally safe products that are tough on pests but gentle on the planet.",
    },
    {
      icon: Award,
      title: "Certified Experts",
      description: "Our team consists of trained and certified professionals with years of experience.",
    },
    {
      icon: Clock,
      title: "Fast & Reliable Service",
      description: "Quick response times and efficient service delivery to minimize your downtime.",
    },
    {
      icon: Users,
      title: "Affordable Plans",
      description: "Competitive pricing with flexible payment options to suit every budget.",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Homeowner",
      content: "PestnFix completely transformed our home! Their pest control service was thorough and professional. Highly recommended!",
    },
    {
      name: "Michael Chen",
      role: "Office Manager",
      content: "We've been using PestnFix for our office building for over a year. Their commercial cleaning service is exceptional.",
    },
    {
      name: "Emily Rodriguez",
      role: "Property Manager",
      content: "The waterproofing work they did on our apartment complex was outstanding. No more leaks!",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative gradient-hero py-20 md:py-32 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Your Trusted Partner in{" "}
                <span className="text-secondary">Pest Control</span> &{" "}
                <span className="text-secondary">Waterproofing</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Professional pest control, waterproofing, and maintenance services for homes and commercial spaces. 
                Eco-friendly, certified, and reliable.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/booking">
                  <Button variant="secondary" size="lg" className="shadow-card">
                    Book a Service
                  </Button>
                </Link>
                <Link to="/services">
                  <Button variant="outline" size="lg">
                    View Services
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative animate-float">
              <img 
                src={heroImage} 
                alt="Professional pest control service in action" 
                className="rounded-2xl shadow-hover w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive solutions to keep your spaces clean, safe, and protected
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <ServiceCard {...service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose PestnFix?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're committed to delivering excellence in every service we provide
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <FeatureCard {...feature} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Clients Say</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Don't just take our word for it - hear from our satisfied customers
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className="gradient-card p-6 rounded-xl shadow-card animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <p className="text-muted-foreground mb-4 italic">"{testimonial.content}"</p>
                <div className="border-t border-border pt-4">
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="gradient-card rounded-2xl p-12 text-center shadow-hover animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Book a service today and experience the PestnFix difference. Our team is ready to help you.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/booking">
                <Button variant="secondary" size="lg">Book Now</Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" size="lg">Contact Us</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
