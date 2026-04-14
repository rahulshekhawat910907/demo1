const User = require("../models/user");
const Application = require("../models/apply");

exports.apply = async (req, res) => {
  try {
    const { name, email, contact, skills, experience, portfolio } = req.body;

    // ✅ Only important fields required
    if (!name || !email || !contact) {
      return res.status(400).json({
        success: false,
        message: "Name, Email, Contact required",
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const alreadyApplied = await Application.findOne({ user: user._id });

    if (alreadyApplied) {
      return res.status(400).json({
        message: "Already applied",
      });
    }

    const app = await Application.create({
      user: user._id,
      name,
      email,
      contact,
      skills,
      experience,
      portfolio,
    });

    res.status(201).json({
      success: true,
      message: "Application submitted",
      data: app,
    });

  } catch (err) {
    res.status(500).json({
      message: "Server error",
      error: err.message,
    });
  }
};