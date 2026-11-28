// import express from "express";
// import {
//   addUserRating,
//   enrollCourse, // ✅ new free enroll controller
//   getUserCourseProgress,
//   getUserData,
//   updateUserCourseProgress,
//   userEnrolledCourses,
// } from "../controllers/userController.js";

// const userRouter = express.Router();

// // Get User Data
// userRouter.get("/profile", getUserData);

// // Get Users Enrolled Courses
// userRouter.get("/enrolled-courses", userEnrolledCourses);

// // ✅ FREE Enroll Course (replaces purchase)
// userRouter.post("/enroll", enrollCourse);

// // Update Course Progress
// userRouter.post("/update-course-progress", updateUserCourseProgress);

// // Get Course Progress
// userRouter.post("/get-course-progress", getUserCourseProgress);

// // Add Rating to Course
// userRouter.post("/add-rating", addUserRating);

// export default userRouter;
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
