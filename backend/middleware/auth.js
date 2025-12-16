const jwt = require("jsonwebtoken");

const auth = (roles = []) => {
  return (req, res, next) => {
    try {
      const token = req.header("Authorization")?.replace("Bearer ", "");

      if (!token) {
        return res.status(401).json({ msg: "No authorization token, access denied" });
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;

      if (roles.length > 0 && !roles.includes(req.user.role)) {
        return res.status(403).json({ msg: "Access denied. Insufficient permissions" });
      }

      next();
    } catch (error) {
      res.status(401).json({ msg: "Token is not valid" });
    }
  };
};

module.exports = auth;
