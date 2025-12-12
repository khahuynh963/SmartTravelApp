import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { User } from '../models/User';
import { Place } from '../models/Place';
import { hashPassword } from '../utils/auth';
import logger from '../utils/logger';

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/smart_travel');
    logger.info('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Place.deleteMany({});
    logger.info('Cleared existing data');

    // Create admin user
    const adminPassword = await hashPassword('admin123');
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@smarttravel.com',
      password: adminPassword,
      role: 'admin',
      isVerified: true,
    });

    // Create sample users
    const userPassword = await hashPassword('user123');
    await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: userPassword,
      role: 'user',
      isVerified: true,
      preferences: {
        categories: ['sight', 'restaurant'],
        budget: 'medium',
        travelStyle: 'adventure',
      },
    });

    await User.create({
      name: 'Driver Mike',
      email: 'driver@example.com',
      password: userPassword,
      role: 'driver',
      phone: '+84901234567',
      isVerified: true,
    });

    logger.info('Created users');

    // Create sample places (Ho Chi Minh City)
    const places = [
      {
        name: 'Nhà thờ Đức Bà',
        slug: 'nha-tho-duc-ba',
        description: 'Iconic Notre-Dame Cathedral in the heart of Saigon',
        category: 'sight',
        location: {
          type: 'Point',
          coordinates: [106.69900, 10.77980],
          address: '01 Công xã Paris, Bến Nghé, Quận 1',
          city: 'Ho Chi Minh City',
          country: 'Vietnam',
        },
        avgRating: 4.5,
        totalReviews: 1250,
        photos: ['https://via.placeholder.com/800x600?text=Notre+Dame'],
        tags: ['church', 'landmark', 'photography'],
        status: 'approved',
        createdBy: admin._id,
        metadata: {
          openingHours: '8:00 AM - 5:00 PM',
          priceRange: 'Free',
        },
      },
      {
        name: 'Bưu điện Trung tâm Sài Gòn',
        slug: 'buu-dien-trung-tam-sai-gon',
        description: 'Historic French colonial post office',
        category: 'sight',
        location: {
          type: 'Point',
          coordinates: [106.70004, 10.77983],
          address: '02 Công xã Paris, Bến Nghé, Quận 1',
          city: 'Ho Chi Minh City',
          country: 'Vietnam',
        },
        avgRating: 4.6,
        totalReviews: 2100,
        photos: ['https://via.placeholder.com/800x600?text=Post+Office'],
        tags: ['architecture', 'history', 'landmark'],
        status: 'approved',
        createdBy: admin._id,
        metadata: {
          openingHours: '7:00 AM - 7:00 PM',
          priceRange: 'Free',
        },
      },
      {
        name: 'Chợ Bến Thành',
        slug: 'cho-ben-thanh',
        description: 'Famous central market with local food and souvenirs',
        category: 'shopping',
        location: {
          type: 'Point',
          coordinates: [106.69767, 10.77245],
          address: 'Lê Lợi, Phường Bến Thành, Quận 1',
          city: 'Ho Chi Minh City',
          country: 'Vietnam',
        },
        avgRating: 4.2,
        totalReviews: 3500,
        photos: ['https://via.placeholder.com/800x600?text=Ben+Thanh+Market'],
        tags: ['market', 'shopping', 'food', 'culture'],
        status: 'approved',
        createdBy: admin._id,
        metadata: {
          openingHours: '6:00 AM - 6:00 PM',
          priceRange: '$$',
        },
      },
      {
        name: 'Dinh Độc Lập',
        slug: 'dinh-doc-lap',
        description: 'Independence Palace - Historic landmark and museum',
        category: 'sight',
        location: {
          type: 'Point',
          coordinates: [106.69580, 10.77691],
          address: '135 Nam Kỳ Khởi Nghĩa, Quận 1',
          city: 'Ho Chi Minh City',
          country: 'Vietnam',
        },
        avgRating: 4.4,
        totalReviews: 1800,
        photos: ['https://via.placeholder.com/800x600?text=Independence+Palace'],
        tags: ['museum', 'history', 'architecture'],
        status: 'approved',
        createdBy: admin._id,
        metadata: {
          openingHours: '7:30 AM - 11:00 AM, 1:00 PM - 4:00 PM',
          priceRange: '40,000 VND',
        },
      },
      {
        name: 'Phố đi bộ Nguyễn Huệ',
        slug: 'pho-di-bo-nguyen-hue',
        description: 'Vibrant pedestrian street with events and performances',
        category: 'entertainment',
        location: {
          type: 'Point',
          coordinates: [106.70511, 10.77460],
          address: 'Nguyễn Huệ, Quận 1',
          city: 'Ho Chi Minh City',
          country: 'Vietnam',
        },
        avgRating: 4.7,
        totalReviews: 2800,
        photos: ['https://via.placeholder.com/800x600?text=Nguyen+Hue+Walking+Street'],
        tags: ['walking', 'nightlife', 'entertainment'],
        status: 'approved',
        createdBy: admin._id,
        metadata: {
          openingHours: 'Open 24/7',
          priceRange: 'Free',
        },
      },
    ];

    await Place.insertMany(places);
    logger.info('Created sample places');

    logger.info('✅ Seed data completed successfully');
    logger.info('\nTest credentials:');
    logger.info('Admin: admin@smarttravel.com / admin123');
    logger.info('User: john@example.com / user123');
    logger.info('Driver: driver@example.com / user123');

    process.exit(0);
  } catch (error) {
    logger.error('Seed error:', error);
    process.exit(1);
  }
};

seedData();
