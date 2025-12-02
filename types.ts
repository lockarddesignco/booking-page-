export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface CalendarSlot {
  time: string;
  available: boolean;
}

export interface BookingDetails {
  date: Date | null;
  slot: string | null;
  name: string;
  email: string;
  projectType: string;
  description: string;
}

export enum PageView {
  HOME = 'HOME',
  BOOKING = 'BOOKING',
  AI_LAB = 'AI_LAB'
}