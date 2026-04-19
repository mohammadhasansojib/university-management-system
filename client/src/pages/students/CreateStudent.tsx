import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import DashboardLayout from "../../components/layout/DashboardLayout.tsx";

interface Department {
  id: number;
  name: string;
}

const CreateStudent = () => {
  const navigate = useNavigate();

  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    departmentId: "",
    semester: "",
  });

  // Fetch departments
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
        `${import.meta.env.VITE_API_URL}/api/auth/students`,
        {
          ...formData,
          departmentId: Number(formData.departmentId),
        }
      );

      navigate("/students");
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
            Create Student
          </h1>

          {error && <p className="text-red-500 mb-4">{error}</p>}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Name */}
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              className="border px-4 py-2 rounded-lg"
              required
            />

            {/* Email */}
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="border px-4 py-2 rounded-lg"
              required
            />

            {/* Password */}
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="border px-4 py-2 rounded-lg"
              required
            />

            {/* Department Dropdown */}
            <select
              name="departmentId"
              value={formData.departmentId}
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

            {/* Semester Dropdown */}
            <select
              name="semester"
              value={formData.semester}
              onChange={handleChange}
              className="border px-4 py-2 rounded-lg"
              required
            >
              <option value="">Select Semester</option>
              <option value="Spring 2024">Spring 2024</option>
              <option value="Fall 2024">Fall 2024</option>
              <option value="Spring 2025">Spring 2025</option>
              <option value="Fall 2025">Fall 2025</option>
              <option value="Spring 2026">Spring 2026</option>
              <option value="Fall 2026">Fall 2026</option>
            </select>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="bg-[#12876F] hover:bg-[#0E6E5A] text-white py-3 rounded-lg font-medium"
            >
              {loading ? "Creating..." : "Create Student"}
            </button>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CreateStudent;