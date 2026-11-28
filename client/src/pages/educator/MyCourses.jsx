import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import { useAppConfig } from "../../context/AppContext";
import { useAuth } from "../../context/AuthContext";
import Loading from "../../components/students/Loading";
import EmptySection from "../../components/common/EmptySection";
import { assets } from "../../assets/assets";

function MyCourses() {
  const { backendUrl } = useAppConfig();
  const navigate = useNavigate();
  const { isEducator, getToken } = useAuth();
  const [courses, setCourses] = useState(null);

  const fetchEduCourses = useCallback(async () => {
    try {
      const token = await getToken();

      const { data } = await axios.get(`${backendUrl}/api/educator/courses`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (data.status === "success") {
        setCourses(data.data.courses);
      }
    } catch (error) {
      toast.error(error.message);
    }
  }, [backendUrl, getToken]);

  useEffect(() => {
    if (!isEducator) return;
    fetchEduCourses();
  }, [isEducator, fetchEduCourses]);

  return courses ? (
    <div className="h-screen flex flex-col items-start justify-between md:p-8 md:pb-0 p-4 pb-0">
      <div className="w-full">
        <h2 className="pb-4 text-lg font-medium">My Courses</h2>

        <div className="flex flex-col items-center max-w-4xl w-full overflow-hidden rounded-md bg-white border border-gray-500/20">
          <table className="md:table-auto table-fixed w-full overflow-hidden">
            <thead className="text-gray-900 border-b border-gray-500/20 text-sm text-left">
              <tr>
                <th className="px-4 py-3 font-semibold truncate">
                  All Courses
                </th>
                <th className="px-4 py-3 font-semibold truncate text-center">
                  Students
                </th>
                <th className="px-4 py-3 font-semibold truncate text-center">
                  Published On
                </th>
              </tr>
            </thead>

            <tbody className="text-sm text-gray-500">
              {courses.length === 0 ? (
                <tr>
                  <td colSpan="3" className="p-0">
                    <EmptySection
                      imageSrc={assets.playfull_cat_vase}
                      title="No Courses Created"
                      description="You haven't created any courses yet. Start building your first course and share your knowledge!"
                      actionLabel="Create Your First Course"
                      onAction={() => navigate("/educator/add-course")}
                      size="md"
                    />
                  </td>
                </tr>
              ) : (
                courses.map((course) => (
                  <tr key={course._id} className="border-b border-gray-500/20">
                    <td className="md:px-4 pl-2 md:pl-4 py-3 flex items-center space-x-3 truncate">
                      <img
                        src={course.courseThumbnail}
                        alt="Course illustration"
                        className="w-16"
                      />
                      <span className="truncate hidden md:block">
                        {course.courseTitle}
                      </span>
                    </td>

                    <td className="px-4 py-3 text-center">
                      {course.enrolledStudents.length}
                    </td>

                    <td className="px-4 py-3 text-center">
                      {new Date(course.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* FreeLearn Badge */}
        {courses.length > 0 && (
          <p className="text-green-600 font-semibold mt-4 text-sm">
            ✅ All courses on FREELEARN are 100% free
          </p>
        )}
      </div>
    </div>
  ) : (
    <Loading />
  );
}

export default MyCourses;
