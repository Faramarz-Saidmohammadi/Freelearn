import express from "express";
import { requireAuth } from "@clerk/express";
import {
  addUserRating,
  enrollCourse,
  getUserCourseProgress,
  getUserData,
  updateUserCourseProgress,
  userEnrolledCourses,
} from "../controllers/userController.js";

const userRouter = express.Router();

// ✅ Protected routes (must have token)
userRouter.get("/profile", requireAuth(), getUserData);
userRouter.get("/enrolled-courses", requireAuth(), userEnrolledCourses);
userRouter.post("/enroll", requireAuth(), enrollCourse);

// ✅ Progress
userRouter.post("/update-course-progress", requireAuth(), updateUserCourseProgress);
userRouter.post("/get-course-progress", requireAuth(), getUserCourseProgress);

// ✅ Ratings
userRouter.post("/add-rating", requireAuth(), addUserRating);

export default userRouter;
