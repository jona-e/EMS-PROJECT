import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health API
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Optional AI HR & Payroll Insights Endpoint using Gemini
  app.post("/api/ai-hr-summary", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(400).json({ 
          error: "GEMINI_API_KEY is missing in environment variables." 
        });
      }

      const { employees, attendance, payrollTotal } = req.body;
      const ai = new GoogleGenAI({ apiKey });

      const prompt = `You are the Chief HR & Payroll Auditor for Triple J Enterprises and MD IT SOLUTIONS.
Review the following metrics and summarize in 3 key bullet points:
- Total Employees: ${employees?.length || 0}
- Total Attendance Logs: ${attendance?.length || 0}
- Projected Total Payroll: ₱${payrollTotal || 0}

Provide a short, professional executive summary with statutory compliance reassurance for SSS, PhilHealth, Pag-IBIG, and BIR tax withholdings.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
      });

      res.json({ summary: response.text });
    } catch (error: any) {
      console.error("AI Summary error:", error);
      res.status(500).json({ error: error.message || "Failed to generate AI HR summary." });
    }
  });

  // Vite middleware for development vs static serve for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
