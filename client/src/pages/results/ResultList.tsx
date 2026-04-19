import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import DashboardLayout from "../../components/layout/DashboardLayout.tsx";

interface Result {
  id: number;
  studentid: number;
  courseid: number;
  marks: number;
  grade: string;
}

const ResultList = () => {
  const navigate = useNavigate();
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/auth/results`
        );

        setResults(res.data.data);
      } catch (error) {
        console.error("Error fetching results:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, []);

  return (
    <DashboardLayout>
      <div className="p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-[#222222]">
            Results
          </h1>

          <button
            onClick={() => navigate("/results/create")}
            className="bg-[#12876F] hover:bg-[#0E6E5A] text-white px-6 py-3 rounded-lg font-medium"
          >
            + Create Result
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
                  <th className="text-left px-6 py-4">Marks</th>
                  <th className="text-left px-6 py-4">Grade</th>
                </tr>
              </thead>

              <tbody>
                {results.map((result) => (
                  <tr
                    key={result.id}
                    className="border-t hover:bg-gray-50"
                  >
                    <td className="px-6 py-4">{result.id}</td>
                    <td className="px-6 py-4">{result.studentid}</td>
                    <td className="px-6 py-4">{result.courseid}</td>
                    <td className="px-6 py-4">{result.marks}</td>
                    <td className="px-6 py-4">{result.grade}</td>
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

export default ResultList;