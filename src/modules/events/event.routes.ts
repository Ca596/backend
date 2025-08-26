import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware";
import * as eventService from "../services/event.service";
import { openai } from "../config/openai";

const router = Router();

// Protege todas as rotas com JWT
router.use(authMiddleware);

// Criar evento via webhook
router.post("/webhook/event", async (req, res) => {
  try {
    const event = await eventService.createEvent(req.body);
    res.json(event);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

// Buscar todos eventos brutos
router.get("/", async (req, res) => {
  const events = await eventService.getAllEvents();
  res.json(events);
});

// Buscar dados agregados
router.get("/aggregated", async (req, res) => {
  const data = await eventService.getAggregatedData();
  res.json(data);
});

// Gerar insights com OpenAI
router.get("/insights", async (req, res) => {
  try {
    const data = await eventService.getAggregatedData();

    const prompt = `
      Gere um resumo dos eventos do sistema:
      - Total de eventos: ${data.totalEventos}
      - Total de compras: ${data.totalCompras}
      - Ticket médio: ${data.ticketMedio.toFixed(2)}
      - Top 3 usuários: ${data.topUsuarios.join(", ")}

      Escreva em um tom simples e direto.
    `;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

    const insight =
      response.choices[0]?.message?.content ||
      "Não foi possível gerar insights agora.";

    res.json({ insight, data });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;

