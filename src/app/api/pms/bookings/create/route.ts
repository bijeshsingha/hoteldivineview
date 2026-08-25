import { NextResponse } from "next/server";
import { createPMSBooking } from "@/lib/pms-client";
import { saveBookingToStore } from "@/lib/booking-store";

export async function POST(req: Request) {
  try {
    const payload = await req.json();
    const result = await createPMSBooking(payload);
    
    // Save to server-side store for lookup synchronization
    saveBookingToStore(result, payload);

    return NextResponse.json({
      success: true,
      message: "Reservation confirmed and posted to PMS successfully",
      pmsBooking: result,
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
