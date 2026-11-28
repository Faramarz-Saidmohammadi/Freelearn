import mongoose from "mongoose";
import Course from "../models/Course.js";
import User from "../models/User.js";
import CourseProgress from "../models/CourseProgress.js";
import { clerkClient } from "@clerk/express";

const getUserId = (req) => req.auth()?.userId;

// ✅ helper: create user in DB if not exists
const ensureUserExists = async (userId) => {
  let user = await User.findById(userId);

  if (!user) {
    const clerkUser = await clerkClient.users.getUser(userId);

    user = await User.create({
      _id: userId,
      email: clerkUser?.emailAddresses?.[0]?.emailAddress || "",
      name:
        `${clerkUser?.firstName || ""} ${clerkUser?.lastName || ""}`.trim() ||
        "New User",
      imageUrl: clerkUser?.imageUrl || "",
      enrolledCourses: [],
    });
  }

  return user;
};

// ✅ Get User Data
export const getUserData = async (req, res) => {
  try {
    const userId = getUserId(req);

    const user = await ensureUserExists(userId);

    res.status(200).json({
      status: "success",
      data: { user },
    });
  } catch (error) {
    console.error("getUserData error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Users Enrolled Courses
export const userEnrolledCourses = async (req, res) => {
  try {
    const userId = getUserId(req);

    const userData = await ensureUserExists(userId);

    // Populate enrolledCourses with FULL course data, including lecture URLs.
    const populatedUser = await User.findById(userId).populate({
      path: "enrolledCourses",
      model: "Course",
    });

    const enrolledCourses = (populatedUser?.enrolledCourses || [])
      .filter(Boolean)
      .map((course) => {
        const courseObj = course.toObject();
        courseObj.courseContent = Array.isArray(courseObj.courseContent)
          ? courseObj.courseContent
          : [];
        courseObj.courseRatings = Array.isArray(courseObj.courseRatings)
          ? courseObj.courseRatings
          : [];
        courseObj.enrolledStudents = Array.isArray(courseObj.enrolledStudents)
          ? courseObj.enrolledStudents
          : [];
        return courseObj;
      });

    const validCourseIds = new Set(
      enrolledCourses.map((course) => String(course._id)),
    );
    const staleCourseIds = (userData.enrolledCourses || []).filter(
      (courseId) => !validCourseIds.has(String(courseId)),
    );

    if (staleCourseIds.length > 0) {
      await User.updateOne(
        { _id: userId },
        { $pull: { enrolledCourses: { $in: staleCourseIds } } },
      );
    }

    res.status(200).json({
      status: "success",
      data: {
        enrolledCourses,
      },
    });
  } catch (error) {
    console.error("userEnrolledCourses error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ FREE ENROLL COURSE
export const enrollCourse = async (req, res) => {
  try {
    const { courseId } = req.body;
    const userId = getUserId(req);

    if (!courseId) {
      return res
        .status(400)
        .json({ success: false, message: "courseId is required" });
    }

    if (!mongoose.isValidObjectId(courseId)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid course ID" });
    }

    const userData = await ensureUserExists(userId);
    const courseData = await Course.findById(courseId);

    if (!courseData) {
      return res
        .status(404)
        .json({ success: false, message: "Course not found" });
    }

    // ✅ Prevent duplicate enrollment
    const alreadyEnrolled =
      userData.enrolledCourses?.some((c) => String(c) === String(courseId)) ||
      courseData.enrolledStudents?.some((s) => String(s) === String(userId));

    if (alreadyEnrolled) {
      return res.status(200).json({
        status: "success",
        message: "User already enrolled ✅",
      });
    }

    // ✅ Add course to user
    userData.enrolledCourses.push(courseData._id);
    await userData.save();

    // ✅ Add user to course (store clerk userId, not ObjectId)
    courseData.enrolledStudents.push(userId);
    await courseData.save();

    return res.status(200).json({
      status: "success",
      message: "Enrolled successfully ✅",
    });
  } catch (error) {
    console.error("Enroll course error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Update User Course Progress
// export const updateUserCourseProgress = async (req, res) => {
//   try {
//     const { userId } = await req.auth();
//     const { courseId, lectureId } = req.body;

//     const progressData = await CourseProgress.findOne({ userId, courseId });

//     if (progressData) {
//       if (progressData.lectureCompleted.includes(lectureId)) {
//         return res.status(200).json({
//           status: "success",
//           message: "Lecture already marked as completed",
//         });
//       }

//       progressData.lectureCompleted.push(lectureId);
//       await progressData.save();
//     } else {
//       await CourseProgress.create({
//         userId,
//         courseId,
//         lectureCompleted: [lectureId],
//       });
//     }

//     res.status(200).json({
//       status: "success",
//       message: "Lecture marked as completed",
//     });
//   } catch (error) {
//     console.error("Update course progress error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };
export const updateUserCourseProgress = async (req, res) => {
  try {
    const userId = getUserId(req);
    const { courseId, lectureId, watchedPercent } = req.body;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "User not authenticated",
      });
    }

    if (!courseId || !lectureId) {
      return res.status(400).json({
        success: false,
        message: "courseId and lectureId are required",
      });
    }

    // ✅ Normalize percent
    const percent = Number(watchedPercent || 0);

    // ✅ Find progress doc
    let progressData = await CourseProgress.findOne({ userId, courseId });

    if (!progressData) {
      progressData = await CourseProgress.create({
        userId,
        courseId,
        lectureCompleted: [],
        lectureWatchPercent: {},
      });
    }

    // ✅ Store best percent for this lecture (keep max)
    const oldPercent = Number(
      progressData.lectureWatchPercent?.get(lectureId) || 0,
    );
    const bestPercent = Math.max(oldPercent, percent);

    progressData.lectureWatchPercent.set(lectureId, bestPercent);

    // ✅ Only mark completed if >= 90%
    const alreadyCompleted = progressData.lectureCompleted.includes(lectureId);

    if (bestPercent >= 90 && !alreadyCompleted) {
      progressData.lectureCompleted.push(lectureId);
    }

    await progressData.save();

    // ✅ Response
    if (bestPercent < 90) {
      return res.status(200).json({
        status: "success",
        message: `Watch at least 90% to mark as watched. Current: ${Math.floor(bestPercent)}%`,
        data: { progressData },
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Lecture marked as watched ✅ (90%+ completed)",
      data: { progressData },
    });
  } catch (error) {
    console.error("Update course progress error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Get User Course Progress
export const getUserCourseProgress = async (req, res) => {
  try {
    const userId = getUserId(req);
    const { courseId } = req.body;

    const progressData = await CourseProgress.findOne({ userId, courseId });

    res.status(200).json({
      status: "success",
      data: { progressData },
    });
  } catch (error) {
    console.error("Get course progress error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Add User Rating to Course
export const addUserRating = async (req, res) => {
  try {
    const userId = getUserId(req);
    const { courseId, rating } = req.body;

    if (!courseId || !rating || rating < 1 || rating > 5) {
      return res.status(400).json({ success: false, message: "Invalid input" });
    }

    if (!mongoose.isValidObjectId(courseId)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid course ID" });
    }

    const courseData = await Course.findById(courseId);
    if (!courseData) {
      return res
        .status(404)
        .json({ success: false, message: "Course not found" });
    }

    const user = await ensureUserExists(userId);

    // ✅ Must be enrolled to rate
    const enrolled = user.enrolledCourses.some(
      (c) => String(c) === String(courseId),
    );

    if (!enrolled) {
      return res.status(403).json({
        success: false,
        message: "User is not enrolled in this course.",
      });
    }

    const existingRatingIndex = courseData.courseRatings.findIndex(
      (r) => String(r.userId) === String(userId),
    );

    if (existingRatingIndex !== -1) {
      courseData.courseRatings[existingRatingIndex].rating = rating;
    } else {
      courseData.courseRatings.push({ userId, rating });
    }

    await courseData.save();

    res.status(200).json({
      status: "success",
      message: "Rating added/updated successfully",
    });
  } catch (error) {
    console.error("Add user rating error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
