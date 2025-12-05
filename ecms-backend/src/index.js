// src/index.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// Charger les variables d'environnement AVANT tout
dotenv.config();

// Connexion DB
import "./config/db.js";

import authRoutes from "./routes/auth.routes.js";
import pagesRoutes from "./routes/pages.routes.js";
import newsRoutes from "./routes/news.routes.js";
import eventsRoutes from "./routes/events.routes.js";
import projectsRoutes from "./routes/projects.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

// 🔍 Logger global pour voir toutes les requêtes dans le terminal
app.use((req, res, next) => {
  console.log("➡️", req.method, req.url);
  next();
});

app.get("/", (req, res) => {
  res.json({ message: "E-CMS API is running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/pages", pagesRoutes);
app.use("/api/news", newsRoutes);
app.use("/api/events", eventsRoutes);
app.use("/api/projects", projectsRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`API running on port ${PORT}`);
});
