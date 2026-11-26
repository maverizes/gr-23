import express from "express";
import morgan from "morgan";
import cors from "cors"
import productsRouter from './routes/productRoute.js'
import usersRouter from './routes/userRoute.js'
import authRouter from './auth/auth.js'
import appConfig from "./config/app.config.js";


const app = express()

app.use(morgan('combined'))
app.use(express.json())
app.use("/uploads", express.static("uploads"));
app.use(cors("*"))

app.use('/products', productsRouter)
app.use('/users', usersRouter)
app.use('/auth', authRouter)


app.listen(appConfig.port, appConfig.host, (req, res) => {
    console.log(`Server running on ${appConfig.host}:${appConfig.port}`)
})