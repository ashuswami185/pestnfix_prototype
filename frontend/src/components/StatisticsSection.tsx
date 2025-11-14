import { useEffect, useRef, useState } from "react";
import { Users, ThumbsUp, Clock, Award, Leaf, TrendingUp } from "lucide-react";

interface StatisticProps {
  icon: React.ElementType;
  end: number;
  suffix: string;
  label: string;
  description: string;
}

const AnimatedCounter = ({ end, suffix }: { end: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const counterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => {
      if (counterRef.current) {
        observer.unobserve(counterRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000; // 2 seconds
    const steps = 60;
    const increment = end / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isVisible, end]);

  return (
    <div ref={counterRef} className="text-3xl md:text-4xl font-bold text-secondary">
      {count.toLocaleString()}
      {suffix}
    </div>
  );
};

const StatisticCard = ({ icon: Icon, end, suffix, label, description }: StatisticProps) => (
  <div className="flex flex-col items-center text-center p-3 rounded-lg bg-gradient-to-br from-white to-secondary/10 shadow-soft hover:shadow-card transition-all duration-300 animate-fade-in">
    <Icon className="h-9 w-9 text-secondary mb-2" />
    <AnimatedCounter end={end} suffix={suffix} />
    <p className="text-sm font-semibold mt-2">{label}</p>
    <p className="text-xs text-muted-foreground mt-1 leading-snug">{description}</p>
  </div>
);

const StatisticsSection = () => {
  const statistics = [
    {
      icon: Users,
      end: 5000,
      suffix: "+",
      label: "Happy Customers",
      description: "Served with satisfaction"
    },
    {
      icon: ThumbsUp,
      end: 98,
      suffix: "%",
      label: "Satisfaction Rate",
      description: "Customer approval"
    },
    {
      icon: Clock,
      end: 24,
      suffix: "/7",
      label: "Emergency Support",
      description: "Always available"
    },
    {
      icon: Award,
      end: 50,
      suffix: "+",
      label: "Expert Team",
      description: "Certified professionals"
    },
    {
      icon: Leaf,
      end: 100,
      suffix: "%",
      label: "Eco-Friendly",
      description: "Safe products"
    },
    {
      icon: TrendingUp,
      end: 10,
      suffix: "+",
      label: "Years Experience",
      description: "Industry expertise"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-secondary/5 via-white to-accent/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Why Thousands Choose PestnFix</h2>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto">
            Numbers that speak for our commitment to excellence and customer satisfaction
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {statistics.map((stat, index) => (
            <div key={index} style={{ animationDelay: `${index * 100}ms` }}>
              <StatisticCard {...stat} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatisticsSection;

