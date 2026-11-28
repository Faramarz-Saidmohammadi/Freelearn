import { useEffect, useState } from "react";
import Loading from "../../components/students/Loading";
import { useAppConfig } from "../../context/AppContext";
import { useAuth } from "../../context/AuthContext";
import axios from "axios";
import { toast } from "react-toastify";
import EmptySection from "../../components/common/EmptySection";
import { assets } from "../../assets/assets";

function StudentsEnrolled() {
  // ✅ use [] not null (safe)
  const [enrolledStudents, setEnrolledStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const { backendUrl } = useAppConfig();
  const { getToken, isEducator } = useAuth();

  const fetchEnrolledStudents = async () => {
    try {
      setLoading(true);

      const token = await getToken();

      const { data } = await axios.get(
        `${backendUrl}/api/educator/enrolled-students`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (data?.status === "success") {
        // ✅ FIX: backend returns enrolledStudentsData not enrolledStudents
        const list = data?.data?.enrolledStudentsData;

        setEnrolledStudents(Array.isArray(list) ? [...list].reverse() : []);
      } else {
        toast.error(data?.message || "Failed to load enrolled students.");
        setEnrolledStudents([]);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
      setEnrolledStudents([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isEducator) return;
    fetchEnrolledStudents();
  }, [isEducator]);

  if (loading) return <Loading />;

  return (
    <div className="min-h-screen flex flex-col items-start justify-between md:p-8 md:pb-0 p-4 pt-8 pb-0">
      <div className="flex flex-col items-center max-w-4xl w-full overflow-hidden rounded-md bg-white border border-gray-500/20">
        <table className="table-fixed md:table-auto w-full overflow-hidden pb-4">
          <thead className="text-gray-900 border-b border-gray-500/20 text-sm text-left">
            <tr>
              <th className="px-4 py-3 font-semibold text-center hidden sm:table-cell">
                #
              </th>
              <th className="px-4 py-3 font-semibold">Student Name</th>
              <th className="px-4 py-3 font-semibold">Course Title</th>
              <th className="px-4 py-3 font-semibold hidden sm:table-cell">
                Date
              </th>
            </tr>
          </thead>

          <tbody className="text-sm text-gray-500">
            {enrolledStudents.length === 0 ? (
              <tr>
                <td colSpan="4" className="p-0">
                  <EmptySection
                    imageSrc={assets.student}
                    title="No Students Enrolled Yet"
                    description="No students have enrolled in your courses yet. Keep creating quality content and they will come!"
                    size="md"
                  />
                </td>
              </tr>
            ) : (
              enrolledStudents.map((item, index) => {
                const student = item?.student || {};
                const studentName = student?.name || "Unknown Student";
                const studentImage =
                  student?.imageUrl || assets.user_default || assets.student;

                return (
                  <tr key={item?._id || index} className="border-b border-gray-500/20">
                    <td className="px-4 py-3 text-center hidden sm:table-cell">
                      {index + 1}
                    </td>

                    <td className="md:px-4 px-2 py-3 flex items-center space-x-3">
                      <img
                        src={studentImage}
                        alt="Student"
                        className="w-8 h-9 rounded-full object-cover"
                        onError={(e) => {
                          e.currentTarget.src =
                            assets.user_default || assets.student;
                        }}
                      />
                      <span className="truncate">{studentName}</span>
                    </td>

                    <td className="px-4 py-3 truncate">
                      {item?.courseTitle || "Unknown Course"}
                    </td>

                    <td className="px-4 py-3 hidden sm:table-cell">
                      {item?.purchaseDate
                        ? new Date(item.purchaseDate).toLocaleDateString()
                        : "--"}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StudentsEnrolled;
