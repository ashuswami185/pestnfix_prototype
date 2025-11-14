import { Shield, Award, Users, TrendingUp, Target, Heart, Leaf } from "lucide-react";

const About = () => {
  const milestones = [
    { year: "2015", title: "Founded", description: "Started with a mission to provide eco-friendly pest control" },
    { year: "2018", title: "Expanded Services", description: "Added waterproofing and commercial cleaning services" },
    { year: "2021", title: "10,000+ Clients", description: "Served over 10,000 satisfied residential and commercial clients" },
    { year: "2024", title: "Industry Leader", description: "Recognized as a leading service provider in the region" },
  ];

  const values = [
    {
      icon: Shield,
      title: "Quality Assurance",
      description: "We never compromise on quality. Every service is delivered with meticulous attention to detail.",
    },
    {
      icon: Award,
      title: "Certified Excellence",
      description: "Our team holds industry certifications and undergoes regular training to stay updated.",
    },
    {
      icon: Users,
      title: "Customer First",
      description: "Your satisfaction is our priority. We go the extra mile to ensure you're happy with our work.",
    },
    {
      icon: TrendingUp,
      title: "Continuous Improvement",
      description: "We constantly evolve our methods and adopt the latest technologies for better results.",
    },
  ];

  return (
    <div className="min-h-screen py-12">
      {/* Header */}
      <section className="gradient-hero py-16 mb-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in">About PestnFix</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto animate-fade-in">
            We Keep Homes & Workplaces Pest-Free and Protected
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="container mx-auto px-4 mb-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Our Mission</h2>
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="gradient-card rounded-2xl p-8 shadow-card animate-fade-in text-center">
              <div className="w-20 h-20 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-6">
                <Target className="h-10 w-10 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Excellence</h3>
              <p className="text-muted-foreground">
                Committed to providing top-tier pest control and waterproofing services with cutting-edge techniques.
              </p>
            </div>
            <div className="gradient-card rounded-2xl p-8 shadow-card animate-fade-in text-center" style={{ animationDelay: "100ms" }}>
              <div className="w-20 h-20 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-6">
                <Leaf className="h-10 w-10 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Eco-Friendly</h3>
              <p className="text-muted-foreground">
                Environmental responsibility is at our core, using eco-friendly practices that protect both you and nature.
              </p>
            </div>
            <div className="gradient-card rounded-2xl p-8 shadow-card animate-fade-in text-center" style={{ animationDelay: "200ms" }}>
              <div className="w-20 h-20 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-6">
                <Heart className="h-10 w-10 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Care</h3>
              <p className="text-muted-foreground">
                We believe everyone deserves a safe, clean environment. Tailored solutions for homes and businesses.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="bg-muted/30 py-16 mb-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Journey</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((milestone, index) => (
              <div 
                key={index} 
                className="gradient-card p-6 rounded-xl shadow-card animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-4xl font-bold text-secondary mb-2">{milestone.year}</div>
                <h3 className="text-xl font-semibold mb-2">{milestone.title}</h3>
                <p className="text-muted-foreground">{milestone.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="container mx-auto px-4 mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Core Values</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <div 
              key={index} 
              className="text-center p-6 rounded-xl gradient-card shadow-soft hover:shadow-card transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-full bg-accent/30 flex items-center justify-center mx-auto mb-4">
                <value.icon className="h-7 w-7 text-secondary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
              <p className="text-sm text-muted-foreground">{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="container mx-auto px-4">
        <div className="gradient-card rounded-2xl p-12 text-center shadow-hover">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Expert Team</h2>
          <p className="text-lg text-muted-foreground mb-6 max-w-3xl mx-auto">
            Our team consists of highly trained and certified professionals with years of experience in pest control, 
            waterproofing, and maintenance services. We invest in continuous training to ensure our team stays at the 
            forefront of industry best practices and innovations.
          </p>
          <div className="grid md:grid-cols-3 gap-8 mt-8">
            <div>
              <div className="text-4xl font-bold text-secondary mb-2">50+</div>
              <p className="text-muted-foreground">Certified Technicians</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-secondary mb-2">15+</div>
              <p className="text-muted-foreground">Years Experience</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-secondary mb-2">10,000+</div>
              <p className="text-muted-foreground">Happy Clients</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
