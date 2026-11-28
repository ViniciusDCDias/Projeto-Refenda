import express from 'express'

import authLogin from './routes/auth.routes.js'
import UserRoutes from './routes/user.routes.js'
import CardapioRoutes from './routes/cardapio.routes.js'
import AgendaRoutes from './routes/agendamento.routes.js'
import consumo from './routes/consumo.routes.js'

const app = express()

app.use(express.json())
app.use("/auth",authLogin)
app.use("/users",UserRoutes)
app.use("/cardapio",CardapioRoutes)
app.use("/agendamentos",AgendaRoutes)
app.use("/consumo",consumo)

export default app