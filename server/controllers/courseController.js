import mongoose from "mongoose";
import Course from "../models/Course.js";
import User from "../models/User.js";

// ✅ Get all published courses for students
export const getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find({ isPublished: true })
      .sort({ createdAt: -1 })
      .select("-courseContent"); // ✅ faster list, details page loads content

    const educatorIds = [...new Set(courses.map((c) => c.educator))];

    const educators = await User.find(
      { _id: { $in: educatorIds } },
      "name imageUrl",
    );

    const educatorMap = {};
    educators.forEach((e) => {
      educatorMap[String(e._id)] = e;
    });

    const coursesWithEducators = courses.map((c) => {
      const obj = c.toObject();
      obj.educator = educatorMap[String(c.educator)] || {
        name: "Unknown",
        imageUrl: "",
      };
      return obj;
    });

    return res.status(200).json({
      status: "success",
      resultsNum: coursesWithEducators.length,
      data: {
        courses: coursesWithEducators,
      },
    });
  } catch (error) {
    console.error("getAllCourses error:", error.message);
    return res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

// ✅ Get course by ID (Details page)
export const getCourseId = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        status: "error",
        message: "Invalid course ID",
      });
    }

    const course = await Course.findById(id);

    if (!course) {
      return res.status(404).json({
        status: "error",
        message: "Course not found",
      });
    }

    // ✅ attach educator
    const educator = await User.findById(course.educator, "name imageUrl");

    const courseObj = course.toObject();
    courseObj.educator = educator || { name: "Unknown", imageUrl: "" };

    // ✅ Security: hide non-preview lectureUrl in public details
    if (Array.isArray(courseObj.courseContent)) {
      courseObj.courseContent.forEach((chapter) => {
        chapter.chapterContent?.forEach((lecture) => {
          if (!lecture.isPreviewFree) {
            lecture.lectureUrl = "";
          }
        });
      });
    }

    return res.status(200).json({
      status: "success",
      data: {
        course: courseObj,
      },
    });
  } catch (error) {
    console.error("getCourseId error:", error.message);
    return res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};
