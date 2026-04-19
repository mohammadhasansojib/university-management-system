import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout.tsx";
import StatCard from "../../components/ui/StatCard.tsx";
import axios from "axios";

const Dashboard = () => {
  const [totalStudents, setTotalStudents] = useState(0);
  const [totalTeachers, setTotalTeachers] = useState(0);
  const [totalDepartments, setTotalDepartments] = useState(0);
  const [totalCourses, setTotalCourses] = useState(0);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const [studentsRes, teachersRes, departmentsRes, coursesRes] =
          await Promise.all([
            axios.get(`${import.meta.env.VITE_API_URL}/api/auth/students`),
            axios.get(`${import.meta.env.VITE_API_URL}/api/auth/teachers`),
            axios.get(`${import.meta.env.VITE_API_URL}/api/auth/departments`),
            axios.get(`${import.meta.env.VITE_API_URL}/api/auth/courses`),
          ]);

        setTotalStudents(Array.isArray(studentsRes.data.data) ? studentsRes.data.data.length : 0);
        setTotalTeachers(Array.isArray(teachersRes.data.data) ? teachersRes.data.data.length : 0);
        setTotalDepartments(Array.isArray(departmentsRes.data.data) ? departmentsRes.data.data.length : 0);
        setTotalCourses(Array.isArray(coursesRes.data.data) ? coursesRes.data.data.length : 0);

        // setTotalStudents(studentsRes.data.data.length);
        // setTotalTeachers(teachersRes.data.data.length);
        // setTotalDepartments(departmentsRes.data.data.length);
        // setTotalCourses(coursesRes.data.data.length);
      } catch (error) {
        console.error("Error fetching counts:", error);
      }
    };

    fetchCounts();
  }, []);

  return (
    <DashboardLayout>
      <div className="p-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard label="Total Students" value={totalStudents} />
          <StatCard label="Total Teachers" value={totalTeachers} />
          <StatCard label="Total Departments" value={totalDepartments} />
          <StatCard label="Total Courses" value={totalCourses} />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;