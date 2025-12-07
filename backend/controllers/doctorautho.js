import Doctor from "../models/doctor.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

// REGISTER DOCTOR
export const registerDoctor = async (req, res) => {
  try {
    console.log("📩 Doctor register request body:", req.body);

    const { name, specialization, experience, email, password } = req.body;

    const doctorExists = await Doctor.findOne({ email });
    if (doctorExists) {
      return res.json({ success: false, message: "Doctor already exists" });
    }

    const hash = await bcrypt.hash(password, 10);

    const doctor = await Doctor.create({
      name,
      specialization,
      experience,
      email,
      password: hash,
    });

    console.log("✅ Doctor saved:", doctor);

    res.json({ success: true, doctor });
  } catch (error) {
    console.error("❌ Doctor register error:", error);
    res.json({ success: false, message: "Register failed", error: error.message });
  }
};

// LOGIN DOCTOR
export const loginDoctor = async (req, res) => {
  try {
    const { email, password } = req.body;

    const doctor = await Doctor.findOne({ email });
    if (!doctor) {
      return res.json({ success: false, message: "Doctor not found" });
    }

    const match = await bcrypt.compare(password, doctor.password);
    if (!match) {
      return res.json({ success: false, message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: doctor._id },
      process.env.JWT_SECRET || "secret123",
      { expiresIn: "7d" }
    );

    res.json({ success: true, token });
  } catch (error) {
    console.error("❌ Doctor login error:", error);
    res.json({ success: false, message: "Login failed", error: error.message });
  }
};
