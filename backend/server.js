// backend/server.js
import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/mongodb.js";
import userRouter from "./routes/UserRoute.js"; // <- capital U
import doctorRouter from "./routes/DoctorRoute.js";

dotenv.config();

// app config
const app = express();
const port = process.env.PORT || 4000;

// connect to DB
connectDB();

// middlewares
app.use(express.json());
app.use("/api/doctor", doctorRouter);

// API endpoints
// localhost:4000/api/user/register
// localhost:4000/api/user/login
app.use("/api/user", userRouter);

app.get("/", (req, res) => {
  res.send("API Working is fine ✅");
});

// app start
app.listen(port, () => console.log(`Server started on PORT: ${port}`));
