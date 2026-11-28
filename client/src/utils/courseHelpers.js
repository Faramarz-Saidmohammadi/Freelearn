import humanizeDuration from "humanize-duration";

// Check that a course id from the URL or data is usable
export const isValidCourseId = (courseId) => {
  return Boolean(
    courseId &&
      String(courseId).trim() &&
      String(courseId) !== "undefined" &&
      String(courseId) !== "null",
  );
};

// Make sure the course arrays always exist (avoids crashes on old data)
export const normalizeCourse = (course) => {
  if (!course) return null;

  return {
    ...course,
    courseContent: Array.isArray(course.courseContent)
      ? course.courseContent
      : [],
    courseRatings: Array.isArray(course.courseRatings)
      ? course.courseRatings
      : [],
    enrolledStudents: Array.isArray(course.enrolledStudents)
      ? course.enrolledStudents
      : [],
  };
};

export function calculateRatings(course) {
  if (!course?.courseRatings?.length) {
    return 0;
  }

  const totalRating = course.courseRatings.reduce(
    (sum, rating) => sum + rating.rating,
    0,
  );

  return +(totalRating / course.courseRatings.length).toFixed(1);
}

// Function to calculate course chapter time:
export const calculateChapterTime = (chapter) => {
  const lectures = Array.isArray(chapter?.chapterContent)
    ? chapter.chapterContent
    : [];

  const totalSeconds = lectures.reduce(
    (total, lecture) => total + (lecture.lectureDuration || 0),
    0,
  );

  return humanizeDuration(totalSeconds * 60 * 1000, {
    units: ["h", "m"],
    round: true,
  });
};

// Function to calculate course duration:
export const calculateCourseDuration = (course) => {
  const chapters = Array.isArray(course?.courseContent)
    ? course.courseContent
    : [];

  const totalSeconds = chapters.reduce((courseTotal, chapter) => {
    const lectures = Array.isArray(chapter?.chapterContent)
      ? chapter.chapterContent
      : [];

    const chapterDuration = lectures.reduce(
      (chapterTotal, lecture) => chapterTotal + (lecture.lectureDuration || 0),
      0,
    );

    return courseTotal + chapterDuration;
  }, 0);

  return humanizeDuration(totalSeconds * 60 * 1000, {
    units: ["h", "m"],
    round: true,
  });
};

// Function to calculate Num of Lectures in the course:
export const calculateNumOfLectures = (course) => {
  const chapters = Array.isArray(course?.courseContent)
    ? course.courseContent
    : [];

  return chapters.reduce(
    (total, chapter) => total + (chapter.chapterContent?.length || 0),
    0,
  );
};
