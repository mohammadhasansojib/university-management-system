import express from "express"
import type { Request, Response } from "express"
import dotenv from "dotenv"
dotenv.config();
import {prisma} from "./lib/prisma"
import adminRouter from "./routes/admin.route"
import studentRouter from "./routes/student.route"
import teacherRouter from "./routes/teacher.route"
import departmentRouter from "./routes/department.route"
import courseRouter from "./routes/course.route"
import enrollmentRouter from "./routes/enrollment.route"
import resultRouter from "./routes/result.route"
import cors from "cors"

const app = express();

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({extended: false}));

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

    // const student = await prisma.students.create({
    //     data: {
    //         studentid,
    //         userid: user.id,
    //         departmentid,
    //         semester
    //     }
    // });

    const [user, student] = await prisma.$transaction(async (tx: any) => {
        const user = await tx.users.create({
            data: {
                name,
                email,
                password,
                role
            }
        });

        const student = await tx.students.create({
            data: {
                studentid,
                userid: user.id,
                departmentid,
                semester
            }
        });

        return [user, student];
    });

    // const student = await prisma.$transaction([
    //     prisma.users.create({
    //         data: {
    //             name,
    //             email,
    //             password,
    //             role
    //         }
    //     }),
    //     prisma.students.create({
    //         data: {
    //             studentid,
    //             userid,
    //             departmentid,
    //             semester
    //         }
    //     })
    // ])

    res.status(201).json({
        message: "registration successful",
        data: {
            user,
            student
        }
    })
})


app.get("/api/auth/users", async (req: Request, res: Response) => {
    const users = await prisma.users.findMany();

    return res.json(users)
})


const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running at port ${port}`));