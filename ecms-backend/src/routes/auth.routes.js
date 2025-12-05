import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import User from "../models/User.js";

dotenv.config();

const router = express.Router();

/**
 * Créer le premier admin (à utiliser une fois)
 * Ensuite tu peux commenter/supprimer cette route.
 */
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: "Nom, email et mot de passe sont obligatoires" });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email déjà utilisé" });
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashed,
      role: "admin",
    });

    return res
      .status(201)
      .json({ message: "Admin créé", userId: user._id.toString() });
  } catch (error) {
    console.error("❌ Erreur register:", error);
    return res
      .status(500)
      .json({ message: "Erreur serveur pendant l'inscription" });
  }
});

/**
 * Connexion admin
 */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Vérifier les champs
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email et mot de passe sont obligatoires" });
    }

    // 2. Chercher l'utilisateur
    const user = await User.findOne({ email });

    if (!user) {
      // Identifiants invalides -> 400
      return res.status(400).json({ message: "Identifiants invalides" });
    }

    // 3. Comparer le mot de passe
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Identifiants invalides" });
    }

    // 4. Vérifier la présence de la clé JWT
    if (!process.env.JWT_SECRET) {
      console.error("❌ JWT_SECRET manquant dans le .env");
      return res
        .status(500)
        .json({ message: "Configuration JWT manquante sur le serveur" });
    }

    // 5. Générer le token
    const token = jwt.sign(
      { userId: user._id.toString(), role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    // 6. Réponse OK
    return res.json({
      token,
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("❌ Erreur login:", error);
    return res
      .status(500)
      .json({ message: "Erreur serveur pendant la connexion" });
  }
});

export default router;
