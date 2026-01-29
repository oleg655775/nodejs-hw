import express from "express";
import "dotenv/config";
import cors from "cors";
import pino from "pino-http";

const PORT = process.env.PORT ?? 3000;
const app = express();

app.use(express.json());
app.use(cors());
app.use(
  pino({
    level: "info",
    transport: {
      target: "pino-pretty",
      options: {
        colorize: true,
        translateTime: "HH:MM:ss",
        ignore: "pid,hostname",
        messageFormat: "{req.method} {req.url} {res.statusCode} - {responseTime}ms",
        hideObject: true,
      },
    },
  })
);

app.get("/notes", (req, res) => {
  res.status(200).json({ message: "Retrieved all notes" });
});

app.get("/notes/:noteId", (req, res) => {
  const { noteId } = req.params;
  res.status(200).json({ message: `Retrieved note with ID: ${noteId}` });
});

app.get("/test-error", (req, res, next) => {
  next(new Error("Simulated server error"));
});

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

/* eslint-disable no-unused-vars */
app.use((err, req, res, next) => {
  const isProd = process.env.NODE_ENV === "production";
  res.status(500).json({
    message: isProd ? "Oops, it's an error!" : err.message,
  });
});
/* eslint-enable no-unused-vars */

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
