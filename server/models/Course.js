import mongoose from "mongoose";

const lectureSchema = new mongoose.Schema(
  {
    lectureId: { type: String, required: true },
    lectureTitle: { type: String, required: true },
    lectureUrl: { type: String, required: true },
    videoSource: {
      type: String,
      enum: ["youtube", "cloudinary", "direct"],
      default: "youtube",
    },
    lectureDuration: { type: Number, default: 0 },
    isPreviewFree: { type: Boolean, default: false },
  },
  { _id: false }
);

const chapterSchema = new mongoose.Schema(
  {
    chapterId: { type: String, required: true },
    chapterTitle: { type: String, required: true },
    chapterContent: { type: [lectureSchema], default: [] },
  },
  { _id: false }
);

const courseSchema = new mongoose.Schema(
  {
    courseTitle: { type: String, required: true },
    courseDescription: { type: String, default: "" },
    courseThumbnail: { type: String, default: "" },

    // ✅ educator id from Clerk
    educator: { type: String, ref: "User", required: true },

    courseContent: { type: [chapterSchema], default: [] },

    // ✅ ratings
    courseRatings: {
      type: [
        {
          userId: { type: String, ref: "User" },
          rating: { type: Number, min: 1, max: 5 },
        },
      ],
      default: [],
    },

    // ✅ enrolled student ids
    enrolledStudents: { type: [String], default: [] },

    // ✅ FREE system
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Course = mongoose.models.Course || mongoose.model("Course", courseSchema);

export default Course;
