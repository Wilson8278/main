export type BookingStatus = 'Pending' | 'Upcoming' | 'Past';

export interface Booking {
  id: string;
  initials: string;
  avatarBg?: string;
  avatarFg?: string;
  name: string;
  datetime: string; // e.g. "Thu, 24 Jul · 4:00 – 5:30 PM"
  subject: string;
  mode: string; // "Online" | "Home visit"
  price: string; // e.g. "RM 90"
  status: BookingStatus;
}
