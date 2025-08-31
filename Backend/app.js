import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { dbConnection } from "./Database/dbconnection.js";  
import { errormiddleware } from "./error/error.js";
import resroutes from "./routes/resroutes.js";


const app = express();

dotenv.config({ path: "./config/config.env" });

app.use(cors({
    origin: process.env.frontend_url,
    methods: "POST",
    credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api", resroutes);


dbConnection();

app.use(errormiddleware);

export default app;
