import cookieParser from "cookie-parser";
import express from "express";
import cors from "cors";
import userRouter from "./routes/user.route.js";
import authRouter from "./routes/auth.route.js";
import siteRouter from "./routes/site.route.js"
import interventionRouter from "./routes/intervention.route.js";

const app = express()

app.use(express.json())
app.use(cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
    credentials: true,
}))
// app.use(cors())
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.get("/", (req, res)=>{
    res.status(200).json({
        message: "message hello here!!"
    })
})

app.use("/api/users", userRouter);
app.use("/api/auth", authRouter);
app.use("/api/site",  siteRouter)
app.use("/api/interventions", interventionRouter);



export default app
