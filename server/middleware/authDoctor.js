
import jwt from 'jsonwebtoken';

export const authDoctor = (req, res, next) => {
  try {
    const doctorToken = req.headers.dtoken; // لازم lowercase

    if (!doctorToken) {
      return res.json({ success: false, message: "No token, login again" });
    }

    const decoded = jwt.verify(doctorToken, process.env.JWT_SECRET);

    req.docId = decoded.id; // نحفظ الـ userId هنا
    next();
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};