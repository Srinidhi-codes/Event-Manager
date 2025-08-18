import { create } from "zustand";
import { persist } from "zustand/middleware";

type Event = {
  id: number;
  name: string;
  date: string;
};

type EventStore = {
  events: Event[];
  addEvent: (name: string, date: string) => void;
  deleteEvent: (id: number) => void;
};

export const useEventStore = create<EventStore>()(
  persist(
    (set) => ({
      events: [],
      addEvent: (name, date) =>
        set((state) => ({
          events: [...state.events, { id: Date.now(), name, date }],
        })),
      deleteEvent: (id) =>
        set((state) => ({
          events: state.events.filter((event) => event.id !== id),
        })),
    }),
    { name: "event-storage" } // key in localStorage
  )
);
