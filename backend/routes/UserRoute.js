// backend/routes/UserRoute.js
import express from "express";
import { registerUser, loginUser } from "../controllers/userautho.js";

const userRouter = express.Router();

// POST /api/user/register
userRouter.post("/register", registerUser);

// POST /api/user/login
userRouter.post("/login", loginUser);

export default userRouter;
