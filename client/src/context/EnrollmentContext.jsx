/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { useAuth as useClerkAuth } from "@clerk/clerk-react";
import axios from "axios";
import { toast } from "react-toastify";
import { useAppConfig } from "./AppContext";

const EnrollmentContext = createContext();

export const EnrollmentProvider = ({ children }) => {
  const { getToken, isLoaded, isSignedIn } = useClerkAuth();
  const { backendUrl } = useAppConfig();

  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchEnrolledCourses = useCallback(async () => {
    if (!isLoaded) {
      setLoading(true);
      return;
    }

    try {
      setLoading(true);

      if (!isSignedIn) {
        setEnrolledCourses([]);
        return;
      }

      const token = await getToken();
      if (!token) {
        setEnrolledCourses([]);
        return;
      }

      const { data } = await axios.get(
        `${backendUrl}/api/user/enrolled-courses`,
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      if (data?.status === "success") {
        const courses = Array.isArray(data.data.enrolledCourses)
          ? data.data.enrolledCourses
          : [];
        setEnrolledCourses([...courses].reverse());
      } else {
        throw new Error(data.message || "Failed to fetch enrollments");
      }
    } catch (error) {
      console.error("Failed to fetch enrollments:", error);
      setEnrolledCourses([]);
      toast.error("Failed to load enrolled courses");
    } finally {
      setLoading(false);
    }
  }, [backendUrl, getToken, isLoaded, isSignedIn]);

  useEffect(() => {
    fetchEnrolledCourses();
  }, [fetchEnrolledCourses]);

  const value = {
    enrolledCourses,
    loading,
    refetchEnrollments: fetchEnrolledCourses,
  };

  return (
    <EnrollmentContext.Provider value={value}>
      {children}
    </EnrollmentContext.Provider>
  );
};

export const useEnrollments = () => {
  const context = useContext(EnrollmentContext);
  if (!context) {
    throw new Error("useEnrollments must be used within EnrollmentProvider");
  }
  return context;
};
