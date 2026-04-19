// src/components/layout/DashboardLayout.tsx
import React, { useState } from "react";
import Sidebar from "./Sidebar.tsx";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar open={sidebarOpen} toggleSidebar={toggleSidebar} />
      <div className="flex-1 flex flex-col">
        {/* Optional Topbar */}
        <header className="bg-white shadow p-4 flex items-center justify-between">
          <button
            className="text-gray-700 md:hidden"
            onClick={toggleSidebar}
          >
            ☰
          </button>
          <h2 className="text-xl font-bold">Dashboard</h2>
        </header>
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;