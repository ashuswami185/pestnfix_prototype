import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';

interface BeforeAfterImage {
  id: string;
  title: string;
  service: string;
  location: string;
  before: string;
  after: string;
  description: string;
  date: string;
}

// Real gallery data with actual project images
const galleryData: BeforeAfterImage[] = [
  {
    id: '1',
    title: 'Complete Pest Elimination',
    service: 'Pest Control',
    location: 'Restaurant, Gachibowli',
    before: '/before_after/p1_before.jpg',
    after: '/before_after/p1_after.jpg',
    description: 'Eliminated severe cockroach infestation in commercial kitchen. Applied eco-friendly treatment with 1-year warranty.',
    date: 'October 2024'
  },
  {
    id: '2',
    title: 'Terrace Waterproofing',
    service: 'Waterproofing',
    location: 'Residential, Banjara Hills',
    before: '/before_after/p2_before.jpg',
    after: '/before_after/p2_after.jpg',
    description: 'Fixed severe water seepage issues with advanced membrane technology. No leaks even during heavy monsoon.',
    date: 'September 2024'
  },
  {
    id: '3',
    title: 'Deep Cleaning Transformation',
    service: 'Cleaning',
    location: 'Office, Hitech City',
    before: '/before_after/p3_before.jpg',
    after: '/before_after/p3_after.jpg',
    description: 'Professional deep cleaning of 5000 sq ft office space. Sanitized and restored to pristine condition.',
    date: 'October 2024'
  },
  {
    id: '4',
    title: 'Termite Treatment',
    service: 'Pest Control',
    location: 'Villa, Jubilee Hills',
    before: '/before_after/p4_before.jpg',
    after: '/before_after/p4_after.jpg',
    description: 'Complete termite eradication using advanced drilling and chemical barrier method. Protected wooden structures.',
    date: 'August 2024'
  }
];

const BeforeAfterGallery = () => {
  const [selectedImage, setSelectedImage] = useState<BeforeAfterImage | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [showBefore, setShowBefore] = useState(true);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleImageClick = (image: BeforeAfterImage) => {
    setSelectedImage(image);
    setIsDialogOpen(true);
    setSliderPosition(50);
    setShowBefore(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setTimeout(() => setSelectedImage(null), 300);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, percentage)));
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, percentage)));
  };

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <Badge className="mb-4">Real Results</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Before & After Gallery
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See the transformation! Real projects showcasing our quality workmanship and attention to detail.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryData.map((item, index) => (
            <Card
              key={item.id}
              className="overflow-hidden hover:shadow-hover transition-all cursor-pointer animate-fade-in group"
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => handleImageClick(item)}
            >
              {/* Image Container with Slider Effect */}
              <div className="relative aspect-video bg-muted overflow-hidden">
                <img
                  src={item.before}
                  alt={`Before: ${item.title}`}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div 
                  className="absolute inset-0 overflow-hidden transition-all duration-300 group-hover:clip-path-[inset(0_50%_0_0)]"
                  style={{
                    clipPath: 'inset(0 50% 0 0)'
                  }}
                >
                  <img
                    src={item.after}
                    alt={`After: ${item.title}`}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
                
                {/* Labels */}
                <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-sm text-white px-3 py-1 rounded text-xs font-semibold">
                  BEFORE
                </div>
                <div className="absolute top-3 right-3 bg-secondary/90 backdrop-blur-sm text-white px-3 py-1 rounded text-xs font-semibold">
                  AFTER
                </div>

                {/* Zoom Icon */}
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center">
                    <ZoomIn className="h-6 w-6 text-secondary" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2 line-clamp-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                  {item.description}
                </p>
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-secondary border-secondary">
                    {item.service}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{item.date}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Modal/Dialog for Full View */}
        <Dialog open={isDialogOpen} onOpenChange={handleCloseDialog}>
          <DialogContent className="max-w-5xl p-0">
            {selectedImage && (
              <div>
                {/* Header */}
                <div className="p-6 pb-0">
                  <h3 className="text-2xl font-bold mb-2">{selectedImage.title}</h3>
                  <p className="text-muted-foreground">{selectedImage.location}</p>
                </div>

                {/* Interactive Slider */}
                <div 
                  className="relative aspect-video bg-muted m-6 rounded-lg overflow-hidden cursor-col-resize"
                  onMouseDown={() => setIsDragging(true)}
                  onMouseUp={() => setIsDragging(false)}
                  onMouseLeave={() => setIsDragging(false)}
                  onMouseMove={handleMouseMove}
                  onTouchStart={() => setIsDragging(true)}
                  onTouchEnd={() => setIsDragging(false)}
                  onTouchMove={handleTouchMove}
                >
                  {/* Before Image */}
                  <img
                    src={selectedImage.before}
                    alt={`Before: ${selectedImage.title}`}
                    className="absolute inset-0 w-full h-full object-cover select-none"
                    draggable={false}
                  />

                  {/* After Image with Clip */}
                  <div 
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                  >
                    <img
                      src={selectedImage.after}
                      alt={`After: ${selectedImage.title}`}
                      className="absolute inset-0 w-full h-full object-cover select-none"
                      draggable={false}
                    />
                  </div>

                  {/* Slider Line */}
                  <div 
                    className="absolute top-0 bottom-0 w-1 bg-white shadow-lg"
                    style={{ left: `${sliderPosition}%` }}
                  >
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center">
                      <ChevronLeft className="h-4 w-4 text-secondary -ml-1" />
                      <ChevronRight className="h-4 w-4 text-secondary -mr-1" />
                    </div>
                  </div>

                  {/* Labels */}
                  <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-sm text-white px-4 py-2 rounded font-semibold">
                    BEFORE
                  </div>
                  <div className="absolute top-4 right-4 bg-secondary/90 backdrop-blur-sm text-white px-4 py-2 rounded font-semibold">
                    AFTER
                  </div>
                </div>

                {/* Description */}
                <div className="p-6 pt-0">
                  <p className="text-muted-foreground mb-4">{selectedImage.description}</p>
                  <div className="flex items-center justify-between">
                    <Badge className="text-secondary border-secondary" variant="outline">
                      {selectedImage.service}
                    </Badge>
                    <span className="text-sm text-muted-foreground">{selectedImage.date}</span>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Want similar results for your property?
          </p>
          <Button variant="secondary" size="lg">
            Get Free Inspection
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfterGallery;

