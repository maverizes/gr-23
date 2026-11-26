import multer from 'multer'
import fs from 'fs'

const UPLOAD_DIR = "uploads";

fs.mkdirSync(UPLOAD_DIR, { recursive: true });

//MIMETYPES
const MIME_TO_EXT = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
    "image/gif": ".gif",
};

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, UPLOAD_DIR);
    },
    filename: (req, file, cb) => {
        const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1e9);
        cb(null, uniqueName + MIME_TO_EXT[file.mimetype]);
    },
});

export const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        if (MIME_TO_EXT[file.mimetype]) return cb(null, true);
        const err = new Error("Разрешены только JPG, PNG, WEBP, GIF");
        err.status = 400;
        cb(err);
    },
});
