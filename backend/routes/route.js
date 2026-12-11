import { Router } from "express";
import auth from "../middleware/auth.js";   
import { listerTaches, ajouterTache, modifierTache, supprimerTache } from "../controllers/tacheController.js";

const router = Router();
router.use(auth);

router.get("/", listerTaches);
router.post("/", ajouterTache);
router.put("/:id", modifierTache);
router.delete("/:id", supprimerTache);

export default router;