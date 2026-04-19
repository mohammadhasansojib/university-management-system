// src/components/layout/Sidebar.tsx
import React from "react";

interface SidebarProps {
  open: boolean;
  toggleSidebar: () => void;
}

// const navItems = ["Dashboard", "Profile", "Student", "Faculty", "Finance"];
const navItems = [
  {
    name: "Dashboard",
    url: "/"
  },
  // {
  //   name: "Profile",
  //   url: "/profile"
  // },
  {
    name: "Student",
    url: "/students"
  },
  {
    name: "Teacher",
    url: "/teachers"
  },
  {
    name: "Department",
    url: "/departments"
  },
  {
    name: "Course",
    url: "/courses"
  },
  {
    name: "Enrollment",
    url: "/enrollments"
  },
  {
    name: "Result",
    url: "/results"
  },
];

const Sidebar: React.FC<SidebarProps> = ({ open }) => {
  return (
    <aside
      className={`bg-[#0F7A63] text-white w-60 p-6 flex flex-col transition-all duration-200 ${
        open ? "block" : "hidden md:block"
      }`}
    >
      {/* Logo */}
      <div className="text-3xl font-bold tracking-widest mb-12">LOGO</div>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col gap-4">
        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.url}
            className="bg-[#12876F] hover:bg-[#0E6E5A] rounded-lg px-4 py-3 text-lg font-medium transition-colors duration-200"
          >
            {item.name}
          </a>
        ))}
      </nav>

      {/* Logout */}
      <button className="mt-auto bg-[#12876F] hover:bg-[#0E6E5A] rounded-lg px-4 py-3 text-lg font-medium transition-colors duration-200">
        Logout →
      </button>
    </aside>
  );
};

export default Sidebar;