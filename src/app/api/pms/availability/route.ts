import { NextResponse } from "next/server";
import { checkAvailability } from "@/lib/pms-client";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const result = await checkAvailability(body);
    return NextResponse.json(result);
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
