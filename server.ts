import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Proxy Google Sheets to avoid browser CORS policy issues
  app.get("/api/words-csv", async (req, res) => {
    try {
      const response = await fetch("https://docs.google.com/spreadsheets/d/1CRbm94UG6gPyysrm9um9FQyTWtiEdMgks2Zvvy7O-dU/export?format=csv&gid=0");
      if (!response.ok) {
        throw new Error(`Failed to fetch Google Sheet CSV: Status ${response.status}`);
      }
      const csvText = await response.text();
      res.setHeader("Content-Type", "text/plain; charset=utf-8");
      res.setHeader("Access-Control-Allow-Origin", "*");
      res.send(csvText);
    } catch (error: any) {
      console.error("Error proxying words CSV:", error);
      res.status(500).json({ error: error.message || "Internal server error" });
    }
  });

  // Vite integration middleware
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
