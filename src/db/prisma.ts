import { OpenAI } from "openai";

export const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY! });

export async function generateInsight(events: any[], aggregates: any) {
  const prompt = `
Você é um analista de dados. Gere um resumo em português:
- Eventos nas últimas 24h: ${events.length}
- Agregados: ${JSON.stringify(aggregates)}
`;

  const resp = await client.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [{ role: "user", content: prompt }],
  });

  return resp.choices[0].message.content;
}
