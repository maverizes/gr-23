import { config } from 'dotenv'
import express from 'express'
import jwt from 'jsonwebtoken'
import { authenticate } from './middleware.js'
config()

const SECRET = process.env.JWT_SECRET
const router = express.Router()

const USERS = [
    { id: 1, name: "ali", password: "1234", role: "user" },
    { id: 2, name: "admin", password: "admin123", role: "admin" },
]

router.post("/", (req, res) => {
    const { name, password } = req.body

    const found = USERS.find(u => u.name === name && u.password === password)
    if (!found) return res.status(401).json({ message: "Неверный логин или пароль" })

    const payload = { id: found.id, name: found.name, role: found.role }
    const token = jwt.sign(payload, SECRET, { expiresIn: "7d" })

    res.json({ token, user: payload })
})



router.get("/me", authenticate, (req, res) => {
    res.json({ message: "Добро пожаловать!", user: req.user })
})

export default router