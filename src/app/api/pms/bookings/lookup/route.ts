import { NextResponse } from "next/server";
import { findBookingInStore } from "@/lib/booking-store";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("query") || searchParams.get("key") || "";
  const phone = searchParams.get("phone") || searchParams.get("mobile") || "";

  if (!query && !phone) {
    return NextResponse.json(
      { success: false, error: "Please provide a Booking Reference ID or Mobile Number" },
      { status: 400 }
    );
  }

  const booking = findBookingInStore(query, phone);

  if (booking) {
    return NextResponse.json({
      success: true,
      booking,
    });
  }

  return NextResponse.json(
    {
      success: false,
      error: `No active reservation found for "${query || phone}". Please check your Reference ID or contact front desk.`,
    },
    { status: 404 }
  );
}
