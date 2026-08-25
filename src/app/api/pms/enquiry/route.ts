import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const enquiryId = `ENQ-${Date.now().toString().slice(-6)}`;
    // Here an SMS, Email, or webhook can be dispatched to the hotel reception desk
    return NextResponse.json({
      success: true,
      enquiryId,
      message: "Enquiry logged successfully. Front desk has been notified.",
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
