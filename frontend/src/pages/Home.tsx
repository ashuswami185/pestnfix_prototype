import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Bug, Droplets, Sparkles, Building2 } from "lucide-react";
import ServiceCard from "@/components/ServiceCard";
import SEO from "@/components/SEO";
import VideoTestimonials from "@/components/VideoTestimonials";
import BeforeAfterGallery from "@/components/BeforeAfterGallery";
import StickyContactBar from "@/components/StickyContactBar";
import SocialProofNotification from "@/components/SocialProofNotification";
import StatisticsSection from "@/components/StatisticsSection";
import InteractiveServiceSelector from "@/components/InteractiveServiceSelector";
import FAQSection from "@/components/FAQSection";
import BrandCollaboration from "@/components/BrandCollaboration";

const Home = () => {
  const services = [
    {
      icon: Bug,
      title: "Pest Control",
      description: "Comprehensive pest elimination for a safe, pest-free environment using eco-friendly methods.",
      price: 499,
      originalPrice: 799,
    },
    {
      icon: Droplets,
      title: "Waterproofing",
      description: "Advanced waterproofing solutions to protect your property from water damage and leaks.",
      price: 1999,
      originalPrice: 2499,
    },
    {
      icon: Sparkles,
      title: "Sanitization",
      description: "Professional sanitization services ensuring hygiene and safety for your spaces.",
      price: 699,
      originalPrice: 999,
    },
    {
      icon: Building2,
      title: "Commercial Cleaning",
      description: "Specialized cleaning services for offices, banks, apartments, and commercial buildings.",
      price: 1499,
      originalPrice: 1999,
    },
  ];

  return (
    <div className="min-h-screen">
      <SEO
        title="PestnFix - Professional Pest Control & Home Services in Hyderabad"
        description="Leading pest control, waterproofing, and home maintenance services in Hyderabad. Eco-friendly solutions, certified experts, and guaranteed results. Book now for 20% off!"
        keywords="pest control Hyderabad, cockroach control, termite treatment, waterproofing services, home cleaning, sanitization, commercial cleaning, pest control near me"
        url="https://www.pestnfix.com"
      />
      {/* Hero Section - Modern Split Design */}
      <section className="relative bg-white h-screen overflow-hidden">
      {/* Special Offer Banner - Hidden on mobile */}
        <div className="hidden md:block absolute top-0 left-0 w-full bg-gradient-to-r from-secondary via-secondary/90 to-secondary text-white py-3 animate-fade-in z-20">
        <div className="container mx-auto px-4">
            <div className="relative overflow-hidden">
            <div className="flex items-center gap-4 whitespace-nowrap animate-hero-marquee ml-auto">
            <span className="text-sm md:text-base font-semibold">🎉 Special Offer!</span>
                <span className="text-sm md:text-base">
                  Get <strong className="text-xl">20% OFF</strong> on your first service
                </span>
            <Link to="/services">
                  <Button variant="outline" size="sm" className="bg-white text-secondary hover:bg-white/90 border-white">
                Book Now
              </Button>
            </Link>
          </div>
        </div>
          </div>
        </div>

        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-cyan-50/50"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(203 213 225 / 0.15) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10 h-full flex items-center">
          <div className="grid lg:grid-cols-2 gap-10 items-center w-full pt-24 pb-16 lg:pt-28 lg:pb-12">
            {/* Left Content */}
            <div className="space-y-8 animate-fade-in">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full text-sm font-medium">
                <span className="w-2 h-2 bg-secondary rounded-full animate-pulse"></span>
                Professional Pest Control & Home Services
              </div>

              {/* Main Heading */}
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-gray-900">
                Expert Solutions for Your Home & Peace of Mind
              </h1>

              {/* Description */}
              <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
                PestnFix is here for you with various services & expertise from skilled experts all around Hyderabad
              </p>

              {/* Buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <Link to="/services">
                  <Button
                    size="lg"
                    className="bg-secondary hover:bg-secondary/90 text-white px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                  >
                    Book a Service
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-2 border-gray-300 hover:border-secondary hover:bg-gray-50 text-gray-700 px-8 py-6 text-lg font-semibold shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
                  >
                    Contact Us
                  </Button>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap gap-8 pt-6 border-t border-gray-200">
                <div>
                  <div className="text-3xl font-bold text-gray-900">5000+</div>
                  <div className="text-sm text-gray-600">Happy Customers</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">50+</div>
                  <div className="text-sm text-gray-600">Expert Team</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">24/7</div>
                  <div className="text-sm text-gray-600">Support</div>
                </div>
              </div>
            </div>

            {/* Right Image - Full Size */}
            <div className="relative hidden lg:flex justify-center h-full">
              {/* Main Image */}
              <div className="relative h-[70vh] w-full max-w-xl rounded-3xl overflow-hidden shadow-2xl group">
                <img
                  src="/images/hero/Pest control action in home environment exterminator removing cockroaches from living room _ Premium AI-generated image.jpeg"
                  alt="Professional Pest Control Service"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>
            </div>

            {/* Mobile Image - Visible only on mobile */}
            <div className="lg:hidden relative h-[45vh] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/images/hero/Pest control action in home environment exterminator removing cockroaches from living room _ Premium AI-generated image.jpeg"
                alt="Professional Pest Control Service"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Service Selector - What's Your Problem? */}
      <InteractiveServiceSelector />

      {/* Our Services */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive solutions to keep your spaces clean, safe, and protected
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {services.map((service, index) => (
              <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <ServiceCard {...service} />
              </div>
            ))}
          </div>

          <div className="mt-16 text-center animate-fade-in">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Not Sure Which Service You Need?
            </h3>
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
              Compare our services side-by-side to find the perfect solution for your needs.
            </p>
            <Link to="/compare-services">
              <Button variant="secondary" size="lg">
                Compare Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Before & After Gallery */}
      <BeforeAfterGallery />

      {/* Why Thousands Choose PestnFix */}
      <StatisticsSection />

      {/* Video Testimonials */}
      <VideoTestimonials />

      {/* Brand Collaboration */}
      <BrandCollaboration />

      {/* FAQ Section */}
      <FAQSection />

      {/* Sticky Contact Bar - Priority 1 (Mobile only) */}
      <StickyContactBar />

      {/* Social Proof Notifications - Priority 1 */}
      <SocialProofNotification />
    </div>
  );
};

export default Home;

