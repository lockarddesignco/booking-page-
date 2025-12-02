import { CalendarSlot } from '../types';

const API_KEY = process.env.GOOGLE_CALENDAR_API_KEY;
const CALENDAR_ID = process.env.GOOGLE_CALENDAR_ID;

// Business hours configuration
const START_HOUR = 9;
const END_HOUR = 17;

export const getAvailability = async (date: Date): Promise<CalendarSlot[]> => {
  // If no API key/ID, return mock data with a slight delay to simulate network
  if (!API_KEY || !CALENDAR_ID) {
    console.warn("Google Calendar credentials missing. Using mock data.");
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(generateMockSlots(date));
      }, 600);
    });
  }

  try {
    const timeMin = new Date(date);
    timeMin.setHours(0, 0, 0, 0);
    const timeMax = new Date(date);
    timeMax.setHours(23, 59, 59, 999);

    const response = await fetch(`https://www.googleapis.com/calendar/v3/freeBusy?key=${API_KEY}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        timeMin: timeMin.toISOString(),
        timeMax: timeMax.toISOString(),
        items: [{ id: CALENDAR_ID }],
      }),
    });

    if (!response.ok) {
        // Fallback to mock on error
        console.error(`Calendar API Error: ${response.statusText}`);
        return generateMockSlots(date);
    }

    const data = await response.json();
    const busyEvents = data.calendars[CALENDAR_ID]?.busy || [];

    return calculateSlots(date, busyEvents);

  } catch (error) {
    console.error("Failed to fetch calendar availability:", error);
    return generateMockSlots(date);
  }
};

const calculateSlots = (date: Date, busyEvents: { start: string; end: string }[]): CalendarSlot[] => {
  const slots: CalendarSlot[] = [];
  
  for (let i = START_HOUR; i < END_HOUR; i++) {
    const slotStart = new Date(date);
    slotStart.setHours(i, 0, 0, 0);
    
    const slotEnd = new Date(slotStart);
    slotEnd.setHours(i + 1, 0, 0, 0);

    const isBusy = busyEvents.some((event) => {
      const busyStart = new Date(event.start);
      const busyEnd = new Date(event.end);
      
      // Check for overlap
      return (slotStart < busyEnd && slotEnd > busyStart);
    });

    slots.push({
      time: formatTime(i),
      available: !isBusy,
    });
  }
  
  return slots;
};

const formatTime = (hour: number): string => {
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const h = hour % 12 || 12;
  return `${h}:00 ${ampm}`;
};

const generateMockSlots = (date: Date): CalendarSlot[] => {
    const slots: CalendarSlot[] = [];
    for (let i = START_HOUR; i < END_HOUR; i++) {
        // Deterministic random based on date
        const seed = date.getDate() + date.getMonth() + i; 
        // 70% chance of being available
        const isAvailable = (seed % 10) > 2; 
        slots.push({
            time: formatTime(i),
            available: isAvailable
        });
    }
    return slots;
};