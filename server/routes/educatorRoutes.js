import express from "express";
import { requireAuth } from "@clerk/express";
import upload from "../middlewares/multer.js";
import { protectEducator } from "../middlewares/authMiddleware.js";

import {
  addCourse,
  educatorDashboardData,
  getEducatorCourses,
  getEnrolledStudentsData,
  updateRoleToEducator,
} from "../controllers/educatorController.js";

const router = express.Router();

/**
 * ✅ EDUCATOR ROUTES
 * Base path: /api/educator
 */

// ✅ Update role to educator (Clerk protected)
router.post("/update-role", requireAuth(), updateRoleToEducator);

// ✅ Add new course (Clerk protected + accepts multipart image)
router.post(
  "/add-course",
  requireAuth(),
  protectEducator,
  upload.single("image"),
  addCourse,
);

// ✅ Get all educator courses
router.get("/courses", requireAuth(), protectEducator, getEducatorCourses);

// ✅ Educator dashboard stats
router.get("/dashboard", requireAuth(), protectEducator, educatorDashboardData);

// ✅ Enrolled students list (Free LMS)
router.get(
  "/enrolled-students",
  requireAuth(),
  protectEducator,
  getEnrolledStudentsData,
);

export default router;
