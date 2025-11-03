import express from "express";
import multer from "multer";
import { protect } from "../middleware/authMiddleware.js";
import {
  createReport,
  getAllReports,
  verifyReport
} from "../controllers/reportController.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" }); // temporary storage

// POST /api/reports (protected)
router.post("/", protect, upload.single("image"), createReport);

// GET /api/reports (public)
router.get("/", getAllReports);

// PATCH /api/reports/:id/verify (admin only – optional)
router.patch("/:id/verify", protect, verifyReport);

export default router;
