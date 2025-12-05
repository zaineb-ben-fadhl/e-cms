import express from "express";
import News from "../models/News.js";
import auth from "../middleware/auth.js";

const router = express.Router();

// Public : liste des news
router.get("/", async (req, res) => {
  try {
    const items = await News.find().sort({ publishedAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
});

// Public : détail
router.get("/:id", async (req, res) => {
  try {
    const item = await News.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Actu non trouvée" });
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
});

// Admin : créer
router.post("/", auth, async (req, res) => {
  try {
    const { siteId, title, excerpt, content, publishedAt } = req.body;
    const item = await News.create({
      siteId,
      title,
      excerpt,
      content,
      publishedAt: publishedAt || new Date()
    });
    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
});

export default router;
