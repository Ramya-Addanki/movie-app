const router = require("express").Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");

// REGISTER
router.post("/register", async (req, res) => {
  const hash = await bcrypt.hash(req.body.password, 10);

  const user = new User({
    username: req.body.username,
    password: hash
  });

  await user.save();
  res.json("Registered ✔");
});

// LOGIN
router.post("/login", async (req, res) => {
  const user = await User.findOne({ username: req.body.username });

  if (!user) return res.status(400).json("Invalid User");

  const valid = await bcrypt.compare(req.body.password, user.password);

  if (!valid) return res.status(400).json("Wrong Password");

  res.json("Login Success");
});

module.exports = router;