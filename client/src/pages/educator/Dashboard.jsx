import { useCallback, useEffect, useState } from "react";
import { useAppConfig } from "../../context/AppContext";
import { useAuth } from "../../context/AuthContext";
import { assets } from "../../assets/assets";
import Loading from "../../components/students/Loading";
import EmptySection from "../../components/common/EmptySection";
import { toast } from "react-toastify";
import axios from "axios";

function Dashboard() {
  const { backendUrl } = useAppConfig();
  const { isEducator, getToken } = useAuth();

  // null until the data is loaded
  const [dashboardData, setDashboardData] = useState(null);

  const fetchDashboardData = useCallback(async () => {
    try {
      const token = await getToken();

      const { data } = await axios.get(`${backendUrl}/api/educator/dashboard`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (data?.status === "success") {
        // Ensure safe defaults to prevent crash
        setDashboardData({
          enrolledStudentsData: Array.isArray(data?.data?.enrolledStudentsData)
            ? data.data.enrolledStudentsData
            : [],
          totalCourses: Number(data?.data?.totalCourses || 0),
        });
      } else {
        toast.error(data?.message || "Failed to load dashboard data.");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message || "Something went wrong.");
    }
  }, [backendUrl, getToken]);

  useEffect(() => {
    if (!isEducator) return;
    fetchDashboardData();
  }, [isEducator, fetchDashboardData]);

  // Loading state
  if (!dashboardData) return <Loading />;

  // Safe arrays
  const enrolledStudentsData = dashboardData.enrolledStudentsData || [];
  const totalCourses = dashboardData.totalCourses || 0;

  return (
    <div className="min-h-screen flex flex-col items-start justify-between gap-8 md:p-8 md:pb-0 p-4 pt-8 pb-0">
      <div className="space-y-5 w-full">
        {/* Stats Cards */}
        <div className="flex flex-wrap gap-5 items-center">
          {/* Total Enrollments */}
          <div className="flex items-center gap-3 shadow-card border border-pink-800 p-4 w-57 rounded-md">
            <img src={assets.patients_icon} className="p-1" alt="students" />
            <div>
              <p className="text-2xl font-medium text-gray-600">
                {enrolledStudentsData.length}
              </p>
              <p className="text-base text-gray-500">Total Enrollments</p>
            </div>
          </div>

          {/* Total Courses */}
          <div className="flex items-center gap-3 shadow-card border border-pink-800 p-4 w-58 rounded-md">
            <img src={assets.appointments_icon} className="p-1" alt="courses" />
            <div>
              <p className="text-2xl font-medium text-gray-600">{totalCourses}</p>
              <p className="text-base text-gray-500">Total Courses</p>
            </div>
          </div>

          {/* FREELEARN Badge */}
          <div className="flex items-center gap-3 shadow-card border border-green-700 p-4 w-57 rounded-md bg-green-50">
            <img src={assets.green_check} className="p-1 w-10" alt="free" />
            <div>
              <p className="text-lg font-semibold text-green-700">FREELEARN</p>
              <p className="text-base text-gray-500">100% Free Platform</p>
            </div>
          </div>
        </div>

        {/* Latest Enrollments */}
        <div>
          <h2 className="pb-4 text-lg font-medium">Latest Enrollments</h2>

          <div className="flex flex-col items-center max-w-4xl w-full overflow-hidden rounded-md bg-white border border-gray-500/20">
            <table className="table-fixed md:table-auto w-full overflow-hidden">
              <thead className="text-gray-900 border-b border-gray-500/20 text-sm text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold text-center hidden sm:table-cell">#</th>
                  <th className="px-4 py-3 font-semibold">Student Name</th>
                  <th className="px-4 py-3 font-semibold">Course Title</th>
                </tr>
              </thead>

              <tbody className="text-sm text-gray-500">
                {enrolledStudentsData.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="p-0">
                      <EmptySection
                        imageSrc={assets.cat}
                        title="No Recent Enrollments"
                        description="No students have enrolled in your courses recently. Keep promoting your content!"
                      />
                    </td>
                  </tr>
                ) : (
                  enrolledStudentsData.map((item, index) => {
                    const student = item?.student || {};
                    const studentName = student?.name || "Unknown Student";
                    const studentImage = student?.imageUrl || assets.user_icon;

                    return (
                      <tr key={item?._id || index} className="border-b border-gray-500/20">
                        <td className="px-4 py-3 text-center hidden sm:table-cell">{index + 1}</td>

                        <td className="md:px-4 px-2 py-3 flex items-center space-x-3">
                          <img
                            src={studentImage}
                            alt="Profile"
                            className="w-9 h-9 rounded-full object-cover"
                            onError={(e) => {
                              e.currentTarget.src = assets.user_icon;
                            }}
                          />
                          <span className="truncate">{studentName}</span>
                        </td>

                        <td className="px-4 py-3 truncate">{item?.courseTitle || "Unknown Course"}</td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
