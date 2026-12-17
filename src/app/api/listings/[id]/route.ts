import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET(
  _request: Request,
  { params }: { params: { id: string } },
) {
  try {
    const listing = await prisma.listing.findFirst({
      where: { id: params.id, status: 'ACTIVE' },
      include: {
        host: { select: { id: true, name: true, image: true } },
        images: { orderBy: { position: 'asc' } },
        reviews: {
          include: { user: { select: { id: true, name: true, image: true } } },
          orderBy: { createdAt: 'desc' },
          take: 20,
        },
        _count: { select: { reviews: true } },
      },
    });

    if (!listing) {
      return NextResponse.json({ error: 'Listing not found.' }, { status: 404 });
    }

    return NextResponse.json({ data: listing });
  } catch (error) {
    console.error('Listing detail lookup failed:', error);
    return NextResponse.json({ error: 'Unable to fetch listing.' }, { status: 503 });
  }
}
