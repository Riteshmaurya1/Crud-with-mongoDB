const { verifyToken } = require("../auth/jwt");

const isAuth = (req, res, next) => {
  try {
    // get token from cookie or header
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

    if (!token) {
      const error = new Error("No token, login required");
      error.statusCode = 401;
      return next(error);
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      const error = new Error("Invalid token");
      error.statusCode = 401;
      return next(error);
    }

    req.user = decoded;
    next();
  } catch (err) {
    next(err);
  }
};

module.exports = isAuth;
