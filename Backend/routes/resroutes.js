import express from "express";
import { sendres } from "../controller/res.js";

const router = express.Router();

router.post("/send", sendres);

export default router;
