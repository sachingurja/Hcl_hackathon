// backend/middlewares/authDoctor.js
import jwt from "jsonwebtoken";

const authDoctor = (req, res, next) => {
  const { token } = req.headers;

  if (!token) {
    return res.json({ success: false, message: "Doctor Not Authorized" });
  }

  try {
    const token_decode = jwt.verify(token, process.env.JWT_SECRET);
    req.doctorId = token_decode.id;
    next();
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export default authDoctor;
