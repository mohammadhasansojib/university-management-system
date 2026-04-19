# University Management System

## Project Structure

```
src/
  components/
    ui/
      Button.tsx
      Input.tsx
      Table.tsx
      Card.tsx
    layout/
      Sidebar.tsx
      Topbar.tsx
      DashboardLayout.tsx

  pages/
    auth/
      Login.tsx
    dashboard/
      Dashboard.tsx
    admins/
      AdminList.tsx
      CreateAdmin.tsx
    students/
      StudentList.tsx
      CreateStudent.tsx
    teachers/
      TeacherList.tsx
      CreateTeacher.tsx
    departments/
      DepartmentList.tsx
      CreateDepartment.tsx
    courses/
      CourseList.tsx
      CreateCourse.tsx
    enrollments/
      EnrollmentList.tsx
      CreateEnrollment.tsx
    results/
      ResultList.tsx
      CreateResult.tsx

  services/
    api.ts
    admin.service.ts
    student.service.ts
    teacher.service.ts
    department.service.ts
    course.service.ts
    enrollment.service.ts
    result.service.ts

  routes/
    AppRoutes.tsx

  types/
    index.ts

  App.tsx
  main.tsx
```