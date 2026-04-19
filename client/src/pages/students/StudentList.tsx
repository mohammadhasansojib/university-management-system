import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import DashboardLayout from "../../components/layout/DashboardLayout.tsx";

interface Student {
  id: number;
  studentid: string;
  semester: string;
  users: {
    name: string;
    email: string;
  };
  departments: {
    name: string;
  };
}

const StudentList = () => {
  const navigate = useNavigate();
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/auth/students`
        );

        setStudents(res.data.data);
      } catch (error) {
        console.error("Error fetching students:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  return (
    <DashboardLayout>
      <div className="p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-[#222222]">
            Students
          </h1>

          <button
            onClick={() => navigate("/students/create")}
            className="bg-[#12876F] hover:bg-[#0E6E5A] text-white px-6 py-3 rounded-lg font-medium transition-all"
          >
            + Create Student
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
                  <th className="text-left px-6 py-4">Student ID</th>
                  <th className="text-left px-6 py-4">Name</th>
                  <th className="text-left px-6 py-4">Email</th>
                  <th className="text-left px-6 py-4">Department</th>
                  <th className="text-left px-6 py-4">Semester</th>
                </tr>
              </thead>

              <tbody>
                {students.map((student) => (
                  <tr
                    key={student.id}
                    className="border-t hover:bg-gray-50 transition"
                  >
                    <td className="px-6 py-4">
                      {student.studentid}
                    </td>
                    <td className="px-6 py-4">
                      {student.users?.name}
                    </td>
                    <td className="px-6 py-4">
                      {student.users?.email}
                    </td>
                    <td className="px-6 py-4">
                      {student.departments?.name}
                    </td>
                    <td className="px-6 py-4">
                      {student.semester}
                    </td>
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

export default StudentList;