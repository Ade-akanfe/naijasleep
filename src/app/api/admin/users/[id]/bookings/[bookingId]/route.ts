import { NextResponse } from "next/server";
import { getAdminPaymentContext } from "@/utils/payments/profile";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string; bookingId: string }> },
) {
  try {
    const context = await getAdminPaymentContext();
    if (!context.ok) {
      return NextResponse.json(
        { error: context.error },
        { status: context.status },
      );
    }

    const { id: userId, bookingId } = await params;
    const body = await req.json();
    if (typeof body?.completed !== "boolean") {
      return NextResponse.json(
        { error: "A completed status is required" },
        { status: 400 },
      );
    }

    const { data: profile, error: profileError } = await context.supabase
      .from("profiles")
      .select("id")
      .eq("id", userId)
      .eq("profile_country", "NGN")
      .maybeSingle();
    if (profileError) {
      console.error("Failed to verify booking profile:", profileError);
      return NextResponse.json(
        { error: "Failed to verify booking profile" },
        { status: 500 },
      );
    }
    if (!profile) {
      return NextResponse.json(
        { error: "NGN user profile not found" },
        { status: 404 },
      );
    }

    const { data: booking, error: bookingError } = await context.supabase
      .from("calendar_slots")
      .update({ completed: body.completed })
      .eq("id", bookingId)
      .eq("booked_by", userId)
      .select("id,completed")
      .maybeSingle();

    if (bookingError) {
      console.error("Failed to update booking completion:", bookingError);
      return NextResponse.json(
        { error: "Failed to update booking completion" },
        { status: 500 },
      );
    }
    if (!booking) {
      return NextResponse.json(
        { error: "Booking not found for this user" },
        { status: 404 },
      );
    }

    return NextResponse.json({ booking });
  } catch (error) {
    console.error("Admin Booking Update Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
