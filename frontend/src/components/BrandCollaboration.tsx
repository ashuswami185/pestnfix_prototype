const BrandCollaboration = () => {
  // Brand logos from your public folder
  const sliderItems = [
    { name: "Amazon", logo: "/brand_logo/client_amazon.png" },
    { name: "Godrej", logo: "/brand_logo/client_godrej.png" },
    { name: "Nestle", logo: "/brand_logo/client_nestle_new.png" },
    { name: "Hero", logo: "/brand_logo/client_hero_new.png" },
    { name: "Ultratech", logo: "/brand_logo/client_ultratech.png" },
    { name: "Nuvoco", logo: "/brand_logo/client_nuvoco.png" },
    { name: "Xpress", logo: "/brand_logo/client_xpress.png" },
    { name: "Brand Logo 1", logo: "/brand_logo/logo.png" },
    { name: "Hindalco", logo: "/brand_logo/client_hindalco_new.png" },
    { name: "JK Lakshmi", logo: "/brand_logo/client_jk_lakshmi.png" },
    { name: "Lloyds", logo: "/brand_logo/client_lloyds.png" },
    { name: "Delhivery", logo: "/brand_logo/client_delhibery.png" },
    { name: "IndusInd Bank", logo: "/brand_logo/indusind-bank1.webp" },
    { name: "Brand Logo 2", logo: "/brand_logo/logo (1).png" },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Trusted by Leading Brands
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We're proud to partner with industry-leading companies
          </p>
        </div>

        {/* Animated sliders */}
        <div className="-mx-4 md:-mx-8 lg:-mx-12">
          <div className="relative overflow-hidden border-y border-secondary/10 bg-white">
            <div className="flex gap-12 py-8 animate-marquee w-max">
              {[...sliderItems, ...sliderItems].map((brand, index) => (
                <div key={`${brand.name}-${index}`} className="flex items-center justify-center min-w-[180px] md:min-w-[220px] px-8">
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    className="max-h-24 w-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default BrandCollaboration;
