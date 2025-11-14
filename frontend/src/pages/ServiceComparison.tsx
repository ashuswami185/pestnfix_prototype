import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import SEO from '@/components/SEO';
import { ServicesApi, type Service } from '@/lib/api';
import { Check, X, ArrowRight, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const ServiceComparison = () => {
  const { toast } = useToast();
  const [services, setServices] = useState<Service[]>([]);
  const [selectedServices, setSelectedServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await ServicesApi.getAll();
        setServices(response.services.filter(s => s.active));
      } catch (error: any) {
        toast({
          title: 'Error',
          description: error?.message || 'Failed to load services',
          variant: 'destructive'
        });
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, [toast]);

  const handleServiceToggle = (service: Service) => {
    if (selectedServices.find(s => s._id === service._id)) {
      setSelectedServices(selectedServices.filter(s => s._id !== service._id));
    } else {
      if (selectedServices.length >= 3) {
        toast({
          title: 'Maximum reached',
          description: 'You can compare up to 3 services at a time',
          variant: 'destructive'
        });
        return;
      }
      setSelectedServices([...selectedServices, service]);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-secondary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <SEO
        title="Compare Our Services - PestnFix"
        description="Compare pest control, waterproofing, and cleaning services side-by-side. See features, pricing, and benefits to choose the best service for your needs."
        keywords="service comparison, pest control vs waterproofing, service features, pricing comparison"
        url="https://www.pestnfix.com/compare-services"
      />

      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Compare Our Services
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Select up to 3 services to compare their features, pricing, and benefits side-by-side
          </p>
        </div>

        {/* Service Selection */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Select Services to Compare</h2>
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
            {services.map((service) => (
              <Card
                key={service._id}
                className={`p-4 cursor-pointer transition-all hover:shadow-hover ${
                  selectedServices.find(s => s._id === service._id)
                    ? 'border-2 border-secondary bg-secondary/5'
                    : 'border border-border'
                }`}
                onClick={() => handleServiceToggle(service)}
              >
                <div className="flex items-start gap-3">
                  <Checkbox
                    checked={!!selectedServices.find(s => s._id === service._id)}
                    onCheckedChange={() => handleServiceToggle(service)}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">{service.name}</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      {service.shortDescription.substring(0, 60)}...
                    </p>
                    <Badge variant="outline" className="text-secondary border-secondary">
                      ₹{service.price.toLocaleString()}
                    </Badge>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Comparison Table */}
        {selectedServices.length > 0 && (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-semibold mb-6">Comparison</h2>
            
            {/* Desktop View */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-muted">
                    <th className="p-4 text-left border">Feature</th>
                    {selectedServices.map((service) => (
                      <th key={service._id} className="p-4 text-center border min-w-[250px]">
                        <div className="font-bold text-lg mb-2">{service.name}</div>
                        <div className="text-2xl font-bold text-secondary mb-2">
                          ₹{service.price.toLocaleString()}
                        </div>
                        <Badge className="mb-2">{service.category}</Badge>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {/* Price Row */}
                  <tr>
                    <td className="p-4 border font-semibold">Starting Price</td>
                    {selectedServices.map((service) => (
                      <td key={service._id} className="p-4 border text-center">
                        <span className="text-2xl font-bold text-secondary">
                          ₹{service.price.toLocaleString()}
                        </span>
                      </td>
                    ))}
                  </tr>

                  {/* Duration Row */}
                  <tr className="bg-muted/30">
                    <td className="p-4 border font-semibold">Duration</td>
                    {selectedServices.map((service) => (
                      <td key={service._id} className="p-4 border text-center">
                        {service.duration}
                      </td>
                    ))}
                  </tr>

                  {/* Description Row */}
                  <tr>
                    <td className="p-4 border font-semibold">Description</td>
                    {selectedServices.map((service) => (
                      <td key={service._id} className="p-4 border text-sm">
                        {service.shortDescription}
                      </td>
                    ))}
                  </tr>

                  {/* Features Row */}
                  <tr className="bg-muted/30">
                    <td className="p-4 border font-semibold align-top">Key Features</td>
                    {selectedServices.map((service) => (
                      <td key={service._id} className="p-4 border">
                        <ul className="space-y-2">
                          {service.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm">
                              <Check className="h-4 w-4 text-secondary flex-shrink-0 mt-0.5" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>

                  {/* Warranty Row */}
                  <tr>
                    <td className="p-4 border font-semibold">Warranty</td>
                    {selectedServices.map((service) => (
                      <td key={service._id} className="p-4 border text-center">
                        {service.category === 'waterproofing' ? (
                          <span className="text-green-600 font-semibold flex items-center justify-center gap-1">
                            <Check className="h-5 w-5" /> 5 Years
                          </span>
                        ) : service.category === 'pest-control' ? (
                          <span className="text-green-600 font-semibold flex items-center justify-center gap-1">
                            <Check className="h-5 w-5" /> 1 Year
                          </span>
                        ) : (
                          <span className="text-green-600 font-semibold flex items-center justify-center gap-1">
                            <Check className="h-5 w-5" /> 6 Months
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>

                  {/* Eco-friendly Row */}
                  <tr className="bg-muted/30">
                    <td className="p-4 border font-semibold">Eco-Friendly</td>
                    {selectedServices.map((service) => (
                      <td key={service._id} className="p-4 border text-center">
                        <Check className="h-6 w-6 text-green-600 mx-auto" />
                      </td>
                    ))}
                  </tr>

                  {/* Action Row */}
                  <tr>
                    <td className="p-4 border font-semibold">Action</td>
                    {selectedServices.map((service) => (
                      <td key={service._id} className="p-4 border text-center">
                        <Link to={`/book/${service.slug}`}>
                          <Button variant="secondary" className="w-full">
                            Book Now <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
                        </Link>
                        <Link to={`/service/${service.slug}`}>
                          <Button variant="outline" className="w-full mt-2">
                            View Details
                          </Button>
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Mobile View */}
            <div className="md:hidden space-y-6">
              {selectedServices.map((service) => (
                <Card key={service._id} className="p-6">
                  <h3 className="text-xl font-bold mb-2">{service.name}</h3>
                  <div className="text-2xl font-bold text-secondary mb-4">
                    ₹{service.price.toLocaleString()}
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <span className="font-semibold">Duration: </span>
                      {service.duration}
                    </div>
                    
                    <div>
                      <span className="font-semibold">Description: </span>
                      {service.shortDescription}
                    </div>
                    
                    <div>
                      <span className="font-semibold block mb-2">Key Features:</span>
                      <ul className="space-y-1">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm">
                            <Check className="h-4 w-4 text-secondary flex-shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Check className="h-5 w-5 text-green-600" />
                      <span className="font-semibold">Eco-Friendly & Safe</span>
                    </div>
                  </div>
                  
                  <div className="mt-6 space-y-2">
                    <Link to={`/book/${service.slug}`} className="block">
                      <Button variant="secondary" className="w-full">
                        Book Now <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                    <Link to={`/service/${service.slug}`} className="block">
                      <Button variant="outline" className="w-full">
                        View Details
                      </Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {selectedServices.length === 0 && (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground mb-4">
              Select at least one service above to start comparing
            </p>
          </Card>
        )}
      </div>
    </div>
  );
};

export default ServiceComparison;

