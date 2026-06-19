import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";

const contactAttempts = new Map<string, { count: number; resetAt: number }>();

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(160),
  company: z.string().trim().max(160).optional().default(""),
  message: z.string().trim().min(10).max(3000),
  website: z.string().max(0).optional().default(""),
  lang: z.enum(["ar", "en"]).default("ar"),
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // put application routes here
  // prefix all routes with /api

  // use storage to perform CRUD operations on the storage interface
  // e.g. storage.insertUser(user) or storage.getUserByUsername(username)

  app.post("/api/contact", async (req, res, next) => {
    try {
      const now = Date.now();
      const key = req.ip || "unknown";
      const current = contactAttempts.get(key);
      if (current && current.resetAt > now && current.count >= 5) {
        return res.status(429).json({ message: "Too many requests" });
      }
      contactAttempts.set(key, current && current.resetAt > now
        ? { ...current, count: current.count + 1 }
        : { count: 1, resetAt: now + 10 * 60 * 1000 });
      const data = contactSchema.parse(req.body);
      const apiKey = process.env.RESEND_API_KEY;
      const to = process.env.CONTACT_TO_EMAIL;
      const from = process.env.CONTACT_FROM_EMAIL || "Madar Website <onboarding@resend.dev>";
      if (!apiKey || !to) return res.status(503).json({ message: "Contact service is not configured" });
      const response = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" }, body: JSON.stringify({ from, to: [to], reply_to: data.email, subject: "New website inquiry", text: `Name: ${data.name}\nEmail: ${data.email}\nCompany: ${data.company || "—"}\nLanguage: ${data.lang}\n\n${data.message}` }) });
      if (!response.ok) throw new Error(`Email provider returned ${response.status}`);
      return res.status(202).json({ ok: true });
    } catch (error) {
      if (error instanceof z.ZodError) return res.status(400).json({ message: "Invalid form data" });
      return next(error);
    }
  });
  return httpServer;
}
