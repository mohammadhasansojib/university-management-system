import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import DashboardLayout from "../../components/layout/DashboardLayout.tsx";

interface Enrollment {
  id: number;
  studentid: number;
  courseid: number;
}

const EnrollmentList = () => {
  const navigate = useNavigate();
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEnrollments = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/auth/enrollments`
        );

        setEnrollments(res.data.data);
      } catch (error) {
        console.error("Error fetching enrollments:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEnrollments();
  }, []);

  return (
    <DashboardLayout>
      <div className="p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-[#222222]">
            Enrollments
          </h1>

          <button
            onClick={() => navigate("/enrollments/create")}
            className="bg-[#12876F] hover:bg-[#0E6E5A] text-white px-6 py-3 rounded-lg font-medium"
          >
            + Create Enrollment
          </button>
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg shadow overflow-x-auto">
          {loading ? (
            <p className="p-6">Loading...</p>
          ) : (
            <table className="min-w-full">
              <thead className="bg-[#F4F4F4]">
                <tr>
                  <th className="text-left px-6 py-4">ID</th>
                  <th className="text-left px-6 py-4">Student ID</th>
                  <th className="text-left px-6 py-4">Course ID</th>
                </tr>
              </thead>

              <tbody>
                {enrollments.map((enroll) => (
                  <tr
                    key={enroll.id}
                    className="border-t hover:bg-gray-50"
                  >
                    <td className="px-6 py-4">{enroll.id}</td>
                    <td className="px-6 py-4">{enroll.studentid}</td>
                    <td className="px-6 py-4">{enroll.courseid}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default EnrollmentList;