import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import humanizeDuration from "humanize-duration";

import { assets } from "../../assets/assets";
import { useCourseData } from "../../hooks/useCourseData";
import { useCourseProgress } from "../../hooks/useCourseProgress";
import { calculateChapterTime } from "../../utils/courseHelpers";
import { useAuth } from "../../context/AuthContext";
import { useAppConfig } from "../../context/AppContext";

import Loading from "../../components/students/Loading";
import Footer from "../../components/students/Footer";
import Rating from "../../components/students/Rating";
import VideoPlayer from "../../components/common/VideoPlayer";

const isValidCourseId = (courseId) => {
  return Boolean(
    courseId &&
      String(courseId).trim() &&
      String(courseId) !== "undefined" &&
      String(courseId) !== "null",
  );
};

function Player() {
  const { id } = useParams();
  const { getToken } = useAuth();
  const { backendUrl } = useAppConfig();

  const {
    courseData,
    handleRate,
    initRating,
    loading: courseLoading,
    error: courseError,
  } = useCourseData(id, "enrolled");
  const { courseProgress, fetchProgress, markLectureCompleted } =
    useCourseProgress(id, backendUrl, getToken);

  const [playerData, setPlayerData] = useState(null);
  const [openSections, setOpenSections] = useState(new Set());

  const chapters = useMemo(() => {
    return Array.isArray(courseData?.courseContent)
      ? courseData.courseContent
      : [];
  }, [courseData]);

  const completedLectureIds = useMemo(() => {
    return Array.isArray(courseProgress?.lectureCompleted)
      ? courseProgress.lectureCompleted
      : [];
  }, [courseProgress]);

  useEffect(() => {
    fetchProgress();
  }, [fetchProgress]);

  const toggleSection = (index) => {
    setOpenSections((prev) => {
      const newSet = new Set(prev);
      newSet.has(index) ? newSet.delete(index) : newSet.add(index);
      return newSet;
    });
  };

  const handlePlayLecture = (lecture, chapterIndex, lectureIndex) => {
    setPlayerData({
      ...lecture,
      chapter: chapterIndex + 1,
      lecture: lectureIndex + 1,
    });
  };

  const handleClose = useCallback(() => setPlayerData(null), []);

  if (!isValidCourseId(id)) {
    return (
      <>
        <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 bg-gradient-to-b from-purple-100/70 via-pink-50/30 to-white px-6 text-center">
          <h1 className="text-2xl font-semibold text-gray-800">
            Course link is invalid
          </h1>
          <p className="max-w-md text-gray-500">
            This enrollment does not have a valid course ID. Please go back to
            your enrollments and choose another course.
          </p>
          <Link
            to="/my-enrollments"
            className="rounded-md bg-pink-600 px-5 py-2 text-sm font-medium text-white hover:bg-pink-700"
          >
            Back to My Enrollments
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  if (courseLoading) {
    return <Loading />;
  }

  if (courseError || !courseData) {
    return (
      <>
        <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 bg-gradient-to-b from-purple-100/70 via-pink-50/30 to-white px-6 text-center">
          <h1 className="text-2xl font-semibold text-gray-800">
            Course content is not available
          </h1>
          <p className="max-w-md text-gray-500">
            {courseError ||
              "We could not load this course from your enrollments."}
          </p>
          <Link
            to="/my-enrollments"
            className="rounded-md bg-pink-600 px-5 py-2 text-sm font-medium text-white hover:bg-pink-700"
          >
            Back to My Enrollments
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <div className="flex flex-col-reverse gap-10 bg-gradient-to-b from-purple-100/70 via-pink-50/30 to-white p-4 sm:p-10 md:grid md:grid-cols-2 md:px-36">
        <div className="text-gray-800">
          <h2 className="mb-5 text-xl font-semibold">Course Structure</h2>

          <div className="space-y-2">
            {chapters.length === 0 ? (
              <div className="rounded border border-gray-300 bg-white px-4 py-6 text-sm text-gray-500">
                No lectures are available for this course yet.
              </div>
            ) : (
              chapters.map((chapter, chapterIndex) => {
                const lectures = Array.isArray(chapter?.chapterContent)
                  ? chapter.chapterContent
                  : [];

                return (
                  <div
                    key={chapter.chapterId || chapterIndex}
                    className="rounded border border-gray-300 bg-white"
                  >
                    <div
                      className="flex cursor-pointer select-none items-center justify-between px-4 py-3 transition-colors hover:bg-gray-50"
                      onClick={() => toggleSection(chapterIndex)}
                    >
                      <div className="flex items-center gap-2">
                        <img
                          src={assets.down_arrow_icon}
                          alt="toggle"
                          className={`transition-transform ${
                            openSections.has(chapterIndex) ? "rotate-180" : ""
                          }`}
                        />
                        <p className="font-medium md:text-base text-sm">
                          {chapter.chapterTitle || `Chapter ${chapterIndex + 1}`}
                        </p>
                      </div>

                      <p className="text-sm text-gray-500 md:text-base">
                        {lectures.length} lectures - {calculateChapterTime(chapter)}
                      </p>
                    </div>

                    <div
                      className={`overflow-hidden transition-all duration-300 ${
                        openSections.has(chapterIndex) ? "max-h-96" : "max-h-0"
                      }`}
                    >
                      <ul className="divide-y divide-gray-100 border-t border-gray-300">
                        {lectures.map((lecture, lectureIndex) => {
                          const lectureDuration =
                            Number(lecture.lectureDuration) || 0;
                          const isLectureCompleted =
                            completedLectureIds.includes(lecture.lectureId);

                          return (
                            <li
                              key={lecture.lectureId || lectureIndex}
                              className="px-4 py-3 transition-colors hover:bg-gray-50"
                            >
                              <div className="flex items-start gap-3">
                                <img
                                  src={
                                    isLectureCompleted
                                      ? assets.green_check
                                      : assets.play_icon
                                  }
                                  alt="status"
                                  className="mt-1 h-4 w-4 flex-shrink-0"
                                />

                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center justify-between gap-4">
                                    <p className="truncate text-sm text-gray-800 md:text-base">
                                      {lecture.lectureTitle ||
                                        `Lecture ${lectureIndex + 1}`}
                                    </p>

                                    <div className="flex flex-shrink-0 items-center gap-3">
                                      {lecture.lectureUrl ? (
                                        <button
                                          type="button"
                                          onClick={() =>
                                            handlePlayLecture(
                                              lecture,
                                              chapterIndex,
                                              lectureIndex,
                                            )
                                          }
                                          className="text-sm font-medium text-blue-600 transition-colors hover:text-blue-700"
                                        >
                                          Watch
                                        </button>
                                      ) : (
                                        <span className="text-sm text-red-500">
                                          No URL
                                        </span>
                                      )}

                                      <span className="text-sm text-gray-500">
                                        {humanizeDuration(
                                          lectureDuration * 60 * 1000,
                                          {
                                            units: ["h", "m"],
                                            round: true,
                                          },
                                        )}
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="mt-10 flex items-center gap-3 border-t py-6">
            <h3 className="text-lg font-bold text-gray-800">
              Rate this Course:
            </h3>
            <Rating initialRating={initRating} onRate={handleRate} />
          </div>
        </div>

        <div className="md:mt-10">
          <div className="overflow-hidden rounded-lg shadow-lg">
            <img
              src={courseData.courseThumbnail}
              alt={courseData.courseTitle || "Course thumbnail"}
              className="h-auto w-full"
            />
            <div className="bg-white p-6">
              <p className="text-center text-gray-600">
                Select a lecture to start watching
              </p>
            </div>
          </div>
        </div>
      </div>

      {playerData && (
        <VideoPlayer
          lecture={playerData}
          courseId={id}
          onClose={handleClose}
          showMarkComplete={true}
          onMarkComplete={markLectureCompleted}
          isCompleted={completedLectureIds.includes(playerData.lectureId)}
        />
      )}

      <Footer />
    </>
  );
}

export default Player;
