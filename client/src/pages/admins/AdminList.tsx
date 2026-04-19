import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import DashboardLayout from "../../components/layout/DashboardLayout.tsx";

interface Admin {
  id: number;
  userid: number;
  users: {
    id: number;
    name: string;
    email: string;
    createdat: string
  };
}

const AdminList = () => {
  const navigate = useNavigate();
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdmins = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/auth/admins`
        );

        // IMPORTANT: data.data
        setAdmins(res.data.data);
      } catch (error) {
        console.error("Error fetching admins:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAdmins();
  }, []);

  return (
    <DashboardLayout>
      <div className="p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-[#222222]">Admins</h1>
          <button
            onClick={() => navigate("/admins/create")}
            className="bg-[#12876F] hover:bg-[#0E6E5A] text-white px-6 py-3 rounded-lg font-medium transition-all"
          >
            + Create Admin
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
                  <th className="text-left px-6 py-4">Name</th>
                  <th className="text-left px-6 py-4">Email</th>
                  <th className="text-left px-6 py-4">Created At</th>
                </tr>
              </thead>
              <tbody>
                {admins.map((admin) => (
                  <tr
                    key={admin.id}
                    className="border-t hover:bg-gray-50 transition"
                  >
                    <td className="px-6 py-4">{admin.id}</td>
                    <td className="px-6 py-4">
                      {admin.users?.name}
                    </td>
                    <td className="px-6 py-4">
                      {admin.users?.email}
                    </td>
                    <td className="px-6 py-4">
                      {new Date(admin.users?.createdat).toLocaleDateString()}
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

export default AdminList;