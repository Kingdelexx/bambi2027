import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { AttendanceStatus } from "@/types/wedding";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const fullName = typeof body.full_name === "string" ? body.full_name.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const attendanceStatus = body.attendance_status as AttendanceStatus;
    const rawGuests = Number(body.guests_count);
    const message =
      typeof body.message === "string" && body.message.trim().length > 0
        ? body.message.trim().slice(0, 600)
        : null;

    if (fullName.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full name (at least 2 characters)." },
        { status: 400 }
      );
    }

    const digitsOnly = phone.replace(/[^0-9]/g, "");
    if (digitsOnly.length < 7) {
      return NextResponse.json(
        { error: "Please enter a valid phone number." },
        { status: 400 }
      );
    }

    if (attendanceStatus !== "attending" && attendanceStatus !== "declined") {
      return NextResponse.json(
        { error: "Please select your attendance confirmation." },
        { status: 400 }
      );
    }

    const guestsCount =
      attendanceStatus === "declined"
        ? 1
        : Number.isFinite(rawGuests)
        ? Math.min(20, Math.max(1, Math.floor(rawGuests)))
        : 1;

    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return NextResponse.json(
        {
          error:
            "Database connection is not configured yet. Please configure Supabase environment variables.",
        },
        { status: 503 }
      );
    }

    const { error } = await supabase.from("rsvps").insert({
      full_name: fullName,
      phone,
      guests_count: guestsCount,
      attendance_status: attendanceStatus,
      message,
    });

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          {
            error:
              "An RSVP with this phone number has already been recorded. Thank you!",
          },
          { status: 409 }
        );
      }

      return NextResponse.json(
        { error: "Unable to save your RSVP right now. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Your RSVP has been received with gratitude." },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
