import express from "express";
import Event from "../models/Event.js";
import auth from "../middleware/auth.js";

const router = express.Router();

// Public : liste des événements
router.get("/", async (req, res) => {
  try {
    const events = await Event.find().sort({ startDate: 1 });
    res.json(events);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
});

// Admin : créer
router.post("/", auth, async (req, res) => {
  try {
    const { siteId, title, description, location, startDate, endDate } = req.body;
    const event = await Event.create({
      siteId,
      title,
      description,
      location,
      startDate,
      endDate
    });
    res.status(201).json(event);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
});

export default router;
