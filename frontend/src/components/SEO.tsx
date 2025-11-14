import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'service';
  structuredData?: object;
}

const SEO = ({
  title = 'PestnFix - Professional Pest Control & Home Services',
  description = 'Professional pest control, waterproofing, and home maintenance services. Quality service, guaranteed results. Book now for expert solutions.',
  keywords = 'pest control, cockroach control, termite control, waterproofing, home services, cleaning services, maintenance, Hyderabad',
  image = 'https://www.pestnfix.com/og-image.jpg',
  url = 'https://www.pestnfix.com',
  type = 'website',
  structuredData,
}: SEOProps) => {
  const fullTitle = title.includes('PestnFix') ? title : `${title} | PestnFix`;

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="PestnFix" />
      <meta name="robots" content="index, follow" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <link rel="canonical" href={url} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content="PestnFix" />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:creator" content="@pestnfix" />

      {/* Additional Meta Tags */}
      <meta name="theme-color" content="#1a4d4d" />
      <meta name="msapplication-TileColor" content="#1a4d4d" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />

      {/* Structured Data (JSON-LD) */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}

      {/* Default Organization Schema */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "PestnFix",
          "description": "Professional pest control and home maintenance services",
          "url": "https://www.pestnfix.com",
          "telephone": "+91-8003032800",
          "email": "pestnfix@gmail.com",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Hyderabad",
            "addressCountry": "IN"
          },
          "openingHours": "Mo-Su 09:00-19:00",
          "priceRange": "₹₹",
          "image": "https://www.pestnfix.com/og-image.jpg",
          "sameAs": [
            "https://www.facebook.com/pestnfix",
            "https://www.instagram.com/pestnfix",
            "https://twitter.com/pestnfix"
          ]
        })}
      </script>
    </Helmet>
  );
};

export default SEO;

