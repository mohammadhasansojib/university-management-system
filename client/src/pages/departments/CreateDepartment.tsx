import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import DashboardLayout from "../../components/layout/DashboardLayout.tsx";

const CreateDepartment = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/api/auth/departments`,
        { name }
      );

      navigate("/departments");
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
            Create Department
          </h1>

          {error && <p className="text-red-500 mb-4">{error}</p>}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Department Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border px-4 py-2 rounded-lg"
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="bg-[#12876F] hover:bg-[#0E6E5A] text-white py-3 rounded-lg font-medium"
            >
              {loading ? "Creating..." : "Create Department"}
            </button>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CreateDepartment;