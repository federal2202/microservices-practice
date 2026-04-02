import express, {Request, Response} from "express";
import cors from "cors";


const app = express();
app.use(cors({
    origin: ["http://localhost:3000", "http://localhost:3002"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}))

app.listen(8000, () => {
    console.log("Product service is running on port 8000");
})


app.get("/health", (req: Request, res: Response) => {
    return res.status(200).json({
        status: "ok",
        uptime: process.uptime(),
        time: Date.now()
    })
})