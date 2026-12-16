export type AttendanceStatus = "attending" | "declined";

export interface RsvpSubmission {
  id: string;
  full_name: string;
  phone: string;
  guests_count: number;
  attendance_status: AttendanceStatus;
  message: string | null;
  created_at: string;
}

export interface RsvpFormPayload {
  full_name: string;
  phone: string;
  guests_count: number;
  attendance_status: AttendanceStatus;
  message?: string;
}

export interface GuestWish {
  id: string;
  author_name: string;
  message: string;
  is_approved: boolean;
  created_at: string;
}

export interface CouplePhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  objectPosition?: string;
  aspect?: "portrait" | "editorial";
}

export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}
