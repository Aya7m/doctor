// import jwt from 'jsonwebtoken'

// export const authUser= (req, res, next) => {
//   try {
//     const {userToken} = req.headers;

//     if (!userToken) {
//       return res.json({ success: false, message: "No  userToken  , login again" });
//     }

//     const decoded = jwt.verify( userToken, process.env.JWT_SECRET);

//    req.body.userId=decoded.id

//     next();
//   } catch (error) {
//     return res.json({ success: false, message: error.message });
//   }
// }


import jwt from 'jsonwebtoken';

export const authUser = (req, res, next) => {
  try {
    const userToken = req.headers.usertoken; // لازم lowercase

    if (!userToken) {
      return res.json({ success: false, message: "No token, login again" });
    }

    const decoded = jwt.verify(userToken, process.env.JWT_SECRET);

    req.userId = decoded.id; // نحفظ الـ userId هنا
    next();
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};
