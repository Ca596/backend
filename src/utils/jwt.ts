import jwt from "jsonwebtoken";
import { env } from "../config/env";

const JWT_SECRET = env.JWT_SECRET;

/**
 * Gera um token JWT com payload customizado
 */
export function generateToken(payload: object, expiresIn: string | number = "1h") {
  return jwt.sign(payload, JWT_SECRET, { expiresIn });
}

/**
 * Verifica e decodifica um token JWT
 */
export function verifyToken<T = any>(token: string): T {
  try {
    return jwt.verify(token, JWT_SECRET) as T;
  } catch (error) {
    throw new Error("Token inválido ou expirado");
  }
}
