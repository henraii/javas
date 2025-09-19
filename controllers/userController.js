const User = require("../models/User.js");

exports.home = (req, res) => {
  res.render("home-guest");
};

exports.register = async (req, res) => {
  const user = new User(req);
  await user.register();

  if (user.errors.length) {
    return res.json({ success: false, errors: user.errors });
  }

  // ✅ Just show plain success message
  return res.send("<h1>Sign up successful</h1>");
};
