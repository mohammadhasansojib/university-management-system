import express from "express"
import type { Request, Response } from "express"
import dotenv from "dotenv"
dotenv.config();

const app = express();

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
    res.json({message: "hello world"});
})




const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running at port ${port}`));