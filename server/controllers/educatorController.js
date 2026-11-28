import fs from "fs";
import { clerkClient } from "@clerk/express";
import cloudinary from "../configs/cloudinary.js";
import Course from "../models/Course.js";
import User from "../models/User.js";

// ✅ helper: get clerk userId safely
const getUserId = (req) => req.auth()?.userId;

// Build the list of { student, courseTitle } for all given courses
const buildEnrolledStudentsData = async (courses) => {
  const enrolledStudentsData = [];

  for (const course of courses) {
    const students = await User.find(
      { _id: { $in: course.enrolledStudents || [] } },
      "name imageUrl"
    );

    students.forEach((student) => {
      enrolledStudentsData.push({
        student,
        courseTitle: course.courseTitle,
      });
    });
  }

  return enrolledStudentsData;
};

// ✅ Update role to educator
export const updateRoleToEducator = async (req, res) => {
  try {
    const userId = getUserId(req);

    if (!userId) {
      return res
        .status(401)
        .json({ success: false, message: "User not authenticated" });
    }

    await clerkClient.users.updateUserMetadata(userId, {
      publicMetadata: { role: "educator" },
    });

    return res.json({
      success: true,
      message: "You can now create and manage courses ✅",
    });
  } catch (error) {
    console.error("updateRoleToEducator Error:", error.message);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Add New Course (FREELEARN)
export const addCourse = async (req, res) => {
  try {
    const userId = getUserId(req);
    const imageFile = req.file;
    const { courseData } = req.body;

    console.log("✅ addCourse request received");
    console.log("userId:", userId);
    console.log("imageFile:", imageFile?.path);
    console.log("courseData exists:", !!courseData);

    if (!userId) {
      return res
        .status(401)
        .json({ success: false, message: "User not authenticated" });
    }

    if (!imageFile) {
      return res.status(400).json({
        success: false,
        message: "Thumbnail is required (image not received)",
      });
    }

    if (!courseData) {
      return res.status(400).json({
        success: false,
        message: "courseData is missing",
      });
    }

    let parsedCourseData;
    try {
      parsedCourseData = JSON.parse(courseData);
    } catch {
      return res.status(400).json({
        success: false,
        message: "Invalid course data format (JSON parse failed)",
      });
    }

    // ✅ FIX: Accept courseDescription as shortDesc
    // Your frontend sends: courseTitle + courseDescription + courseContent
    const finalTitle = parsedCourseData.courseTitle || parsedCourseData.title || "";
    const finalDesc =
      parsedCourseData.courseDescription ||
      parsedCourseData.shortDesc ||
      parsedCourseData.description ||
      "";

    if (!finalTitle.trim()) {
      return res.status(400).json({
        success: false,
        message: "Course title is required.",
      });
    }

    if (!finalDesc.trim() || finalDesc.trim() === "<p><br></p>") {
      return res.status(400).json({
        success: false,
        message: "Course description is required.",
      });
    }

    // ✅ Force free system
    parsedCourseData.educator = userId;
    parsedCourseData.isPublished = true;
    parsedCourseData.coursePrice = 0;
    parsedCourseData.discount = 0;

    // ✅ Make sure backend always saves correct fields
    parsedCourseData.courseTitle = finalTitle;
    parsedCourseData.courseDescription = finalDesc;

    // ✅ Upload to Cloudinary
    const imageUpload = await cloudinary.uploader.upload(imageFile.path, {
      folder: process.env.CLOUDINARY_FOLDER || "lms",
    });
    parsedCourseData.courseThumbnail = imageUpload.secure_url;

    const newCourse = await Course.create(parsedCourseData);

    // ✅ Delete temp uploaded file
    try {
      await fs.promises.unlink(imageFile.path);
    } catch (err) {
      console.log("⚠️ Temp file not deleted:", err.message);
    }

    return res.status(201).json({
      success: true,
      message: "FREELEARN course created successfully ✅",
      data: newCourse,
    });
  } catch (error) {
    console.error("❌ addCourse Error:", error.message);
    return res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};

// ✅ Get Educator Courses
export const getEducatorCourses = async (req, res) => {
  try {
    const userId = getUserId(req);

    if (!userId) {
      return res
        .status(401)
        .json({ success: false, message: "User not authenticated" });
    }

    const courses = await Course.find({ educator: userId }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      status: "success",
      resultsNum: courses.length,
      data: { courses },
    });
  } catch (error) {
    console.error("getEducatorCourses Error:", error.message);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Educator Dashboard (FREE system)
export const educatorDashboardData = async (req, res) => {
  try {
    const userId = getUserId(req);

    if (!userId) {
      return res
        .status(401)
        .json({ success: false, message: "User not authenticated" });
    }

    const courses = await Course.find({ educator: userId });

    const totalCourses = courses.length;

    let totalStudents = 0;
    courses.forEach((course) => {
      totalStudents += course.enrolledStudents?.length || 0;
    });

    const enrolledStudentsData = await buildEnrolledStudentsData(courses);

    return res.status(200).json({
      status: "success",
      data: {
        totalCourses,
        totalStudents,
        enrolledStudentsData,
      },
    });
  } catch (error) {
    console.error("educatorDashboardData Error:", error.message);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Get Enrolled Students Data (FREE system)
export const getEnrolledStudentsData = async (req, res) => {
  try {
    const userId = getUserId(req);

    if (!userId) {
      return res
        .status(401)
        .json({ success: false, message: "User not authenticated" });
    }

    const courses = await Course.find({ educator: userId });

    const enrolledStudentsData = await buildEnrolledStudentsData(courses);

    return res.status(200).json({
      status: "success",
      resultsNum: enrolledStudentsData.length,
      data: { enrolledStudentsData },
    });
  } catch (error) {
    console.error("getEnrolledStudentsData Error:", error.message);
    return res.status(500).json({ success: false, message: error.message });
  }
};
