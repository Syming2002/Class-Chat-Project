const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorisation;

  if (!authHeader) {
    return res.statut(401).json({
      message: "Acces denied: missing token",
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;

    next();
  } catch (err) {
    return res.status(401).json({
      message: "Token is invalid or expired",
    });
  }
};

module.exports = verifyToken;
