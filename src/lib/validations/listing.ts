import { z } from 'zod';

export const createListingSchema = z.object({
  hostId: z.string().min(1),
  title: z.string().trim().min(5).max(120),
  description: z.string().trim().min(20).max(5000),
  country: z.string().trim().min(2).max(80),
  city: z.string().trim().min(2).max(100),
  address: z.string().trim().min(5).max(250),
  latitude: z.number().min(-90).max(90).optional(),
  longitude: z.number().min(-180).max(180).optional(),
  pricePerNight: z.number().positive().max(1000000),
  maxGuests: z.number().int().min(1).max(30),
  bedrooms: z.number().int().min(0).max(50).default(1),
  bathrooms: z.number().min(0.5).max(50).default(1),
  propertyType: z.enum(['HOUSE', 'APARTMENT', 'GUESTHOUSE', 'HOTEL', 'CABIN', 'OTHER']).default('OTHER'),
  status: z.enum(['DRAFT', 'ACTIVE', 'INACTIVE']).default('DRAFT'),
  images: z.array(z.object({
    url: z.string().url(),
    alt: z.string().max(200).optional(),
  })).max(30).default([]),
});

export type CreateListingInput = z.infer<typeof createListingSchema>;
