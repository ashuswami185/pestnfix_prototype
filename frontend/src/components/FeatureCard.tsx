import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

const FeatureCard = ({ icon: Icon, title, description }: FeatureCardProps) => {
  return (
    <div className="flex flex-col items-center text-center p-4 rounded-xl gradient-card shadow-soft hover:shadow-card transition-all duration-300">
      <div className="w-12 h-12 rounded-full bg-accent/30 flex items-center justify-center mb-3">
        <Icon className="h-6 w-6 text-secondary" />
      </div>
      <h3 className="text-base font-semibold mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-snug">{description}</p>
    </div>
  );
};

export default FeatureCard;
