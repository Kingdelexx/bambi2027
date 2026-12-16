import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return NextResponse.json({ wishes: [] }, { status: 200 });
    }

    const { data, error } = await supabase
      .from("guest_wishes")
      .select("id, author_name, message, created_at")
      .eq("is_approved", true)
      .order("created_at", { ascending: false })
      .limit(24);

    if (error) {
      return NextResponse.json({ wishes: [] }, { status: 200 });
    }

    return NextResponse.json({ wishes: data ?? [] }, { status: 200 });
  } catch {
    return NextResponse.json({ wishes: [] }, { status: 200 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const authorName =
      typeof body.author_name === "string" ? body.author_name.trim() : "";
    const message =
      typeof body.message === "string" ? body.message.trim() : "";

    if (authorName.length < 2) {
      return NextResponse.json(
        { error: "Please enter your name." },
        { status: 400 }
      );
    }

    if (message.length < 3 || message.length > 600) {
      return NextResponse.json(
        { error: "Please enter a wish between 3 and 600 characters." },
        { status: 400 }
      );
    }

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

    const { error } = await supabase.from("guest_wishes").insert({
      author_name: authorName,
      message,
      is_approved: false,
    });

    if (error) {
      return NextResponse.json(
        { error: "Unable to submit your wish right now. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message:
          "Thank you for your warm wishes! Your message will appear once approved by the couple.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
