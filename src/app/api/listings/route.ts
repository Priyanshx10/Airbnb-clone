import { NextRequest, NextResponse } from 'next/server';
import { timingSafeEqual } from 'node:crypto';
import { Prisma } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import { createListingSchema } from '@/lib/validations/listing';

export const dynamic = 'force-dynamic';

function hasValidWriteKey(request: NextRequest) {
  const configuredKey = process.env.LISTING_WRITE_API_KEY;
  const suppliedKey = request.headers.get('x-api-key');

  if (!configuredKey || !suppliedKey) return false;

  const expected = Buffer.from(configuredKey);
  const actual = Buffer.from(suppliedKey);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const destination = params.get('destination')?.trim();
  const guests = Number(params.get('guests') || 0);
  const minPrice = Number(params.get('minPrice') || 0);
  const maxPrice = Number(params.get('maxPrice') || 0);
  const page = Math.max(1, Number(params.get('page') || 1));
  const limit = Math.min(50, Math.max(1, Number(params.get('limit') || 12)));

  if (
    !Number.isInteger(page) ||
    !Number.isInteger(limit) ||
    !Number.isFinite(guests) ||
    !Number.isFinite(minPrice) ||
    !Number.isFinite(maxPrice) ||
    guests < 0 ||
    minPrice < 0 ||
    maxPrice < 0 ||
    (maxPrice > 0 && minPrice > maxPrice)
  ) {
    return NextResponse.json({ error: 'Invalid search filters.' }, { status: 400 });
  }

  const where: Prisma.ListingWhereInput = {
    status: 'ACTIVE',
    ...(guests > 0 ? { maxGuests: { gte: guests } } : {}),
    ...(minPrice > 0 || maxPrice > 0
      ? {
          pricePerNight: {
            ...(minPrice > 0 ? { gte: minPrice } : {}),
            ...(maxPrice > 0 ? { lte: maxPrice } : {}),
          },
        }
      : {}),
    ...(destination
      ? {
          OR: [
            { city: { contains: destination, mode: 'insensitive' } },
            { country: { contains: destination, mode: 'insensitive' } },
            { title: { contains: destination, mode: 'insensitive' } },
          ],
        }
      : {}),
  };

  try {
    const [listings, total] = await prisma.$transaction([
      prisma.listing.findMany({
        where,
        include: {
          images: { orderBy: { position: 'asc' } },
          _count: { select: { reviews: true } },
        },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.listing.count({ where }),
    ]);

    return NextResponse.json({
      data: listings,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Listing search failed:', error);
    return NextResponse.json({ error: 'Unable to fetch listings.' }, { status: 503 });
  }
}

export async function POST(request: NextRequest) {
  if (!hasValidWriteKey(request)) {
    return NextResponse.json(
      { error: 'A valid server-side listing write API key is required.' },
      { status: process.env.LISTING_WRITE_API_KEY ? 401 : 503 },
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = createListingSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Invalid listing data.', details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  try {
    const { images, ...listingData } = parsed.data;
    const listing = await prisma.listing.create({
      data: {
        ...listingData,
        images: {
          create: images.map((image, position) => ({ ...image, position })),
        },
      },
      include: { images: { orderBy: { position: 'asc' } } },
    });

    return NextResponse.json({ data: listing }, { status: 201 });
  } catch (error) {
    console.error('Listing creation failed:', error);
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2003') {
      return NextResponse.json({ error: 'The supplied hostId does not exist.' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Unable to create listing.' }, { status: 503 });
  }
}
