import express from "express";
import morgan from "morgan";
import cors from "cors"
import productsRouter from './routes/productRoute.js'
import usersRouter from './routes/userRoute.js'
import authRouter from './auth/auth.js'

const app = express()

app.use(morgan('combined'))
app.use(express.json())
app.use(cors("*"))

app.use('/products', productsRouter)
app.use('/users', usersRouter)
app.use('/auth', authRouter)


app.listen(3000, (req, res) => {
    console.log(`Server running on localhost:${3000}`)
})