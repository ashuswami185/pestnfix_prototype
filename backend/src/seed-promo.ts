import 'dotenv/config';
import { connectMongo } from './lib/mongo.js';
import { PromoCodeModel } from './models/PromoCode.js';

async function seedPromoCodes() {
  try {
    await connectMongo();
    console.log('Connected to MongoDB');

    // Check if promo codes already exist
    const existing = await PromoCodeModel.findOne({ code: 'FIRST20' });
    
    if (existing) {
      console.log('Promo codes already exist!');
      process.exit(0);
    }

    // Create default promo codes
    const promoCodes = [
      {
        code: 'FIRST20',
        description: '20% off for first-time customers',
        discountType: 'percentage',
        discountValue: 20,
        maxDiscountAmount: 1000,
        validFrom: new Date(),
        validUntil: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), // 90 days from now
        firstTimeOnly: true,
        isActive: true,
      },
      {
        code: 'SAVE500',
        description: 'Flat ₹500 off on orders above ₹2000',
        discountType: 'fixed',
        discountValue: 500,
        minOrderAmount: 2000,
        validFrom: new Date(),
        validUntil: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000), // 60 days from now
        usageLimit: 100,
        isActive: true,
      },
      {
        code: 'WELCOME10',
        description: '10% off on all services',
        discountType: 'percentage',
        discountValue: 10,
        maxDiscountAmount: 500,
        validFrom: new Date(),
        validUntil: new Date(Date.now() + 120 * 24 * 60 * 60 * 1000), // 120 days from now
        isActive: true,
      },
    ];

    await PromoCodeModel.insertMany(promoCodes);

    console.log('✅ Promo codes created successfully!');
    promoCodes.forEach(promo => {
      console.log(`- ${promo.code}: ${promo.description}`);
    });
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding promo codes:', error);
    process.exit(1);
  }
}

seedPromoCodes();

