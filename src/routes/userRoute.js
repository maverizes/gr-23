import { Router } from "express";
import pool from "../db/db.js";
import { authenticate, requireRole } from "../auth/middleware.js";
import { upload } from "../config/multer.config.js";

const router = Router();

const USER_FIELDS = "id, name, age, role";

router.get("/", async (req, res) => {
    try {
        const { rows } = await pool.query(`SELECT ${USER_FIELDS} FROM users ORDER BY id`);
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});

router.get("/:id", async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
        return res.status(400).json({ error: "Invalid id" });
    }

    try {
        const { rows } = await pool.query(`SELECT ${USER_FIELDS} FROM users WHERE id = $1`, [id]);
        if (rows.length === 0) {
            return res.status(404).json({ error: "User not found" });
        }
        res.json(rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});

router.post("/", authenticate, requireRole("admin"), async (req, res) => {
    const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
    const age = Number(req.body.age);
    const role = req.body.role || 'user'; // DEFAULT SELECT ROLE

    if (!name || !Number.isFinite(age) || age < 0) {
        return res.status(400).json({ error: "name, age required" });
    }

    try {
        const { rows } = await pool.query(
            `INSERT INTO users (name, age, role) VALUES ($1, $2, $3) RETURNING ${USER_FIELDS}`,
            [name, age, role]
        );
        res.status(201).json(rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});


router.post("/upload", upload.single("avatar"), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: "Файл не загружен" });
    }

    res.json({
        message: "Файл успешно загружен! 😎",
        fileName: req.file.filename,
        url: "/uploads/" + req.file.filename,
        originalName: req.file.originalname,
        mimetype: req.file.mimetype,
        size: req.file.size + " bytes",
    });
});

export default router;