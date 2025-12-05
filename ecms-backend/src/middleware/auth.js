import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export default function auth(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    // --- Vérification header ---
    if (!authHeader) {
      return res.status(401).json({ message: "Aucun token fourni" });
    }

    if (!authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Format de token invalide" });
    }

    // --- Récupérer le token ---
    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({ message: "Token manquant" });
    }

    // --- Vérifier le token ---
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Ajout user décodé à la requête
    req.user = decoded;

    // Continuer la requête
    next();
  } catch (error) {
    console.error("❌ JWT Error:", error.message);
    return res.status(401).json({ message: "Token invalide ou expiré" });
  }
}
