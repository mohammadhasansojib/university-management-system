import express from "express"
import type { Request, Response } from "express"
import dotenv from "dotenv"
import {prisma} from "../lib/prisma"
import adminRouter from "./routes/admin.route"
import studentRouter from "./routes/student.route"
import teacherRouter from "./routes/teacher.route"
import departmentRouter from "./routes/department.route"
import courseRouter from "./routes/course.route"
import enrollmentRouter from "./routes/enrollment.route"
import resultRouter from "./routes/result.route"
dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended: false}));

// routes
app.use("/api", adminRouter, studentRouter, teacherRouter, departmentRouter, courseRouter, enrollmentRouter, resultRouter);

app.get("/", (req: Request, res: Response) => {
    res.json({message: "hello world"});
})


app.post("/api/auth/users", async (req: Request, res: Response) => {
    const {name, email, password, role} = req.body;
    const {studentid, userid, departmentid, semester} = req.body;

    // const user = await prisma.users.create({
    //     data: {
    //         name,
    //         email,
    //         password,
    //         role
    //     }
    // });

    const student = await prisma.$transaction([
        prisma.users.create({
            data: {
                name,
                email,
                password,
                role
            }
        }),
        prisma.students.create({
            data: {
                studentid,
                userid,
                departmentid,
                semester
            }
        })
    ])

    res.status(201).json({
        message: "registration successful",
        data: student
    })
})


app.get("/api/auth/users", async (req: Request, res: Response) => {
    const users = await prisma.users.findMany();

    return res.json(users)
})


const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running at port ${port}`));