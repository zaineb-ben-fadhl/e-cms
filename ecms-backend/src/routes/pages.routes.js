import express from "express";
import Page from "../models/Page.js";
import auth from "../middleware/auth.js";

const router = express.Router();

// Public : récupérer une page par slug
router.get("/slug/:slug", async (req, res) => {
  try {
    const page = await Page.findOne({
      slug: req.params.slug,
      status: "published"
    });
    if (!page) return res.status(404).json({ message: "Page non trouvée" });
    res.json(page);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
});

// Admin : lister toutes les pages
router.get("/", auth, async (req, res) => {
  try {
    const pages = await Page.find().sort({ createdAt: -1 });
    res.json(pages);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
});

// Admin : créer une page
router.post("/", auth, async (req, res) => {
  try {
    const { siteId, title, slug, content, status } = req.body;
    const page = await Page.create({ siteId, title, slug, content, status });
    res.status(201).json(page);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
});

// Admin : mettre à jour
router.put("/:id", auth, async (req, res) => {
  try {
    const page = await Page.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    });
    if (!page) return res.status(404).json({ message: "Page non trouvée" });
    res.json(page);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
});

// Admin : supprimer
router.delete("/:id", auth, async (req, res) => {
  try {
    const page = await Page.findByIdAndDelete(req.params.id);
    if (!page) return res.status(404).json({ message: "Page non trouvée" });
    res.json({ message: "Page supprimée" });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
});

export default router;
