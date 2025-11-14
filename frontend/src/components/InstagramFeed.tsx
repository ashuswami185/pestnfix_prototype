import { Instagram, Heart, MessageCircle, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const InstagramFeed = () => {
  // Mock Instagram posts - replace with real data from Instagram API
  const posts = [
    {
      id: 1,
      image: "/placeholder.svg",
      likes: 342,
      comments: 28,
      caption: "Happy customer after our pest control service! 🏠✨ #PestFree #HyderabadServices"
    },
    {
      id: 2,
      image: "/placeholder.svg",
      likes: 287,
      comments: 19,
      caption: "Before & after waterproofing transformation 💧 #Waterproofing #HomeImprovement"
    },
    {
      id: 3,
      image: "/placeholder.svg",
      likes: 415,
      comments: 34,
      caption: "Our expert team in action! Professional & certified 👷‍♂️ #ProfessionalService"
    },
    {
      id: 4,
      image: "/placeholder.svg",
      likes: 198,
      comments: 15,
      caption: "Eco-friendly solutions for a safer home 🌿 #EcoFriendly #SafeHome"
    },
    {
      id: 5,
      image: "/placeholder.svg",
      likes: 523,
      comments: 42,
      caption: "Commercial cleaning done right! 🏢✨ #CommercialCleaning #BusinessServices"
    },
    {
      id: 6,
      image: "/placeholder.svg",
      likes: 367,
      comments: 25,
      caption: "Another satisfied customer review! ⭐⭐⭐⭐⭐ #CustomerSatisfaction #5StarService"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-pink-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 mb-4">
            <Instagram className="h-8 w-8 text-pink-600" />
            <h2 className="text-3xl md:text-4xl font-bold">Follow Our Journey</h2>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-4">
            Join our community on Instagram for tips, before/after transformations, and exclusive offers
          </p>
          <a
            href="https://instagram.com/pestnfix"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-pink-600 font-semibold hover:underline"
          >
            @pestnfix
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {posts.map((post, index) => (
            <div
              key={post.id}
              className="relative group cursor-pointer overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="aspect-square bg-gradient-to-br from-secondary/20 to-accent/20 flex items-center justify-center">
                <img
                  src={post.image}
                  alt={`Instagram post ${post.id}`}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-white text-center p-4">
                  <div className="flex items-center justify-center gap-4 mb-2">
                    <div className="flex items-center gap-1">
                      <Heart className="h-5 w-5 fill-white" />
                      <span className="font-semibold">{post.likes}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageCircle className="h-5 w-5" />
                      <span className="font-semibold">{post.comments}</span>
                    </div>
                  </div>
                  <p className="text-xs line-clamp-2">{post.caption}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href="https://instagram.com/pestnfix"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="secondary" size="lg" className="gap-2">
              <Instagram className="h-5 w-5" />
              Follow Us on Instagram
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;

