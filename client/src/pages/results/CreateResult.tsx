import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import DashboardLayout from "../../components/layout/DashboardLayout.tsx";

const CreateResult = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    studentid: "",
    coursecode: "",
    marks: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const marks = Number(formData.marks);

    // basic validation
    if (marks < 0 || marks > 100) {
      setError("Marks must be between 0 and 100");
      setLoading(false);
      return;
    }

    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/api/auth/results`,
        {
          studentid: formData.studentid,
          coursecode: formData.coursecode,
          marks,
        }
      );

      navigate("/results");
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
            Create Result
          </h1>

          {error && <p className="text-red-500 mb-4">{error}</p>}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Student ID */}
            <input
              type="text"
              name="studentid"
              placeholder="Student ID (10-digit)"
              value={formData.studentid}
              onChange={handleChange}
              className="border px-4 py-2 rounded-lg"
              required
            />

            {/* Course Code */}
            <input
              type="text"
              name="coursecode"
              placeholder="Course Code"
              value={formData.coursecode}
              onChange={handleChange}
              className="border px-4 py-2 rounded-lg"
              required
            />

            {/* Marks */}
            <input
              type="number"
              name="marks"
              placeholder="Marks (0-100)"
              value={formData.marks}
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
              {loading ? "Creating..." : "Create Result"}
            </button>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CreateResult;