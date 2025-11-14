import { LucideIcon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { IndianRupee, CheckCircle2 } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  price?: number;
  originalPrice?: number;
}

const ServiceCard = ({ icon: Icon, title, description, price, originalPrice }: ServiceCardProps) => {
  return (
    <Card className="gradient-card shadow-card hover:shadow-hover transition-all duration-300 hover:-translate-y-1 hover:scale-105 border-border/50 relative overflow-hidden">
      {price && originalPrice && originalPrice > price && (
        <Badge className="absolute top-3 right-3 bg-red-500 hover:bg-red-600 text-white">
          Save ₹{originalPrice - price}
        </Badge>
      )}
      
      <CardHeader className="text-center">
        <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
          <Icon className="h-8 w-8 text-secondary" />
        </div>
        <CardTitle className="text-xl font-semibold">{title}</CardTitle>
        <CardDescription className="text-muted-foreground">{description}</CardDescription>
        
        {price && (
          <div className="mt-4 pt-4 border-t border-border/50">
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="text-2xl font-bold text-secondary flex items-center">
                <IndianRupee className="h-5 w-5" />
                {price}
              </span>
              {originalPrice && originalPrice > price && (
                <span className="text-sm text-muted-foreground line-through flex items-center">
                  <IndianRupee className="h-3 w-3" />
                  {originalPrice}
                </span>
              )}
            </div>
            <div className="flex items-center justify-center gap-1 text-xs text-green-600">
              <CheckCircle2 className="h-3 w-3" />
              <span>No Hidden Charges</span>
            </div>
          </div>
        )}
      </CardHeader>
      <CardContent className="text-center">
        <Link to="/services">
          <Button variant="outline" className="w-full hover:bg-secondary hover:text-white transition-all">
            View Services
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
};

export default ServiceCard;
