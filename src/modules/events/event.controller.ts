import { Request, Response } from "express";
import { EventService } from "./event.service";
import { io } from "../../serve";
import { generateInsight } from "../../config/openai";

export const EventController = {
  webhook: async (req: Request, res: Response) => {
    const event = await EventService.create(req.body);

    // Emite via WebSocket para dashboard
    io.emit("new_event", event);

    res.json({ success: true, event });
  },

  list: async (_req: Request, res: Response) => {
    const events = await EventService.getAll();
    res.json(events);
  },

  aggregates: async (_req: Request, res: Response) => {
    const data = await EventService.getAggregates();
    res.json(data);
  },

  insights: async (_req: Request, res: Response) => {
    const aggregates = await EventService.getAggregates();
    const events = await EventService.getAll();

    const insight = await generateInsight(events, aggregates);

    res.json({ insight });
  },
};
