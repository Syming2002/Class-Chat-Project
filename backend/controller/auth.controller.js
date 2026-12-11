const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({
      email,
    });

    if (!user) {
      return res.status(401).json({
        message: "Email or password is wrong",
      });
    }

    const passwordValid = await bcrypt.compare(password, user.password);

    if (!passwordValid) {
      return res.status(401).json({
        message: "Email or password is wrong",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.userRoles,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRE_IN,
      },
    );

    res.status(200).json({
      message: "Login success",
      token: token,
      user: {
        id: user._id,
        lastName: user.lastName,
        firstName: user.firstName,
        userName: user.userName,
        email: user.email,
        role: user.userRoles,
      },
    });
  } catch (err) {
    res.status(500).json({
      message: "Server error" + err,
    });
  }
};
