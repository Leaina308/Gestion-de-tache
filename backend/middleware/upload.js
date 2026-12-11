import multer from "multer";
import { mkdirSync } from "fs";
import { randomUUID } from "crypto";

const TYPES = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp" };
mkdirSync("uploads", { recursive: true });

const televerser = multer({
  storage: multer.diskStorage({
    destination: "uploads",
    filename: (req, file, cb) => cb(null, randomUUID() + TYPES[file.mimetype]),
  }),
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (req, file, cb) => cb(null, Boolean(TYPES[file.mimetype])),
}).single("photo");

export default function upload(req, res, next) {
  televerser(req, res, (err) => {
    if (!err) return next();
    const message = err.code === "LIMIT_FILE_SIZE" ? "Image trop lourde (2 Mo maximum)" : "Envoi impossible";
    res.status(400).json({ message });
  });
}