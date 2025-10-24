import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

const FeatureCard = ({ icon: Icon, title, description }: FeatureCardProps) => {
  return (
    <div className="flex flex-col items-center text-center p-6 rounded-xl gradient-card shadow-soft hover:shadow-card transition-all duration-300">
      <div className="w-14 h-14 rounded-full bg-accent/30 flex items-center justify-center mb-4">
        <Icon className="h-7 w-7 text-secondary" />
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
};

export default FeatureCard;
