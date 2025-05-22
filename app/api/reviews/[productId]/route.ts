// app/api/reviews/[productId]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Review from '@/models/Review';

export const GET = async (
  req: NextRequest,
  { params }: { params: { productId: string } }
) => {
  await connectDB();
  const { productId } = await params;

  const reviews = await Review.find({ product_id: productId });

  return NextResponse.json({ data: reviews, message: "All reviews retrieved." });
};
