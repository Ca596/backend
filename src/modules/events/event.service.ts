import { PrismaClient } from "@prisma/client";
import { io } from "../server";

const prisma = new PrismaClient();

export async function createEvent(data: any) {
  const event = await prisma.event.create({ data });

  // Emite para todos os clientes conectados
  io.emit("new_event", event);

  return event;
}

export async function getAllEvents() {
  return prisma.event.findMany({ orderBy: { timestamp: "desc" } });
}

export async function getAggregatedData() {
  const totalEventos = await prisma.event.count();
  const totalCompras = await prisma.event.count({ where: { type: "purchase" } });
  const media = await prisma.event.aggregate({
    _avg: { value: true },
  });

  const topUsuariosRaw = await prisma.event.groupBy({
    by: ["userId"],
    _count: { userId: true },
    orderBy: { _count: { userId: "desc" } },
    take: 3,
  });

  return {
    totalEventos,
    totalCompras,
    ticketMedio: media._avg.value || 0,
    topUsuarios: topUsuariosRaw.map((u) => u.userId),
  };
}
