import 'dotenv/config';
import { connectMongo } from './lib/mongo.js';
import { ServiceModel } from './models/Service.js';

const services = [
  {
    slug: 'residential-pest-control',
    name: 'Residential Pest Control',
    shortDescription: 'Comprehensive pest elimination for homes using safe, eco-friendly methods',
    fullDescription: 'Our residential pest control service provides complete protection for your home against all types of pests including termites, cockroaches, ants, bed bugs, and rodents. We use advanced, eco-friendly treatments that are safe for your family and pets while being highly effective against pests. Our certified technicians conduct a thorough inspection, identify the pest species and entry points, and implement a customized treatment plan. We also provide preventive measures to ensure long-term protection.',
    price: 1999,
    duration: '2-3 hours',
    features: [
      'Complete home inspection',
      'Treatment for all common pests',
      'Eco-friendly chemicals safe for family and pets',
      '90-day service warranty',
      'Free follow-up inspection',
      'Prevention tips and guidance',
    ],
    category: 'pest-control' as const,
    active: true,
  },
  {
    slug: 'commercial-pest-control',
    name: 'Commercial Pest Control',
    shortDescription: 'Professional pest management for offices, restaurants, and commercial spaces',
    fullDescription: 'Protect your business reputation and ensure compliance with health regulations through our comprehensive commercial pest control services. We specialize in pest management for offices, restaurants, warehouses, retail stores, and industrial facilities. Our services include regular monitoring, preventive treatments, detailed documentation for audits, and 24/7 emergency response. We understand the unique challenges of commercial spaces and provide discrete, effective solutions that minimize disruption to your operations.',
    price: 4999,
    duration: '3-5 hours',
    features: [
      'Customized pest management plan',
      'Regular monitoring and treatment',
      'Compliance documentation for audits',
      'Minimal disruption to business operations',
      '24/7 emergency response',
      'Monthly or quarterly service options',
    ],
    category: 'pest-control' as const,
    active: true,
  },
  {
    slug: 'terrace-waterproofing',
    name: 'Terrace Waterproofing',
    shortDescription: 'Advanced waterproofing solutions to protect your terrace from water damage',
    fullDescription: 'Prevent water seepage and structural damage with our professional terrace waterproofing service. We use premium quality waterproofing membranes and coatings that provide long-lasting protection against rain and water accumulation. Our process includes surface preparation, crack filling, application of waterproofing layers, and protective coating. We offer various waterproofing solutions including chemical-based, membrane-based, and cementitious waterproofing, tailored to your specific requirements and budget.',
    price: 8999,
    duration: '1-2 days',
    features: [
      'Surface cleaning and preparation',
      'Crack repair and filling',
      'Premium waterproofing membrane application',
      'Protective top coating',
      '5-year waterproofing warranty',
      'Post-service inspection',
    ],
    category: 'waterproofing' as const,
    active: true,
  },
  {
    slug: 'bathroom-waterproofing',
    name: 'Bathroom Waterproofing',
    shortDescription: 'Prevent leaks and seepage with professional bathroom waterproofing',
    fullDescription: 'Protect your bathroom from water damage and prevent costly repairs with our specialized bathroom waterproofing service. We provide complete waterproofing for floors, walls, and wet areas using advanced waterproofing compounds that prevent moisture penetration. Our service includes proper slope correction, drain sealing, and application of multiple waterproofing layers. Ideal for new constructions, renovations, or fixing existing leakage problems.',
    price: 5999,
    duration: '1-2 days',
    features: [
      'Floor and wall waterproofing',
      'Drain and pipe sealing',
      'Anti-fungal treatment',
      'Tile-compatible waterproofing',
      '3-year warranty',
      'Leak testing after completion',
    ],
    category: 'waterproofing' as const,
    active: true,
  },
  {
    slug: 'deep-cleaning-sanitization',
    name: 'Deep Cleaning & Sanitization',
    shortDescription: 'Professional deep cleaning with hospital-grade disinfectants',
    fullDescription: 'Our comprehensive deep cleaning and sanitization service provides thorough cleaning of your entire property using professional-grade equipment and hospital-grade disinfectants. Perfect for homes, offices, and commercial spaces, our service covers all areas including hard-to-reach spots, kitchen deep cleaning, bathroom sanitization, floor scrubbing, and surface disinfection. We use eco-friendly products that are effective against bacteria, viruses, and germs while being safe for occupants.',
    price: 2999,
    duration: '4-6 hours',
    features: [
      'Complete property deep cleaning',
      'Hospital-grade disinfection',
      'Kitchen and bathroom sanitization',
      'Floor scrubbing and polishing',
      'Window and fixture cleaning',
      'Eco-friendly cleaning products',
    ],
    category: 'cleaning' as const,
    active: true,
  },
  {
    slug: 'preventive-maintenance',
    name: 'Preventive Maintenance Package',
    shortDescription: 'Regular inspection and maintenance to prevent pest and water damage',
    fullDescription: 'Our preventive maintenance package offers regular inspections and treatments to keep your property pest-free and protected from water damage throughout the year. This comprehensive package includes quarterly pest control treatments, annual waterproofing inspection, seasonal deep cleaning, and priority emergency service. Save money in the long run by preventing problems before they occur. Ideal for homeowners and property managers who want peace of mind and consistent protection.',
    price: 12999,
    duration: 'Annual package',
    features: [
      'Quarterly pest control treatments',
      'Annual waterproofing inspection',
      'Semi-annual deep cleaning',
      'Priority emergency service',
      '20% discount on additional services',
      'Detailed maintenance reports',
    ],
    category: 'maintenance' as const,
    active: true,
  },
];

async function seedServices() {
  try {
    await connectMongo();
    console.log('Connected to MongoDB');

    // Clear existing services
    await ServiceModel.deleteMany({});
    console.log('Cleared existing services');

    // Insert new services
    const inserted = await ServiceModel.insertMany(services);
    console.log(`✅ Successfully seeded ${inserted.length} services`);

    inserted.forEach((service) => {
      console.log(`   - ${service.name} (₹${service.price})`);
    });

    process.exit(0);
  } catch (error) {
    console.error('Error seeding services:', error);
    process.exit(1);
  }
}

seedServices();

