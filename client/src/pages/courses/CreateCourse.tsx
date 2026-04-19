import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import DashboardLayout from "../../components/layout/DashboardLayout.tsx";

interface Department {
  id: number;
  name: string;
}

const CreateCourse = () => {
  const navigate = useNavigate();

  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    coursename: "",
    departmentid: "",
    credits: "",
  });

  // fetch departments
  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/auth/departments`
        );
        setDepartments(res.data.data);
      } catch (error) {
        console.error("Failed to fetch departments", error);
      }
    };

    fetchDepartments();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/api/auth/courses`,
        {
          coursename: formData.coursename,
          departmentid: Number(formData.departmentid),
          credits: Number(formData.credits),
        }
      );

      navigate("/courses");
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message || "Something went wrong");
      } else {
        setError("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="p-8 flex justify-center">
        <div className="w-full max-w-lg bg-white rounded-lg shadow p-8">
          <h1 className="text-3xl font-bold mb-6 text-[#222222]">
            Create Course
          </h1>

          {error && <p className="text-red-500 mb-4">{error}</p>}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Course Name */}
            <input
              type="text"
              name="coursename"
              placeholder="Course Name"
              value={formData.coursename}
              onChange={handleChange}
              className="border px-4 py-2 rounded-lg"
              required
            />

            {/* Department */}
            <select
              name="departmentid"
              value={formData.departmentid}
              onChange={handleChange}
              className="border px-4 py-2 rounded-lg"
              required
            >
              <option value="">Select Department</option>
              {departments.map((dept) => (
                <option key={dept.id} value={dept.id}>
                  {dept.name}
                </option>
              ))}
            </select>

            {/* Credits */}
            <input
              type="number"
              name="credits"
              placeholder="Credits"
              value={formData.credits}
              onChange={handleChange}
              className="border px-4 py-2 rounded-lg"
              required
            />

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="bg-[#12876F] hover:bg-[#0E6E5A] text-white py-3 rounded-lg font-medium"
            >
              {loading ? "Creating..." : "Create Course"}
            </button>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CreateCourse;