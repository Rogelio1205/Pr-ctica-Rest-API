import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import 'dotenv/config'
import indexRoutes from './routes/index.routes.js'
import usersRoutes from './routes/users.routes.js'
import authRoutes from './routes/auth.routes.js'

const app = express()

app.use(cors())
app.use(morgan('dev'))
app.use(express.json())

app.use('/', indexRoutes)
app.use('/users', usersRoutes)
app.use('/auth', authRoutes)

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`))