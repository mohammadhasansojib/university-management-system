# University Management System API Documentation

Base URL: `https://api-uu.onrender.com`  
Content-Type: application/json

---

# Standard Response Format

Success Response

```
{
  "success": true,
  "message": "Some message",
  "data": {}
}
```

Error Response

```
{
  "success": false,
  "message": "Error message"
}
```

---

# Models

admins  
students  
teachers  
departments  
courses  
enrollments  
result

---

# ADMINS

## Create Admin

POST /api/auth/admins

Payload

```
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "123456"
}
```

Response

```
{
  "success": true,
  "message": "Admin created successfully",
  "data": {
    "id": 1,
    "userid": 1
  }
}
```

---

## Get All Admins

GET /api/auth/admins

Response

```
{
  "success": true,
  "data": [
    {
      "id": 1,
      "userid": 1,
      "users": {
        "id": 1,
        "name": "John Doe",
        "email": "john@example.com",
        "role": "ADMIN"
      }
    }
  ]
}
```

---

## Get Admin By ID

GET /api/auth/admins/:id

Response

```
{
  "success": true,
  "data": {
    "id": 1,
    "userid": 1,
    "users": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "role": "ADMIN"
    }
  }
}
```

---

# STUDENTS

## Create Student

POST /api/auth/students

Payload

```
{
  "name": "Alice",
  "email": "alice@example.com",
  "password": "123456",
  "departmentid": 1,
  "semester": "Spring 2025"
}
```

Response

```
{
  "success": true,
  "message": "Student created successfully",
  "data": {
    "id": 1,
    "studentid": "1234567890",
    "userid": 2,
    "departmentid": 1,
    "semester": "Spring 2025"
  }
}
```

---

## Get All Students

GET /api/auth/students

Response

```
{
  "success": true,
  "data": [
    {
      "id": 1,
      "studentid": "1234567890",
      "semester": "Spring 2025",
      "departmentid": 1,
      "users": {
        "id": 2,
        "name": "Alice",
        "email": "alice@example.com",
        "role": "STUDENT"
      }
    }
  ]
}
```

---

## Get Student By ID

GET /api/auth/students/:id

Response

```
{
  "success": true,
  "data": {
    "id": 1,
    "studentid": "1234567890",
    "semester": "Spring 2025",
    "departmentid": 1,
    "users": {
      "id": 2,
      "name": "Alice",
      "email": "alice@example.com",
      "role": "STUDENT"
    }
  }
}
```

---

# TEACHERS

## Create Teacher

POST /api/auth/teachers

Payload

```
{
  "name": "Bob",
  "email": "bob@example.com",
  "password": "123456",
  "departmentid": 1
}
```

Response

```
{
  "success": true,
  "message": "Teacher created successfully",
  "data": {
    "id": 1,
    "teacherid": "9876543210",
    "userid": 3,
    "departmentid": 1
  }
}
```

---

## Get All Teachers

GET /api/auth/teachers

Response

```
{
  "success": true,
  "data": [
    {
      "id": 1,
      "teacherid": "9876543210",
      "departmentid": 1,
      "users": {
        "id": 3,
        "name": "Bob",
        "email": "bob@example.com",
        "role": "TEACHER"
      }
    }
  ]
}
```

---

## Get Teacher By ID

GET /api/auth/teachers/:id

Response

```
{
  "success": true,
  "data": {
    "id": 1,
    "teacherid": "9876543210",
    "departmentid": 1,
    "users": {
      "id": 3,
      "name": "Bob",
      "email": "bob@example.com",
      "role": "TEACHER"
    }
  }
}
```

---

# DEPARTMENTS

## Create Department

POST /api/auth/departments

Payload

```
{
  "name": "Computer Science"
}
```

Response

```
{
  "success": true,
  "message": "Department created successfully",
  "data": {
    "id": 1,
    "name": "Computer Science"
  }
}
```

---

## Get All Departments

GET /api/auth/departments

Response

```
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Computer Science"
    }
  ]
}
```

---

## Get Department By ID

GET /api/auth/departments/:id

Response

```
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Computer Science"
  }
}
```

---

# COURSES

## Create Course

