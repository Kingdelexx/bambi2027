"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Check,
  Download,
  LogOut,
  Search,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { GuestWish, RsvpSubmission } from "@/types/wedding";
import { WEDDING_INFO } from "@/lib/constants/wedding";

interface AdminDashboardClientProps {
  adminEmail: string;
  initialRsvps: RsvpSubmission[];
  initialWishes: GuestWish[];
}

export function AdminDashboardClient({
  adminEmail,
  initialRsvps,
  initialWishes,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [rsvps] = useState<RsvpSubmission[]>(initialRsvps);
  const [wishes, setWishes] = useState<GuestWish[]>(initialWishes);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "attending" | "declined"
  >("all");
  const [activeTab, setActiveTab] = useState<"rsvps" | "wishes">("rsvps");

  const stats = useMemo(() => {
    const total = rsvps.length;
    const confirmed = rsvps.filter((r) => r.attendance_status === "attending");
    const declined = rsvps.filter((r) => r.attendance_status === "declined");
    const expectedAttendees = confirmed.reduce(
      (sum, r) => sum + (r.guests_count || 1),
      0
    );
    return {
      total,
      confirmedCount: confirmed.length,
      declinedCount: declined.length,
      expectedAttendees,
    };
  }, [rsvps]);

  const filteredRsvps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rsvps.filter((item) => {
      const matchesStatus =
        statusFilter === "all" || item.attendance_status === statusFilter;
      const matchesQuery =
        q === "" ||
        item.full_name.toLowerCase().includes(q) ||
        item.phone.toLowerCase().includes(q) ||
        (item.message ?? "").toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [rsvps, searchQuery, statusFilter]);

  const handleExportCsv = () => {
    const headers = [
      "Full Name",
      "Phone",
      "Attendance",
      "Guests Count",
      "Message",
      "Submitted At",
    ];
    const escapeCell = (val: string | number | null) => {
      const str = String(val ?? "");
      return `"${str.replace(/"/g, '""')}"`;
    };
    const rows = filteredRsvps.map((r) =>
      [
        escapeCell(r.full_name),
        escapeCell(r.phone),
        escapeCell(r.attendance_status),
        escapeCell(r.guests_count),
        escapeCell(r.message),
        escapeCell(new Date(r.created_at).toISOString()),
      ].join(",")
    );

    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `bambi2027-rsvps-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleToggleWishApproval = async (wish: GuestWish) => {
    const supabase = createClient();
    const nextState = !wish.is_approved;
    const { error } = await supabase
      .from("guest_wishes")
      .update({ is_approved: nextState })
      .eq("id", wish.id);

    if (!error) {
      setWishes((prev) =>
        prev.map((w) =>
          w.id === wish.id ? { ...w, is_approved: nextState } : w
        )
      );
    }
  };

  const handleDeleteWish = async (id: string) => {
    const supabase = createClient();
    const { error } = await supabase.from("guest_wishes").delete().eq("id", id);
    if (!error) {
      setWishes((prev) => prev.filter((w) => w.id !== id));
    }
  };

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-[#F7EFE8] text-[#3D2525]">
      <header className="border-b border-[#D9A441]/30 bg-[#FFFDF7]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div>
            <span className="text-[10px] uppercase tracking-[0.32em] text-[#075C32]">
              {WEDDING_INFO.brand} Admin Dashboard
            </span>
            <h1 className="font-display text-2xl font-semibold text-[#781A3A]">
              Bamidele &amp; Abiola
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden text-xs text-[#3D2525]/70 sm:inline">
              {adminEmail}
            </span>
            <Link
              href="/"
              className="text-xs uppercase tracking-[0.18em] text-[#3D2525]/75 hover:text-[#781A3A]"
            >
              View Site
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 border border-[#781A3A]/35 px-3.5 py-1.5 text-xs uppercase tracking-[0.18em] text-[#781A3A] transition-colors hover:bg-[#781A3A] hover:text-[#FFFDF7]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        {/* KPI Summary Cards */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="border border-[#D9A441]/35 bg-[#FFFDF7] p-5">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#3D2525]/65">
              Total Submissions
            </p>
            <p className="mt-2 font-display text-4xl font-semibold text-[#3D2525]">
              {stats.total}
            </p>
          </div>
          <div className="border border-[#D9A441]/35 bg-[#FFFDF7] p-5">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#075C32]">
              Confirmed Attending
            </p>
            <p className="mt-2 font-display text-4xl font-semibold text-[#075C32]">
              {stats.confirmedCount}
            </p>
          </div>
          <div className="border border-[#D9A441]/35 bg-[#FFFDF7] p-5">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#C81724]">
              Declined
            </p>
            <p className="mt-2 font-display text-4xl font-semibold text-[#C81724]">
              {stats.declinedCount}
            </p>
          </div>
          <div className="border border-[#D9A441]/35 bg-[#FFFDF7] p-5">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#781A3A]">
              Expected Attendees
            </p>
            <p className="mt-2 font-display text-4xl font-semibold text-[#781A3A]">
              {stats.expectedAttendees}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-8 flex items-center gap-4 border-b border-[#D9A441]/30">
          <button
            type="button"
            onClick={() => setActiveTab("rsvps")}
            className={`border-b-2 pb-3 text-xs font-medium uppercase tracking-[0.22em] transition-colors ${
              activeTab === "rsvps"
                ? "border-[#781A3A] text-[#781A3A]"
                : "border-transparent text-[#3D2525]/60 hover:text-[#3D2525]"
            }`}
          >
            Guest List ({rsvps.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("wishes")}
            className={`border-b-2 pb-3 text-xs font-medium uppercase tracking-[0.22em] transition-colors ${
              activeTab === "wishes"
                ? "border-[#781A3A] text-[#781A3A]"
                : "border-transparent text-[#3D2525]/60 hover:text-[#3D2525]"
            }`}
          >
            Guest Wishes ({wishes.length})
          </button>
        </div>

        {activeTab === "rsvps" ? (
          <section className="mt-6">
            {/* Search, Filter & Export */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex flex-1 flex-wrap items-center gap-3">
                <div className="relative flex-1 min-w-[220px]">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#3D2525]/45" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search guest name, phone, or note..."
                    className="w-full border border-[#3D2525]/25 bg-[#FFFDF7] py-2.5 pl-9 pr-4 text-sm focus:border-[#781A3A] focus:outline-none"
                  />
                </div>

                <select
                  aria-label="Filter by attendance status"
                  value={statusFilter}
                  onChange={(e) =>
                    setStatusFilter(
                      e.target.value as "all" | "attending" | "declined"
                    )
                  }
                  className="border border-[#3D2525]/25 bg-[#FFFDF7] px-3.5 py-2.5 text-sm focus:border-[#781A3A] focus:outline-none"
                >
                  <option value="all">All Responses</option>
                  <option value="attending">Attending</option>
                  <option value="declined">Declined</option>
                </select>
              </div>

              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center justify-center gap-2 border border-[#075C32] bg-[#075C32] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.2em] text-[#FFFDF7] transition-colors hover:bg-[#054626]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Export CSV</span>
              </button>
            </div>

            {/* Guest List Table */}
            <div className="mt-6 overflow-x-auto border border-[#D9A441]/30 bg-[#FFFDF7]">
              {filteredRsvps.length === 0 ? (
                <div className="flex flex-col items-center justify-center p-12 text-center text-[#3D2525]/65">
                  <Users className="h-8 w-8 text-[#D9A441]" />
                  <p className="mt-3 text-sm">No matching RSVP records found.</p>
                </div>
              ) : (
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-[#D9A441]/25 bg-[#F7EFE8]/70 text-[10px] uppercase tracking-[0.22em] text-[#3D2525]/70">
                    <tr>
                      <th className="px-4 py-3.5">Guest Name</th>
                      <th className="px-4 py-3.5">Phone</th>
                      <th className="px-4 py-3.5">Status</th>
                      <th className="px-4 py-3.5">Guests</th>
                      <th className="px-4 py-3.5">Message</th>
                      <th className="px-4 py-3.5">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#D9A441]/20">
                    {filteredRsvps.map((rsvp) => (
                      <tr key={rsvp.id} className="hover:bg-[#F7EFE8]/35">
                        <td className="px-4 py-3.5 font-medium text-[#3D2525]">
                          {rsvp.full_name}
                        </td>
                        <td className="px-4 py-3.5 text-[#3D2525]/80">
                          {rsvp.phone}
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`inline-block px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.16em] ${
                              rsvp.attendance_status === "attending"
                                ? "bg-[#075C32]/12 text-[#075C32]"
                                : "bg-[#C81724]/12 text-[#C81724]"
                            }`}
                          >
                            {rsvp.attendance_status}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 tabular-nums">
                          {rsvp.attendance_status === "attending"
                            ? rsvp.guests_count
                            : "—"}
                        </td>
                        <td className="max-w-xs px-4 py-3.5 text-xs text-[#3D2525]/80">
                          {rsvp.message || "—"}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5 text-xs text-[#3D2525]/60">
                          {new Date(rsvp.created_at).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </section>
        ) : (
          <section className="mt-6 space-y-4">
            {wishes.length === 0 ? (
              <div className="border border-[#D9A441]/30 bg-[#FFFDF7] p-10 text-center text-sm text-[#3D2525]/65">
                No guest wishes submitted yet.
              </div>
            ) : (
              wishes.map((wish) => (
                <div
                  key={wish.id}
                  className="flex flex-col justify-between gap-4 border border-[#D9A441]/30 bg-[#FFFDF7] p-5 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-medium text-[#781A3A]">
                        {wish.author_name}
                      </span>
                      <span
                        className={`px-2 py-0.5 text-[10px] uppercase tracking-[0.16em] ${
                          wish.is_approved
                            ? "bg-[#075C32]/12 text-[#075C32]"
                            : "bg-[#D9A441]/20 text-[#3D2525]"
                        }`}
                      >
                        {wish.is_approved ? "Approved" : "Pending"}
                      </span>
                    </div>
                    <p className="mt-2 font-display text-lg italic text-[#3D2525]">
                      &ldquo;{wish.message}&rdquo;
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleToggleWishApproval(wish)}
                      className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs uppercase tracking-[0.16em] ${
                        wish.is_approved
                          ? "border-[#3D2525]/30 text-[#3D2525]"
                          : "border-[#075C32] bg-[#075C32] text-[#FFFDF7]"
                      }`}
                    >
                      {wish.is_approved ? (
                        <>
                          <X className="h-3.5 w-3.5" />
                          <span>Hide</span>
                        </>
                      ) : (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Approve</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteWish(wish.id)}
                      aria-label="Delete wish"
                      className="border border-[#C81724]/30 p-2 text-[#C81724] hover:bg-[#C81724] hover:text-white"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </section>
        )}
      </main>
    </div>
  );
}
