import { BrowserRouter, Routes, Route } from "react-router";

import Dashboard from "../pages/dashboard/Dashboard.tsx";

// Admins
import AdminList from "../pages/admins/AdminList.tsx";
import CreateAdmin from "../pages/admins/CreateAdmin.tsx";

// Students
import StudentList from "../pages/students/StudentList.tsx";
import CreateStudent from "../pages/students/CreateStudent.tsx";

// Teachers
import TeacherList from "../pages/teachers/TeacherList.tsx";
import CreateTeacher from "../pages/teachers/CreateTeacher.tsx";

// Departments
import DepartmentList from "../pages/departments/DepartmentList.tsx";
import CreateDepartment from "../pages/departments/CreateDepartment.tsx";

// Courses
import CourseList from "../pages/courses/CourseList.tsx";
import CreateCourse from "../pages/courses/CreateCourse.tsx";

// Enrollments
import EnrollmentList from "../pages/enrollments/EnrollmentList.tsx";
import CreateEnrollment from "../pages/enrollments/CreateEnrollment.tsx";

// Results
import ResultList from "../pages/results/ResultList.tsx";
import CreateResult from "../pages/results/CreateResult.tsx";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Dashboard */}
        <Route path="/" element={<Dashboard />} />

        {/* Admins */}
        <Route path="/admins" element={<AdminList />} />
        <Route path="/admins/create" element={<CreateAdmin />} />

        {/* Students */}
        <Route path="/students" element={<StudentList />} />
        <Route path="/students/create" element={<CreateStudent />} />

        {/* Teachers */}
        <Route path="/teachers" element={<TeacherList />} />
        <Route path="/teachers/create" element={<CreateTeacher />} />

        {/* Departments */}
        <Route path="/departments" element={<DepartmentList />} />
        <Route path="/departments/create" element={<CreateDepartment />} />

        {/* Courses */}
        <Route path="/courses" element={<CourseList />} />
        <Route path="/courses/create" element={<CreateCourse />} />

        {/* Enrollments */}
        <Route path="/enrollments" element={<EnrollmentList />} />
        <Route path="/enrollments/create" element={<CreateEnrollment />} />

        {/* Results */}
        <Route path="/results" element={<ResultList />} />
        <Route path="/results/create" element={<CreateResult />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;