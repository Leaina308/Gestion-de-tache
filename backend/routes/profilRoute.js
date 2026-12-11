import { Router } from "express";
import auth from "../middleware/auth.js";
import limiteur from "../middleware/limiteur.js";
import upload from "../middleware/upload.js";
import {
  lireProfil,
  modifierNom,
  modifierMotDePasse,
  modifierPhoto,
} from "../controllers/profilController.js";

const router = Router();
router.use(auth);

router.get("/", lireProfil);
router.put("/", modifierNom);
router.put("/mot-de-passe", limiteur, modifierMotDePasse);
router.put("/photo", upload, modifierPhoto);

export default router;