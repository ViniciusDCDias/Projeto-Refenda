import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { CreateAgendamento, CountAgendamentos, consultarAgen,consultarAgenUser } from "../controllers/agendamento.controller.js";

const router = Router()

router.post("/",authMiddleware,CreateAgendamento)
router.get("/relatorio/dia",authMiddleware,CountAgendamentos)
router.get("/relatorio/mes",authMiddleware,consultarAgen)
router.get("/relatorio/mes/user",authMiddleware,consultarAgenUser)

export default router