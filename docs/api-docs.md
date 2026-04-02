# API Documentation

## Payloads

### Admin Creation

```js
{
  "name": "Admin Name",
  "email": "admin@example.com",
  "password": "123456"
}
```

### Student

```js
{
  "name": "Student Name",
  "email": "student@example.com",
  "password": "123456",
  "departmentId": 1,
  "semester": "Spring 2026"
}
```

### Teacher

```js
{
  "name": "Teacher Name",
  "email": "teacher@example.com",
  "password": "123456",
  "departmentId": 1
}
```

### Department

```js
{
	"name": "Department Name"
}
```

### Course

```js
{
  "coursename": "Course Name"
  "departmentid": 43
  "credits": 3
}
```

### Enrollment

```
{
	"studentid": Int
	"coursecode": Int
}
```

### Result

```
{
	"studentid": varchar,
	"coursecode": varchar,
	"marks": Integer
}
```