POST /api/auth/courses

Payload

```
{
  "coursename": "Algorithms",
  "departmentid": 1,
  "credits": 3
}
```

Response

```
{
  "success": true,
  "message": "Course created successfully",
  "data": {
    "id": 1,
    "coursecode": "ComputerScience12345",
    "coursename": "Algorithms",
    "departmentid": 1,
    "credits": 3
  }
}
```

---

## Get All Courses

GET /api/auth/courses

Response

```
{
  "success": true,
  "data": [
    {
      "id": 1,
      "coursecode": "ComputerScience12345",
      "coursename": "Algorithms",
      "departmentid": 1,
      "credits": 3
    }
  ]
}
```

---

## Get Course By ID

GET /api/auth/courses/:id

Response

```
{
  "success": true,
  "data": {
    "id": 1,
    "coursecode": "ComputerScience12345",
    "coursename": "Algorithms",
    "departmentid": 1,
    "credits": 3
  }
}
```

---

# ENROLLMENTS

## Create Enrollment

POST /api/auth/enrollments

Payload

```
{
  "studentid": "1234567890",
  "coursecode": "ComputerScience12345"
}
```

Response

```
{
  "success": true,
  "message": "Enrollment created successfully",
  "data": {
    "id": 1,
    "studentid": 1,
    "courseid": 1
  }
}
```

---

## Get All Enrollments

GET /api/auth/enrollments

Response

```
{
  "success": true,
  "data": [
    {
      "id": 1,
      "studentid": 1,
      "courseid": 1
    }
  ]
}
```

---

## Get Enrollment By ID

GET /api/auth/enrollments/:id

Response

```
{
  "success": true,
  "data": {
    "id": 1,
    "studentid": 1,
    "courseid": 1
  }
}
```

---

## Get Enrollments By Student

GET /api/auth/enrollments/student/:studentid

Response

```
{
  "success": true,
  "data": [
    {
      "id": 1,
      "studentid": 1,
      "courseid": 1
    }
  ]
}
```

---

## Get Enrollments By Course

GET /api/auth/enrollments/course/:coursecode

Response

```
{
  "success": true,
  "data": [
    {
      "id": 1,
      "studentid": 1,
      "courseid": 1
    }
  ]
}
```

---

# RESULT

## Create Result

POST /api/auth/results

Payload

```
{
  "studentid": "1234567890",
  "coursecode": "ComputerScience12345",
  "marks": 85,
  "grade": "A"
}
```

or

```
{
  "studentid": "1234567890",
  "coursecode": "ComputerScience12345",
  "marks": 85
}
```

Response

```
{
  "success": true,
  "message": "Result created successfully",
  "data": {
    "id": 1,
    "studentid": 1,
    "courseid": 1,
    "marks": 85,
    "grade": "A"
  }
}
```

---

## Get All Results

GET /api/auth/results

Response

```
{
  "success": true,
  "data": [
    {
      "id": 1,
      "studentid": 1,
      "courseid": 1,
      "marks": 85,
      "grade": "A"
    }
  ]
}
```

---

## Get Result By ID

GET /api/auth/results/:id

Response

```
{
  "success": true,
  "data": {
    "id": 1,
    "studentid": 1,
    "courseid": 1,
    "marks": 85,
    "grade": "A"
  }
}
```

---

## Get Results By Student

GET /api/auth/results/student/:studentid

Response

```
{
  "success": true,
  "data": [
    {
      "id": 1,
      "studentid": 1,
      "courseid": 1,
      "marks": 85,
      "grade": "A"
    }
  ]
}
```

---

## Get Results By Course

GET /api/auth/results/course/:coursecode

Response

```
{
  "success": true,
  "data": [
    {
      "id": 1,
      "studentid": 1,
      "courseid": 1,
      "marks": 85,
      "grade": "A"
    }
  ]
}
```

---

## Get Specific Student Course Result

GET /api/auth/results?studentid=1234567890&coursecode=ComputerScience12345

Response

```
{
  "success": true,
  "data": {
    "id": 1,
    "studentid": 1,
    "courseid": 1,
    "marks": 85,
    "grade": "A"
  }
}
```