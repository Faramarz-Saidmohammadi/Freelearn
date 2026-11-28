import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useAppConfig } from "../context/AppContext";
import { useAuth } from "../context/AuthContext";
import { useEnrollments } from "../context/EnrollmentContext";

const isValidCourseId = (courseId) => {
  return Boolean(
    courseId &&
      String(courseId).trim() &&
      String(courseId) !== "undefined" &&
      String(courseId) !== "null",
  );
};

const normalizeCourse = (course) => {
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

export const useCourseData = (courseId, source = "all_courses") => {
  const { backendUrl } = useAppConfig();
  const { userData, getToken } = useAuth();
  const { enrolledCourses, loading: enrollmentsLoading } = useEnrollments();

  const [courseData, setCourseData] = useState(null);
  const [initRating, setInitRating] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const applyCourseData = useCallback(
    (course) => {
      const normalizedCourse = normalizeCourse(course);
      setCourseData(normalizedCourse);

      const userRating = normalizedCourse?.courseRatings?.find(
        (rating) => rating.userId === userData?._id,
      );
      setInitRating(userRating?.rating || 0);
    },
    [userData?._id],
  );

  const fetchCourseData = useCallback(async () => {
    if (!isValidCourseId(courseId)) {
      setCourseData(null);
      setError("Course ID is missing.");
      setLoading(false);
      return;
    }

    if (source === "enrolled" && enrollmentsLoading) {
      setLoading(true);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      if (source === "enrolled") {
        const courseFromContext = enrolledCourses.find(
          (course) => String(course?._id) === String(courseId),
        );

        if (courseFromContext) {
          applyCourseData(courseFromContext);
          return;
        }

        const token = await getToken();
        if (token) {
          const { data } = await axios.get(
            `${backendUrl}/api/user/enrolled-courses`,
            {
              headers: { Authorization: `Bearer ${token}` },
            },
          );

          const courses = Array.isArray(data?.data?.enrolledCourses)
            ? data.data.enrolledCourses
            : [];
          const courseFromServer = courses.find(
            (course) => String(course?._id) === String(courseId),
          );

          if (courseFromServer) {
            applyCourseData(courseFromServer);
            return;
          }
        }

        setCourseData(null);
        setError("This course was not found in your enrollments.");
        return;
      }

      const { data } = await axios.get(`${backendUrl}/api/courses/${courseId}`);

      if (data?.status === "success") {
        applyCourseData(data.data.course);
      } else {
        throw new Error(data.message || "Failed to load course");
      }
    } catch (error) {
      const message = error?.response?.data?.message || error.message;
      setCourseData(null);
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, [
    applyCourseData,
    backendUrl,
    courseId,
    enrolledCourses,
    enrollmentsLoading,
    getToken,
    source,
  ]);

  const handleRate = async (rating) => {
    try {
      if (!isValidCourseId(courseId)) {
        return toast.error("Course ID is missing.");
      }

      const token = await getToken();
      const { data } = await axios.post(
        `${backendUrl}/api/user/add-rating`,
        { courseId, rating },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      if (data.status === "success") {
        toast.success(data.message);
        fetchCourseData();
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    fetchCourseData();
  }, [fetchCourseData]);

  return { initRating, handleRate, courseData, loading, error };
};
