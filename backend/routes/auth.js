const express = require("express");
const passport = require("passport");
const authController = require("../controllers/authController");
const auth = require("../middleware/auth");

const router = express.Router();

// Standard auth
router.post("/register", authController.register);
router.post("/login", authController.login);
router.get("/me", auth(), authController.getMe);
router.post("/update-phone", auth(), authController.updatePhone);

// Google OAuth
router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
  })
);

router.get(
  "/google/callback",
  passport.authenticate("google", { failureRedirect: "/login" }),
  authController.googleCallback
);

module.exports = router;
