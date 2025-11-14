import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import heroImage from '@/assets/hero-image.jpg';

interface HeroSlide {
  id: number;
  image: string;
  alt: string;
}

// Real images from your hero folder
const heroSlides: HeroSlide[] = [
  {
    id: 1,
    image: '/images/hero/Pest control action in home environment exterminator removing cockroaches from living room _ Premium AI-generated image.jpeg',
    alt: 'Professional pest control service in action - Exterminator removing cockroaches from living room'
  },
  {
    id: 2,
    image: '/images/hero/Best Sanitization _ Disinfection _ Sterilization Service _ 800 3436.jpeg',
    alt: 'Best sanitization, disinfection and sterilization services'
  },
  {
    id: 3,
    image: '/images/hero/Online Training Courses for Professional Disinfection.jpeg',
    alt: 'Professional disinfection and cleaning services'
  },
  {
    id: 4,
    image: '/images/hero/How to Choose Environmentally Friendly Pest Control Solutions.jpeg',
    alt: 'Environmentally friendly pest control solutions'
  },
  {
    id: 5,
    image: '/images/hero/5 Powerful Benefits of Polyurea Coatings for Sewage plants_ Complete Protection Guide [2025].jpeg',
    alt: 'Waterproofing and coating solutions for complete protection'
  }
];

const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    // Resume autoplay after 5 seconds
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide]);

  return (
    <div className="relative w-full h-full group">
      {/* Images */}
      <div className="relative w-full h-full overflow-hidden rounded-2xl shadow-hover">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 w-full h-full transition-all duration-1000 ease-in-out ${
              index === currentSlide
                ? 'opacity-100 scale-100 z-10'
                : 'opacity-0 scale-105 z-0'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.alt}
              className="w-full h-full object-cover"
              loading={index === 0 ? 'eager' : 'lazy'}
            />
            {/* Gradient overlay for better text readability if needed */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>
        ))}
      </div>

      {/* Navigation Arrows - Show on hover */}
      <button
        onClick={prevSlide}
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/80 hover:bg-white rounded-full shadow-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-6 w-6 text-secondary" />
      </button>

      <button
        onClick={nextSlide}
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/80 hover:bg-white rounded-full shadow-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        aria-label="Next slide"
      >
        <ChevronRight className="h-6 w-6 text-secondary" />
      </button>

      {/* Dots Navigation */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentSlide
                ? 'w-8 h-2 bg-secondary'
                : 'w-2 h-2 bg-white/60 hover:bg-white/80'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Slide Counter */}
      <div className="absolute top-4 right-4 z-20 bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium">
        {currentSlide + 1} / {heroSlides.length}
      </div>
    </div>
  );
};

export default HeroCarousel;

/*
 * CUSTOMIZATION GUIDE:
 * 
 * 1. Add Your Images:
 *    - Place images in /public/ folder or /src/assets/
 *    - Update the heroSlides array with your image paths
 * 
 * 2. Adjust Timing:
 *    - Change autoplay interval (default: 5000ms = 5 seconds)
 *    - Line 49: setInterval(() => nextSlide(), 5000);
 * 
 * 3. Transition Effects:
 *    - Current: Fade + Zoom
 *    - Line 61-64: Modify transition classes
 *    - Options: slide, fade, zoom, etc.
 * 
 * 4. Navigation Style:
 *    - Show arrows always: Remove "opacity-0 group-hover:opacity-100"
 *    - Change arrow position, size, or color
 * 
 * 5. Image Recommendations:
 *    - Size: 1920x1080px (16:9 ratio)
 *    - Format: WebP or JPG (compressed)
 *    - Quality: 80-85%
 *    - File size: < 500KB each
 * 
 * 6. Sample Images to Use:
 *    - Technician spraying for pests
 *    - Waterproofing work in progress
 *    - Clean home after service
 *    - Happy customer with technician
 *    - Before/after transformations
 */

