const jwt = require("jsonwebtoken");
const { promisify } = require("util");
const User = require("../user/userModel");

// Convertir jwt.verify en fonction async
const verifyAsync = promisify(jwt.verify);

// 🔒 Middleware obligatoire (token nécessaire)
exports.authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1]; // "Bearer TOKEN"
    if (!token) {
      return res.status(401).json({ message: "❌ Pas de token fourni" });
    }

    const jwtSecret = process.env.JWT_SECRET || "secret-key-change-in-production";
    const decoded = await verifyAsync(token, jwtSecret);

    // Vérifier si l'utilisateur existe
    const user = await User.findById(decoded.userId);
    if (!user) {
      return res.status(401).json({ message: "❌ Utilisateur introuvable" });
    }

    req.user = user; // On attache l'utilisateur à la requête
    next();
  } catch (err) {
    return res.status(403).json({ message: "❌ Token invalide ou expiré" });
  }
};

