// backend/routes/DoctorRoute.js
import express from "express";
import { registerDoctor, loginDoctor } from "../controllers/doctorautho.js";

const doctorRouter = express.Router();

doctorRouter.post("/register", registerDoctor);
doctorRouter.post("/login", loginDoctor);

export default doctorRouter;
