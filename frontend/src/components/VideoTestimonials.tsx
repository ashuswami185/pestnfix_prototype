import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Play, Star, Quote } from 'lucide-react';

interface Testimonial {
  id: string;
  name: string;
  location: string;
  service: string;
  rating: number;
  quote: string;
  videoUrl: string;
  date: string;
}

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    location: 'Gachibowli, Hyderabad',
    service: 'Pest Control',
    rating: 5,
    quote: 'Outstanding service! They completely eliminated the cockroach problem in my restaurant. Very professional team.',
    videoUrl: '/testimonal_section/istockphoto-1461341418-640_adpp_is.mp4',
    date: 'October 2024'
  },
  {
    id: '2',
    name: 'Priya Sharma',
    location: 'Banjara Hills, Hyderabad',
    service: 'Waterproofing',
    rating: 5,
    quote: 'No more leaks! The waterproofing work was excellent and came with a 5-year warranty. Highly recommended!',
    videoUrl: '/testimonal_section/istockphoto-2213219733-640_adpp_is.mp4',
    date: 'September 2024'
  },
  {
    id: '3',
    name: 'Ananya Reddy',
    location: 'Madhapur, Hyderabad',
    service: 'Deep Cleaning',
    rating: 5,
    quote: 'Amazing cleaning service for my 3BHK. The team was punctual, professional, and thorough. Worth every rupee!',
    videoUrl: '/testimonal_section/istockphoto-2214783331-640_adpp_is.mp4',
    date: 'October 2024'
  }
];

const VideoTestimonials = () => {
  const [selectedVideo, setSelectedVideo] = useState<Testimonial | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleVideoClick = (testimonial: Testimonial) => {
    setSelectedVideo(testimonial);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setTimeout(() => setSelectedVideo(null), 300);
  };

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <Badge className="mb-4">Customer Stories</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real experiences from real customers. See how we've helped transform homes and businesses.
          </p>
        </div>

        {/* Video Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={testimonial.id}
              className="overflow-hidden hover:shadow-hover transition-all cursor-pointer animate-fade-in group"
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => handleVideoClick(testimonial)}
            >
              {/* Video Preview */}
              <div className="relative aspect-video bg-muted">
                <video
                  className="w-full h-full object-cover"
                  src={testimonial.videoUrl}
                  muted
                  loop
                  autoPlay
                  playsInline
                  preload="metadata"
                >
                  <track kind="captions" />
                </video>
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                  <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="h-8 w-8 text-secondary ml-1" fill="currentColor" />
                  </div>
                </div>
                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
                  <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                  <span className="text-sm font-semibold">{testimonial.rating}.0</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <Quote className="h-5 w-5 text-secondary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-lg truncate">{testimonial.name}</h3>
                    <p className="text-sm text-muted-foreground truncate">{testimonial.location}</p>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                  "{testimonial.quote}"
                </p>

                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-secondary border-secondary">
                    {testimonial.service}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{testimonial.date}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Video Modal */}
        <Dialog open={isDialogOpen} onOpenChange={handleCloseDialog}>
          <DialogContent className="max-w-4xl p-0">
            {selectedVideo && (
              <>
                <DialogHeader className="p-6 pb-0">
                  <DialogTitle className="text-2xl">
                    {selectedVideo.name}'s Experience
                  </DialogTitle>
                  <p className="text-sm text-muted-foreground">
                    {selectedVideo.service} • {selectedVideo.location}
                  </p>
                </DialogHeader>
                <div className="aspect-video bg-black">
                  <video
                    className="w-full h-full"
                    src={selectedVideo.videoUrl}
                    controls
                    autoPlay
                  >
                    <track kind="captions" />
                  </video>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(selectedVideo.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                    ))}
                  </div>
                  <p className="text-lg mb-4">"{selectedVideo.quote}"</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">{selectedVideo.name}</p>
                      <p className="text-sm text-muted-foreground">{selectedVideo.location}</p>
                    </div>
                    <Badge className="text-secondary border-secondary" variant="outline">
                      {selectedVideo.service}
                    </Badge>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Join hundreds of satisfied customers
          </p>
          <Button variant="secondary" size="lg">
            Book Your Service Now
          </Button>
        </div>
      </div>
    </section>
  );
};

export default VideoTestimonials;

