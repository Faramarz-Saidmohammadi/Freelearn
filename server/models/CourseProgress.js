// import mongoose from "mongoose";

// const courseProgressSchema = new mongoose.Schema(
//   {
//     userId: {
//       type: String,
//       required: true,
//     },
//     courseId: {
//       type: String,
//       required: true,
//     },
//     completed: {
//       type: Boolean,
//       default: false,
//     },
//     lectureCompleted: [],
//   },
//   { minimize: false }
// );

// const CourseProgress = mongoose.model("CourseProgress", courseProgressSchema);
// export default CourseProgress;
import mongoose from "mongoose";

const courseProgressSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    courseId: { type: String, required: true },

    completed: { type: Boolean, default: false },

    // ✅ List of completed lectures (watched >= 90%)
    lectureCompleted: { type: [String], default: [] },

    // ✅ Store best watched % for each lecture
    lectureWatchPercent: { type: Map, of: Number, default: {} },
  },
  { timestamps: true, minimize: false },
);

// ✅ Prevent duplicates
courseProgressSchema.index({ userId: 1, courseId: 1 }, { unique: true });

const CourseProgress =
  mongoose.models.CourseProgress ||
  mongoose.model("CourseProgress", courseProgressSchema);

export default CourseProgress;
