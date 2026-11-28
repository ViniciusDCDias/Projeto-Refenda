import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { regConsumo, listConsumo } from "../controllers/consumo.controller.js";

const router = Router()

router.post("/",authMiddleware,regConsumo)
router.get("/",authMiddleware,listConsumo)

export default router;