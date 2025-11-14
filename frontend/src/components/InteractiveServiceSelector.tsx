import { useState } from "react";
import { Link } from "react-router-dom";
import { Bug, Droplets, Home, Building2, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const InteractiveServiceSelector = () => {
  const [selectedProblem, setSelectedProblem] = useState<string | null>(null);

  const problems = [
    {
      id: "ants",
      icon: Bug,
      image: "/insects/ant.png",
      label: "Ants",
      color: "text-orange-500",
      bgColor: "bg-orange-50 hover:bg-orange-100",
      service: "pest-control",
      serviceName: "Pest Control",
      description: "Complete ant colony removal and prevention"
    },
    {
      id: "cockroaches",
      icon: Bug,
      image: "/insects/cockroach.png",
      label: "Cockroaches",
      color: "text-red-500",
      bgColor: "bg-red-50 hover:bg-red-100",
      service: "pest-control",
      serviceName: "Pest Control",
      description: "Comprehensive cockroach elimination with eco-friendly methods"
    },
    {
      id: "leaks",
      icon: Droplets,
      image: "/insects/leak.png",
      label: "Water Leaks",
      color: "text-blue-500",
      bgColor: "bg-blue-50 hover:bg-blue-100",
      service: "waterproofing",
      serviceName: "Waterproofing",
      description: "Advanced waterproofing solutions to stop leaks"
    },
    {
      id: "dampness",
      icon: Home,
      image: "/insects/wet.png",
      label: "Moisture Issues",
      color: "text-cyan-500",
      bgColor: "bg-cyan-50 hover:bg-cyan-100",
      service: "waterproofing",
      serviceName: "Waterproofing",
      description: "Damp-proofing treatments for walls and floors"
    },
    {
      id: "sanitization",
      icon: Sparkles,
      image: "/insects/hand-santizer.png",
      label: "Sanitization",
      color: "text-purple-500",
      bgColor: "bg-purple-50 hover:bg-purple-100",
      service: "sanitization",
      serviceName: "Sanitization",
      description: "Professional sanitization and disinfection"
    },
    {
      id: "office",
      icon: Building2,
      image: "/insects/cleaning.png",
      label: "General Cleaning",
      color: "text-teal-500",
      bgColor: "bg-teal-50 hover:bg-teal-100",
      service: "commercial-cleaning",
      serviceName: "Commercial Cleaning",
      description: "Specialized cleaning for commercial spaces"
    },
  ];

  const selectedService = problems.find((p) => p.id === selectedProblem);

  return (
    <section className="py-20 bg-gradient-to-br from-accent/5 to-secondary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What's Your Problem?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Select your issue and we'll recommend the perfect solution
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {problems.map((problem, index) => (
            <button
              key={problem.id}
              onClick={() => setSelectedProblem(problem.id)}
              className={`p-4 rounded-xl border-2 transition-all duration-300 animate-fade-in overflow-hidden ${
                selectedProblem === problem.id
                  ? "border-secondary shadow-lg scale-105"
                  : "border-transparent hover:border-secondary/30"
              } ${problem.bgColor}`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center justify-center h-20 w-20 mx-auto rounded-lg overflow-hidden mb-3 bg-white">
                <img
                  src={problem.image}
                  alt={problem.label}
                  className="max-w-full max-h-full object-contain p-2"
                />
              </div>
              <p className="text-sm font-semibold text-center">{problem.label}</p>
            </button>
          ))}
        </div>

        {selectedService && (
          <Card className="p-8 max-w-3xl mx-auto shadow-hover animate-fade-in">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <div className="relative h-32 w-32 rounded-2xl bg-white shadow-soft border border-secondary/10 flex items-center justify-center overflow-hidden">
                <img
                  src={selectedService.image}
                  alt={selectedService.label}
                  className="max-h-full max-w-full object-contain p-4"
                />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl font-bold mb-2">
                  Recommended: {selectedService.serviceName}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {selectedService.description}
                </p>
                <Link to={`/services`}>
                  <Button variant="secondary" size="lg">
                    Book {selectedService.serviceName}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        )}
      </div>
    </section>
  );
};

export default InteractiveServiceSelector;

