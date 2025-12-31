import express from "express";
import { body } from "express-validator";
import { register, login, logout , verifyEmail,forgotPassword, resetPassword, googleCallbackController ,refreshToken} from "../controllers/auth.controller.js";
import { validateRequest } from "../middlewares/validate.middleware.js";
import passport from "passport";
import { upload } from "../middlewares/upload.middleware.js";
import { authLimiter } from "../middlewares/rateLimit.middleware.js";
import { authMiddleware } from "../middlewares/auth.middleware.js"; // ✅ ADD THIS

const router = express.Router();

router.post(
  "/register", upload.single("profileImage"),
  [
    body("name").notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email is required"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters"),
  ],
  validateRequest,
  register
);

router.get("/verify-email/:token", verifyEmail);


router.post(
  "/login",authLimiter,
  [
    body("email").isEmail().withMessage("Valid email is required"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  validateRequest,
  login
);

router.post(
  "/forgot-password", authLimiter,
  [body("email").isEmail().withMessage("Valid email is required")],
  validateRequest,
  forgotPassword
);

router.post(
  "/reset-password",authLimiter,
  [
    body("token").notEmpty().withMessage("Token is required"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters"),
  ],
  validateRequest,
  resetPassword
);

 
router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
  })
);

 router.get(
  "/google/callback",
  passport.authenticate("google", {
    session: false,
     failureRedirect:
      process.env.FRONTEND_URL + "/login",
  }),
  googleCallbackController
);


router.post("/logout", authMiddleware, logout);
router.post("/refresh-token", refreshToken);


export default router;
