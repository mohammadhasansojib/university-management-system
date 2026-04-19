import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import DashboardLayout from "../../components/layout/DashboardLayout.tsx";

interface Teacher {
  id: number;
  teacherid: string;
  users: {
    name: string;
    email: string;
  };
  departments: {
    name: string;
  };
}

const TeacherList = () => {
  const navigate = useNavigate();
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/auth/teachers`
        );

        setTeachers(res.data.data);
      } catch (error) {
        console.error("Error fetching teachers:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTeachers();
  }, []);

  return (
    <DashboardLayout>
      <div className="p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-[#222222]">
            Teachers
          </h1>

          <button
            onClick={() => navigate("/teachers/create")}
            className="bg-[#12876F] hover:bg-[#0E6E5A] text-white px-6 py-3 rounded-lg font-medium transition-all"
          >
            + Create Teacher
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
                  <th className="text-left px-6 py-4">Teacher ID</th>
                  <th className="text-left px-6 py-4">Name</th>
                  <th className="text-left px-6 py-4">Email</th>
                  <th className="text-left px-6 py-4">Department</th>
                </tr>
              </thead>

              <tbody>
                {teachers.map((teacher) => (
                  <tr
                    key={teacher.id}
                    className="border-t hover:bg-gray-50 transition"
                  >
                    <td className="px-6 py-4">
                      {teacher.teacherid}
                    </td>
                    <td className="px-6 py-4">
                      {teacher.users?.name}
                    </td>
                    <td className="px-6 py-4">
                      {teacher.users?.email}
                    </td>
                    <td className="px-6 py-4">
                      {teacher.departments?.name}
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

export default TeacherList;