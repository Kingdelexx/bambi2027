import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";
import type { GuestWish, RsvpSubmission } from "@/types/wedding";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    redirect("/admin/login");
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const [{ data: rsvps }, { data: wishes }] = await Promise.all([
    supabase
      .from("rsvps")
      .select("id, full_name, phone, guests_count, attendance_status, message, created_at")
      .order("created_at", { ascending: false }),
    supabase
      .from("guest_wishes")
      .select("id, author_name, message, is_approved, created_at")
      .order("created_at", { ascending: false }),
  ]);

  return (
    <AdminDashboardClient
      adminEmail={user.email ?? "Couple Admin"}
      initialRsvps={(rsvps as RsvpSubmission[]) ?? []}
      initialWishes={(wishes as GuestWish[]) ?? []}
    />
  );
}
