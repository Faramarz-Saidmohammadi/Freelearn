import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";

import connectDB from "../configs/mongodb.js";
import Course from "../models/Course.js";
import User from "../models/User.js";
import { realCourses, seedInstructors } from "../data/realCourses.js";

const seededEducatorIds = seedInstructors.map((instructor) => instructor._id);
const shouldRefreshSeededCourses = process.argv.includes("--fresh");

const seedCourses = async () => {
  await connectDB();

  if (shouldRefreshSeededCourses) {
    const deleteResult = await Course.deleteMany({
      educator: { $in: seededEducatorIds },
    });
    console.log(`Removed ${deleteResult.deletedCount} existing seeded courses.`);
  }

  for (const instructor of seedInstructors) {
    await User.updateOne(
      { _id: instructor._id },
      {
        $set: {
          name: instructor.name,
          email: instructor.email,
          imageUrl: instructor.imageUrl,
        },
        $setOnInsert: {
          enrolledCourses: [],
        },
      },
      { upsert: true },
    );
  }

  const results = [];

  for (const course of realCourses) {
    const result = await Course.findOneAndUpdate(
      {
        courseTitle: course.courseTitle,
        educator: course.educator,
      },
      course,
      {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true,
      },
    );

    results.push(result.courseTitle);
  }

  console.log(`Seeded ${results.length} courses:`);
  results.forEach((title) => console.log(`- ${title}`));
};

seedCourses()
  .catch((error) => {
    console.error("Course seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.connection.close();
  });
