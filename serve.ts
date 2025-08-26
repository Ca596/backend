import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.routes";
import eventRoutes from "./routes/event.routes";

dotenv.config();

const app = express();
const server = http.createServer(app);

// Configuração do WebSocket
const io = new Server(server, {
  cors: {
    origin: "*", // ⚠️ depois trocar para o domínio do frontend
    methods: ["GET", "POST"],
  },
});

// Middleware global
app.use(cors());
app.use(helmet());
app.use(express.json());

// Rotas
app.use("/auth", authRoutes);
app.use("/events", eventRoutes);

// Listener WebSocket
io.on("connection", (socket) => {
  console.log("Cliente conectado:", socket.id);

  socket.on("disconnect", () => {
    console.log("Cliente desconectado:", socket.id);
  });
});

// Exporta para usar no event.service
export { io };

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});
