import { Shield, Users, Star, Clock, Award, CheckCircle2 } from "lucide-react";

const TrustBadges = () => {
  const badges = [
    {
      icon: Shield,
      label: "ISO Certified",
      subtext: "Quality Assured"
    },
    {
      icon: Users,
      label: "5000+ Customers",
      subtext: "Trust Us"
    },
    {
      icon: Star,
      label: "4.9/5 Rating",
      subtext: "Google Reviews"
    },
    {
      icon: Clock,
      label: "Same-Day Service",
      subtext: "Available"
    },
    {
      icon: Award,
      label: "Govt. Approved",
      subtext: "Licensed"
    },
    {
      icon: CheckCircle2,
      label: "100% Guarantee",
      subtext: "Satisfaction"
    }
  ];

  return (
    <section className="py-8 bg-secondary/5 border-y border-secondary/10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {badges.map((badge, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center p-4 rounded-lg hover:bg-white hover:shadow-md transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <badge.icon className="h-8 w-8 text-secondary mb-2" />
              <p className="font-bold text-sm md:text-base">{badge.label}</p>
              <p className="text-xs text-muted-foreground">{badge.subtext}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;

