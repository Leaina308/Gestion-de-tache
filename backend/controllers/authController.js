import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "../config/db.js";

const session = (id, nom) => ({
  nom,
  token: jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1d" }),
});

export const inscription = async (req, res) => {
  const nom = String(req.body?.nom ?? "").trim();
  const email = String(req.body?.email ?? "").trim().toLowerCase();
  const motDePasse = String(req.body?.mot_de_passe ?? "");

  if (!nom || !email || motDePasse.length < 8) {
    return res.status(400).json({ message: "Nom, e-mail et mot de passe (8 caractères minimum) requis" });
  }

  try {
    const hash = await bcrypt.hash(motDePasse, 10);
    const [r] = await db.execute(
      "INSERT INTO utilisateurs (nom, email, mot_de_passe) VALUES (?, ?, ?)",
      [nom, email, hash]
    );
    res.status(201).json(session(r.insertId, nom));
  } catch (e) {
    if (e.code === "ER_DUP_ENTRY") return res.status(409).json({ message: "Cet e-mail est déjà utilisé" });
    throw e;
  }
};

export const connexion = async (req, res) => {
  const email = String(req.body?.email ?? "").trim().toLowerCase();
  const motDePasse = String(req.body?.mot_de_passe ?? "");

  const [[u]] = await db.execute("SELECT * FROM utilisateurs WHERE email = ?", [email]);
  if (!u || !(await bcrypt.compare(motDePasse, u.mot_de_passe))) {
    return res.status(401).json({ message: "E-mail ou mot de passe incorrect" });
  }
  res.json(session(u.id, u.nom));
};