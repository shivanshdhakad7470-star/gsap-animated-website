const express = require("express");
const router = express.Router();
const isLoggedIn = require("../middleware/isloggedin");

// Dummy user (later DB use kar sakte ho)
const USER = {
  email: "admin@gmail.com",
  password: "1234",
};

// ================= HOME =================
router.get("/", (req, res) => {
  res.render("index", { user: req.session.user });
});

// ================= LOGIN PAGE =================
// Agar already login hai → home bhej do
router.get("/login", (req, res) => {
  if (req.session.user) {
    return res.redirect("/");
  }
  res.render("login");
});

// ================= LOGIN LOGIC =================
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (email === USER.email && password === USER.password) {
    req.session.user = email;      // session set
    return res.redirect("/");      // ✅ login ke baad HOME
  }

  res.send("Invalid Credentials");
});

// ================= LOGOUT =================
router.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/");
  });
});

module.exports = router;
