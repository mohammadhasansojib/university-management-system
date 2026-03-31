# Project Specification

## Tech Stack

* Backend
    - NodeJS
    - ExpressJS
    - Typescript
* Database
    - Supabase(free tier)
* Validation
    - Zod
* ORM
    - Prisma
* Auth
    - JWT

## Architecture

```

university-management-system/
├── docs/
│   ├── api-docs.md
│   └── learning-log.md
├── lib/
│   └── prisma.ts
├── prisma/
│   ├── migrations/
│   │   └── 0_init/
│   │       └── migration.sql
│   └── schema.prisma
├── src/
│   ├── controllers/
│   │   ├── admin.controller.ts
│   │   ├── course.controller.ts
│   │   ├── department.controller.ts
│   │   ├── enrollment.controller.ts
│   │   ├── result.controller.ts
│   │   ├── student.controller.ts
│   │   └── teacher.controller.ts
│   ├── routes/
│   │   ├── admin.route.ts
│   │   ├── course.route.ts
│   │   ├── department.route.ts
│   │   ├── enrollment.route.ts
│   │   ├── result.route.ts
│   │   ├── student.route.ts
│   │   └── teacher.route.ts
│   ├── services/
│   └── server.ts
├── .env
├── .gitignore
├── package-lock.json
├── package.json
├── prisma.config.ts
├── Readme.md
└── tsconfig.json

```

## Prisma models

```
model admins {
  id     Int   @id @default(autoincrement())
  userid Int
  users  users @relation(fields: [userid], references: [id], onDelete: NoAction, onUpdate: NoAction, map: "fk_userid")
}

model courses {
  id           Int           @id @default(autoincrement())
  coursecode   String        @unique
  coursename   String
  departmentid Int
  credits      Int
  departments  departments   @relation(fields: [departmentid], references: [id], onDelete: NoAction, onUpdate: NoAction, map: "fk_departmentid")
  enrollments  enrollments[]
  result       result[]
}

model departments {
  id       Int        @id @default(autoincrement())
  name     String
  courses  courses[]
  students students[]
  teachers teachers[]
}

model enrollments {
  id        Int      @id @default(autoincrement())
  studentid Int
  courseid  Int
  courses   courses  @relation(fields: [courseid], references: [id], onDelete: NoAction, onUpdate: NoAction, map: "fk_courseid")
  students  students @relation(fields: [studentid], references: [id], onDelete: NoAction, onUpdate: NoAction, map: "fk_studentid")
}

model result {
  id        Int      @id @default(autoincrement())
  studentid Int
  courseid  Int
  marks     Float?
  grade     String
  courses   courses  @relation(fields: [courseid], references: [id], onDelete: NoAction, onUpdate: NoAction, map: "fk_courseid")
  students  students @relation(fields: [studentid], references: [id], onDelete: NoAction, onUpdate: NoAction, map: "fk_studentid")
}

model students {
  id           Int           @id @default(autoincrement())
  studentid    String        @unique @db.VarChar(255)
  userid       Int
  departmentid Int
  semester     String
  enrollments  enrollments[]
  result       result[]
  departments  departments   @relation(fields: [departmentid], references: [id], onDelete: NoAction, onUpdate: NoAction, map: "fk_departmentid")
  users        users         @relation(fields: [userid], references: [id], onDelete: NoAction, onUpdate: NoAction, map: "fk_userid")
}

model teachers {
  id           Int         @id @default(autoincrement())
  teacherid    String      @unique @db.VarChar(255)
  userid       Int
  departmentid Int
  departments  departments @relation(fields: [departmentid], references: [id], onDelete: NoAction, onUpdate: NoAction, map: "fk_departmentid")
  users        users       @relation(fields: [userid], references: [id], onDelete: NoAction, onUpdate: NoAction, map: "fk_userid")
}

model users {
  id        Int        @id @unique @default(autoincrement())
  name      String
  email     String     @unique
  password  String
  role      role
  createdat DateTime?  @default(now()) @db.Date
  admins    admins[]
  students  students[]
  teachers  teachers[]
}

enum role {
  ADMIN
  TEACHER
  STUDENT
}

```