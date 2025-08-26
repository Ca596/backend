import { Router } from "express";
import { AuthService } from "../auth/auth.service";

const router = Router();

// Registro
router.post("/register", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await AuthService.register(email, password);
    res.json({ success: true, user });
  } catch (err: any) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await AuthService.login(email, password);
    res.json({ success: true, ...result });
  } catch (err: any) {
    res.status(401).json({ success: false, message: err.message });
  }
});

// Verifica token
router.get("/me", async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ success: false, message: "Token ausente" });

    const payload = AuthService.verifyToken(token);
    res.json({ success: true, payload });
  } catch (err: any) {
    res.status(401).json({ success: false, message: err.message });
  }
});

export default router;
