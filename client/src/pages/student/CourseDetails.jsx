import { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import humanizeDuration from "humanize-duration";
import { useAppConfig } from "../../context/AppContext";

import { assets } from "../../assets/assets";
import Loading from "../../components/students/Loading";
import RatingStars from "../../components/common/RatingStars";
import {
  calculateRatings,
  calculateChapterTime,
  calculateCourseDuration,
  calculateNumOfLectures,
} from "../../utils/courseHelpers";
import Footer from "../../components/students/Footer";
import { toast } from "react-toastify";
import axios from "axios";
import VideoPlayer from "../../components/common/VideoPlayer";
import { useAuth } from "../../context/AuthContext";
import { useEnrollments } from "../../context/EnrollmentContext";

function CourseDetails() {
  const { id } = useParams();
  const { backendUrl } = useAppConfig();

  const { enrolledCourses, refetchEnrollments } = useEnrollments();
  const { getToken, userData } = useAuth();

  const [courseData, setCourseData] = useState(null);
  const [loading, setLoading] = useState(true);

  const [openSections, setOpenSections] = useState(new Set());
  const [isAlreadyEnrolled, setIsAlreadyEnrolled] = useState(false);
  const [playerData, setPlayerData] = useState(null);
  const [showFullDesc, setShowFullDesc] = useState(false);

  const stripHtml = (html) => {
    if (!html) return "";
    try {
      const doc = new DOMParser().parseFromString(html, "text/html");
      return doc.body.textContent || "";
    } catch {
      return html.replace(/<[^>]+>/g, "");
    }
  };

  const toggleSection = (index) => {
    setOpenSections((prev) => {
      const newSet = new Set(prev);
      newSet.has(index) ? newSet.delete(index) : newSet.add(index);
      return newSet;
    });
  };

  // ✅ Fetch course details DIRECTLY (fix loading forever)
  const fetchCourseDetails = async () => {
    try {
      setLoading(true);

      const { data } = await axios.get(`${backendUrl}/api/courses/${id}`);

      if (data?.status === "success") {
        const course = data?.data?.course;

        // ✅ safety defaults
        course.courseContent = Array.isArray(course.courseContent)
          ? course.courseContent
          : [];
        course.courseRatings = Array.isArray(course.courseRatings)
          ? course.courseRatings
          : [];
        course.enrolledStudents = Array.isArray(course.enrolledStudents)
          ? course.enrolledStudents
          : [];
        course.educator = course.educator || { name: "Unknown", imageUrl: "" };

        setCourseData(course);
      } else {
        toast.error(data?.message || "Failed to load course details");
        setCourseData(null);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
      setCourseData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!id) return;
    fetchCourseDetails();
  }, [id]);

  useEffect(() => {
    setIsAlreadyEnrolled(
      Boolean(enrolledCourses?.some((c) => String(c._id) === String(id)))
    );
  }, [enrolledCourses, id]);

  // ✅ FREE ENROLL (Replaces payment)
  const enrollCourse = async () => {
    try {
      if (!userData) return toast.warn("Login to Enroll");
      if (!courseData) return toast.error("Course not loaded yet");
      if (isAlreadyEnrolled) return toast.warn("Already Enrolled ✅");

      const token = await getToken();

      const { data } = await axios.post(
        `${backendUrl}/api/user/enroll`,
        { courseId: courseData._id },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (data.status === "success") {
        toast.success(data.message || "Enrolled successfully ✅");
        setIsAlreadyEnrolled(true);
        refetchEnrollments();
      } else {
        toast.error(data.message || "Enrollment failed");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const handleClose = useCallback(() => setPlayerData(null), []);

  if (loading) return <Loading />;

  if (!courseData) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-700">
        Course not found or failed to load.
      </div>
    );
  }

  return (
    <>
      <div
        className="flex md:flex-row flex-col-reverse gap-10 relative 
    items-center md:items-start 
    justify-center md:justify-between 
    md:px-36 md:pt-30 pt-20 
    md:text-left px-4"
      >
        <div className="absolute top-0 left-0 w-full h-section-height -z-1 bg-gradient-to-b from-purple-100/70 via-pink-50/30 to-white"></div>

        {/* Left */}
        <div className="max-w-xl z-10 text-gray-500">
          <h1 className="md:text-course-details-heading-large text-course-details-heading-small mb-6 font-semibold text-gray-800">
            {courseData.courseTitle}
          </h1>

          {showFullDesc ? (
            // Note: this HTML comes from the educator's editor. Sanitize it
            // (e.g. with DOMPurify) if untrusted educators can create courses.
            <p
              className="pt-4 md:text-base text-small break-words"
              dangerouslySetInnerHTML={{ __html: courseData.courseDescription }}
            />
          ) : (
            <p className="pt-4 inline md:text-base text-small break-words">
              {(() => {
                const txt = stripHtml(courseData.courseDescription);
                return txt.length > 200 ? txt.slice(0, 200) + "..." : txt;
              })()}
            </p>
          )}

          <button
            type="button"
            onClick={() => setShowFullDesc((s) => !s)}
            className="text-yellow-500 font-medium hover:text-yellow-600 transition-colors"
          >
            {showFullDesc ? "Show less" : "Show more"}
          </button>

          {/* Ratings */}
          <div className="flex items-center space-x-2 pt-3 pb-1 text-sm">
            <p>{calculateRatings(courseData)}</p>
            <RatingStars
              rating={calculateRatings(courseData)}
              parentStyles={"flex"}
              imgStyles={"w-3.5 h-3.5"}
            />
            <p className="text-blue-600">
              ({courseData.courseRatings.length}{" "}
              {courseData.courseRatings.length > 1 ? "ratings" : "rating"})
            </p>
            <p>
              {courseData.enrolledStudents.length}{" "}
              {courseData.enrolledStudents.length > 1 ? "students" : "student"}
            </p>
          </div>

          <p className="text-sm">
            Course by{" "}
            <span className="text-blue-600 underline">
              {courseData.educator.name}
            </span>
          </p>

          {/* Curriculum */}
          <div className="pt-8 text-gray-800">
            <h2 className="text-xl font-semibold">Course Structure</h2>
            <div className="pt-5">
              {courseData.courseContent.map((chapter, index) => (
                <div
                  key={chapter.chapterId || index}
                  className="border border-gray-300 bg-white mb-2 rounded"
                >
                  <div
                    className="flex items-center justify-between px-4 py-3 cursor-pointer select-none"
                    onClick={() => toggleSection(index)}
                  >
                    <div className="flex items-center gap-2">
                      <img
                        src={assets.down_arrow_icon}
                        alt="show more"
                        className={`transition-transform transform ${
                          openSections.has(index) ? "rotate-180" : ""
                        }`}
                      />
                      <p className="font-medium md:text-base text-sm">
                        {chapter.chapterTitle}
                      </p>
                    </div>
                    <p className="text-sm md:text-default">
                      {chapter.chapterContent?.length || 0} lectures -{" "}
                      {calculateChapterTime(chapter)}
                    </p>
                  </div>

                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      openSections.has(index) ? "max-h-96" : "max-h-0"
                    }`}
                  >
                    <ul className="list-disc md:pl-10 pl-4 pr-4 py-2 text-gray-600 border-t border-gray-300">
                      {chapter.chapterContent?.map((lecture, i) => (
                        <li key={lecture.lectureId || i} className="flex items-start gap-2 py-1">
                          <img
                            src={assets.play_icon}
                            alt="play it"
                            className="w-4 h-4 mt-1"
                          />
                          <div className="flex items-center justify-between w-full text-gray-800 text-xs md:text-default">
                            <p>{lecture.lectureTitle}</p>

                            <div className="flex gap-2">
                              {lecture.isPreviewFree && lecture.lectureUrl && (
                                <p
                                  onClick={() =>
                                    setPlayerData({
                                      ...lecture,
                                      chapter: index + 1,
                                      lecture: i + 1,
                                    })
                                  }
                                  className="text-blue-500 cursor-pointer"
                                >
                                  Preview
                                </p>
                              )}

                              <p>
                                {humanizeDuration(
                                  (lecture.lectureDuration || 0) * 60 * 1000,
                                  { units: ["h", "m"], round: true }
                                )}
                              </p>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="py-20 text-sm md:text-default">
            <h3 className="text-xl font-semibold text-gray-800">
              Course Description
            </h3>
            {/* Note: educator HTML, see the sanitize note above */}
            <p
              className="pt-3 rich-text break-words"
              dangerouslySetInnerHTML={{
                __html: courseData.courseDescription,
              }}
            ></p>
          </div>
        </div>

        {/* Right */}
        <div className="max-w-course-card z-10 shadow-custom-card rounded-t md:rounded-none overflow-hidden bg-white min-w-[300px] sm:min-w-[420px]">
          <div>
            <img
              className="w-full h-auto"
              src={courseData.courseThumbnail}
              alt="Course illustration"
            />
          </div>

          <div className="p-5">
            <div className="flex items-center gap-2">
              <img
                className="w-3.5"
                src={assets.time_left_clock_icon}
                alt="free icon"
              />
              <p className="text-green-600">
                <span className="font-medium">Free course</span> — no payment
                required ✅
              </p>
            </div>

            <div className="flex gap-3 items-center pt-2">
              <p className="text-gray-800 md:text-4xl text-2xl font-semibold">
                FREE
              </p>
            </div>

            <div className="flex items-center text-sm md:text-default gap-4 pt-2 md:pt-4 text-gray-500">
              <div className="flex items-center gap-1">
                <img src={assets.star} alt="star icon" className="w-5" />
                <p>{calculateRatings(courseData)}</p>
              </div>

              <div className="h-4 w-px bg-gray-500/40"></div>

              <div className="flex items-center gap-1">
                <img src={assets.time_clock_icon} alt="clock icon" />
                <p>{calculateCourseDuration(courseData)}</p>
              </div>

              <div className="h-4 w-px bg-gray-500/40"></div>

              <div className="flex items-center gap-1">
                <img src={assets.lesson_icon} alt="book icon" />
                <p>{calculateNumOfLectures(courseData)} lessons</p>
              </div>
            </div>

            <button
              className={`md:mt-6 mt-4 w-full py-3 rounded ${
                isAlreadyEnrolled ? "bg-green-600" : "bg-pink-600"
              } text-white font-medium`}
              onClick={enrollCourse}
            >
              {isAlreadyEnrolled ? "Already Enrolled" : "Enroll Now (Free)"}
            </button>

            <div className="pt-6">
              <p className="md:text-xl text-lg font-medium text-gray-800">
                What's in the course?
              </p>
              <ul className="ml-4 pt-2 text-sm md:text-default list-disc text-gray-500">
                <li>Lifetime access to all course materials.</li>
                <li>Certificate of completion.</li>
                <li>Downloadable resources and assignments.</li>
                <li>Access to instructor Q&amp;A and community.</li>
                <li>Regular course updates and new content.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {playerData && (
        <VideoPlayer
          lecture={playerData}
          onClose={handleClose}
          showMarkComplete={false}
          isCompleted={false}
        />
      )}

      <Footer />
    </>
  );
}

export default CourseDetails;
