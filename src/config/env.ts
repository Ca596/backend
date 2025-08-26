import dotenv from "dotenv";

dotenv.config();

export const env = {
  PORT: process.env.PORT || 3000,
  DATABASE_URL: process.env.DATABASE_URL || "postgresql://user:pass@localhost:5432/mydb",
  JWT_SECRET: process.env.JWT_SECRET || "changeme", // use uma chave forte em prod
  OPENAI_API_KEY: process.env.OPENAI_API_KEY || "",
};


