import bcrypt from "bcryptjs";
import db from "../config/db.js";
import { unlink } from "fs/promises";

export const lireProfil = async (req, res) => {
  const [[u]] = await db.execute("SELECT nom, email, photo FROM utilisateurs WHERE id = ?", [req.utilisateurId]);
  if (!u) return res.status(404).json({ message: "Compte introuvable" });
  res.json(u);
};

export const modifierNom = async (req, res) => {
  const nom = String(req.body?.nom ?? "").trim();
  if (!nom || nom.length > 100) return res.status(400).json({ message: "Nom invalide" });

  await db.execute("UPDATE utilisateurs SET nom = ? WHERE id = ?", [nom, req.utilisateurId]);
  res.json({ nom });
};

export const modifierMotDePasse = async (req, res) => {
  const ancien = String(req.body?.ancien ?? "");
  const nouveau = String(req.body?.nouveau ?? "");
  if (nouveau.length < 8) return res.status(400).json({ message: "8 caractères minimum" });

  const [[u]] = await db.execute("SELECT mot_de_passe FROM utilisateurs WHERE id = ?", [req.utilisateurId]);
  if (!u || !(await bcrypt.compare(ancien, u.mot_de_passe))) {
    return res.status(400).json({ message: "Ancien mot de passe incorrect" });
  }

  const hash = await bcrypt.hash(nouveau, 10);
  await db.execute("UPDATE utilisateurs SET mot_de_passe = ? WHERE id = ?", [hash, req.utilisateurId]);
  res.json({ message: "Mot de passe modifié" });
};

export const modifierPhoto = async (req, res) => {
  if (!req.file) return res.status(400).json({ message: "Choisissez une image JPG, PNG ou WEBP" });

  const [[u]] = await db.execute("SELECT photo FROM utilisateurs WHERE id = ?", [req.utilisateurId]);
  await db.execute("UPDATE utilisateurs SET photo = ? WHERE id = ?", [req.file.filename, req.utilisateurId]);
  if (u?.photo) await unlink(`uploads/${u.photo}`).catch(() => {}); // supprime l'ancienne

  res.json({ photo: req.file.filename });
};