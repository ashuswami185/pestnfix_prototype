import { Award, Star, Trophy, Medal } from "lucide-react";

const AwardsSection = () => {
  const awards = [
    {
      icon: Trophy,
      title: "Best Pest Control 2024",
      organization: "Hyderabad Times",
      year: "2024"
    },
    {
      icon: Award,
      title: "Excellence in Service",
      organization: "Business Today",
      year: "2023"
    },
    {
      icon: Star,
      title: "Top Rated Service",
      organization: "Google Reviews",
      year: "2024"
    },
    {
      icon: Medal,
      title: "Customer Choice Award",
      organization: "Service Excellence",
      year: "2023"
    }
  ];

  const mediaLogos = [
    { name: "Times of India", gradient: "from-blue-600 to-blue-800" },
    { name: "Deccan Chronicle", gradient: "from-purple-600 to-purple-800" },
    { name: "Hyderabad Times", gradient: "from-orange-600 to-red-600" },
    { name: "Business Today", gradient: "from-green-600 to-teal-600" },
    { name: "Economic Times", gradient: "from-indigo-600 to-purple-600" },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4">
        {/* Awards */}
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Awards & Recognition</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Trusted and recognized by leading organizations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {awards.map((award, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-card hover:shadow-hover transition-all duration-300 text-center animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-secondary to-accent mb-4">
                <award.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-bold text-lg mb-2">{award.title}</h3>
              <p className="text-sm text-muted-foreground">{award.organization}</p>
              <p className="text-xs text-secondary font-semibold mt-1">{award.year}</p>
            </div>
          ))}
        </div>

        {/* Media Mentions */}
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold mb-2">As Featured In</h3>
          <p className="text-muted-foreground">Trusted by leading media outlets</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-8">
          {mediaLogos.map((media, index) => (
            <div
              key={index}
              className="group animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`px-8 py-4 rounded-lg bg-gradient-to-r ${media.gradient} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <p className="text-white font-bold text-lg whitespace-nowrap">{media.name}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 bg-yellow-50 border border-yellow-200 px-6 py-3 rounded-full">
            <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
            <span className="font-semibold">Rated 4.9/5 by 5000+ Happy Customers</span>
            <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AwardsSection;

