import { Event } from "@prisma/client";

export type CreateEventDTO = Omit<Event, "id" | "timestamp"> & {
  timestamp?: Date; // opcional, se quiser forçar data
};
