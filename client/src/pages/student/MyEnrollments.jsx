import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Line } from "rc-progress";
import axios from "axios";
import { toast } from "react-toastify";
import { useAppConfig } from "../../context/AppContext";
import { useEnrollments } from "../../context/EnrollmentContext";
import { useAuth } from "../../context/AuthContext";
import {
  calculateCourseDuration,
  calculateNumOfLectures,
} from "../../utils/courseHelpers";
import Footer from "../../components/students/Footer";
import EmptySection from "../../components/common/EmptySection";
import Loading from "../../components/students/Loading";
import { assets } from "../../assets/assets";

const getCourseId = (course) => {
  const courseId = course?._id ?? course?.id ?? course?.courseId;
  return courseId ? String(courseId) : "";
};

const isValidCourseId = (courseId) => {
  return Boolean(courseId && courseId !== "undefined" && courseId !== "null");
};

function MyEnrollments() {
  const navigate = useNavigate();
  const { backendUrl } = useAppConfig();
  const { getToken, userData, loading: authLoading } = useAuth();
  const {
    enrolledCourses,
    loading: enrollmentsLoading,
    refetchEnrollments,
  } = useEnrollments();

  const [progressArray, setProgressArray] = useState([]);
  const [progressLoading, setProgressLoading] = useState(false);

  const safeEnrolledCourses = useMemo(() => {
    if (!Array.isArray(enrolledCourses)) return [];

    return enrolledCourses.filter((course) => {
      return course && isValidCourseId(getCourseId(course));
    });
  }, [enrolledCourses]);

  const getCourseProgress = useCallback(async () => {
    if (safeEnrolledCourses.length === 0) {
      setProgressArray([]);
      return;
    }

    try {
      setProgressLoading(true);
      const token = await getToken();

      if (!token) {
        setProgressArray([]);
        return;
      }

      const tempProgressArray = await Promise.all(
        safeEnrolledCourses.map(async (course) => {
          const courseId = getCourseId(course);
          const totalLectures = calculateNumOfLectures(course);

          try {
            const { data } = await axios.post(
              `${backendUrl}/api/user/get-course-progress`,
              { courseId },
              { headers: { Authorization: `Bearer ${token}` } },
            );

            const progressData = data?.data?.progressData;
            const lectureCompleted =
              progressData?.lectureCompleted?.length || 0;

            return { lectureCompleted, totalLectures };
          } catch {
            return { lectureCompleted: 0, totalLectures };
          }
        }),
      );

      setProgressArray(tempProgressArray);
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
      setProgressArray([]);
    } finally {
      setProgressLoading(false);
    }
  }, [backendUrl, getToken, safeEnrolledCourses]);

  useEffect(() => {
    if (userData) {
      refetchEnrollments();
    }
  }, [userData, refetchEnrollments]);

  useEffect(() => {
    getCourseProgress();
  }, [getCourseProgress]);

  if (authLoading || enrollmentsLoading) {
    return <Loading />;
  }

  return (
    <>
      <div className="min-h-[70vh] bg-gradient-to-b from-purple-100/70 via-pink-50/30 to-white px-8 pt-10 md:px-36">
        <h1 className="text-2xl font-semibold text-gray-800">
          My Enrollments
        </h1>

        {!userData ? (
          <div className="mt-10 rounded-lg border border-gray-200 bg-white">
            <EmptySection
              imageSrc={assets.cat_pana}
              title="Sign In Required"
              description="Please sign in to see your enrolled courses."
            />
          </div>
        ) : (
          <table className="mt-10 w-full table-fixed overflow-hidden border bg-white md:table-auto">
            <thead className="border-b border-gray-500/20 text-left text-sm text-gray-900 max-sm:hidden">
              <tr>
                <th className="truncate px-4 py-3 font-semibold">Course</th>
                <th className="truncate px-4 py-3 font-semibold">Duration</th>
                <th className="truncate px-4 py-3 font-semibold">Completed</th>
                <th className="truncate px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>

            <tbody className="text-gray-700">
              {safeEnrolledCourses.length === 0 ? (
                <tr>
                  <td colSpan="4" className="p-0">
                    <EmptySection
                      imageSrc={assets.cat_pana}
                      title="No Enrollments Yet"
                      actionLabel="Browse Courses"
                      onAction={() => navigate("/course-list")}
                    />
                  </td>
                </tr>
              ) : (
                safeEnrolledCourses.map((course, index) => {
                  const courseId = getCourseId(course);
                  const fallbackTotalLectures = calculateNumOfLectures(course);
                  const progress = progressArray[index] || {
                    lectureCompleted: 0,
                    totalLectures: fallbackTotalLectures,
                  };
                  const totalLectures =
                    progress.totalLectures || fallbackTotalLectures;
                  const completedLectures = progress.lectureCompleted || 0;
                  const percent =
                    totalLectures > 0
                      ? (completedLectures * 100) / totalLectures
                      : 0;
                  const isCompleted =
                    totalLectures > 0 && completedLectures >= totalLectures;

                  return (
                    <tr
                      key={courseId || index}
                      className="border-b border-gray-500/20"
                    >
                      <td className="flex items-center gap-3 py-3 pl-2 md:px-4">
                        <img
                          src={course.courseThumbnail}
                          alt={course.courseTitle || "Course thumbnail"}
                          className="w-14 rounded object-cover sm:w-24 md:w-28"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="mb-1 truncate max-sm:text-sm">
                            {course.courseTitle || "Untitled Course"}
                          </p>
                          <Line
                            strokeWidth={2}
                            percent={percent}
                            className="rounded-full bg-gray-300"
                          />
                        </div>
                      </td>

                      <td className="px-4 py-3 max-sm:hidden">
                        {calculateCourseDuration(course)}
                      </td>

                      <td className="px-4 py-3 max-sm:hidden">
                        {progressLoading
                          ? "Loading..."
                          : `${completedLectures} / ${totalLectures}`}{" "}
                        <span>Lectures</span>
                      </td>

                      <td className="px-4 py-3 max-sm:text-right">
                        <button
                          type="button"
                          className={`rounded-md px-3 py-1.5 text-white max-sm:text-xs sm:px-5 sm:py-2 ${
                            isCompleted
                              ? "bg-green-600 hover:bg-green-700"
                              : "bg-pink-600 hover:bg-pink-700"
                          }`}
                          onClick={() => {
                            if (!isValidCourseId(courseId)) {
                              toast.error("This enrollment is missing a course ID.");
                              return;
                            }
                            navigate(`/player/${courseId}`);
                          }}
                        >
                          {isCompleted ? "Completed" : "On Going"}
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        )}
      </div>

      <Footer />
    </>
  );
}

export default MyEnrollments;
