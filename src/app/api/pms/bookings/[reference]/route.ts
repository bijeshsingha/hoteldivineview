import { NextResponse } from "next/server";
import { findBookingInStore } from "@/lib/booking-store";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ reference: string }> }
) {
  const { reference } = await params;
  const booking = findBookingInStore(reference);

  if (booking) {
    return NextResponse.json({
      success: true,
      booking,
    });
  }

  return NextResponse.json(
    {
      success: false,
      error: `Booking "${reference}" not found in server records.`,
    },
    { status: 404 }
  );
}
