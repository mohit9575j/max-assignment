import { registerUser } from "../services/auth.service.js";
import { loginUser } from "../services/auth.service.js";
import { forgotPasswordService } from "../services/auth.service.js";
import { resetPasswordService } from "../services/auth.service.js";
import { verifyEmailService } from "../services/auth.service.js";
import { googleLoginService } from "../services/auth.service.js";
import { refreshTokenService } from "../services/auth.service.js";

export const register = async (req, res) => {
  try {
  const user = await registerUser({
      ...req.body,
      profileImage: req.file ? `/uploads/${req.file.filename}` : null,
    });
    return res.status(201).json({
      message: "User registered successfully",
      user,
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message,
    });
  }
};

 
export const verifyEmail = async (req, res) => {
  try {
    const { token } = req.params;

    const message = await verifyEmailService(token);

    return res.status(200).json({ message });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};


export const login = async (req, res) => {
  try {
    const data = await loginUser(req.body);

    return res.status(200).json({
      message: "Login successful",
      ...data,
    });
  } catch (error) {
    return res.status(401).json({
      message: error.message,
    });
  }
};


export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const message = await forgotPasswordService(email);

    return res.status(200).json({ message });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};



export const resetPassword = async (req, res) => {
  try {
    const { token, password } = req.body;

    const message = await resetPasswordService(token, password);

    return res.status(200).json({ message });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};


 
export const googleCallbackController = async (req, res) => {
  try {
    const result = await googleLoginService(req.user);

    const { accessToken, refreshToken } = result;

    const frontendUrl = process.env.FRONTEND_URL;
 
    return res.redirect(
      `${frontendUrl}/oauth-success?accessToken=${accessToken}&refreshToken=${refreshToken}`
    );
  } catch (error) {
    return res.redirect(
      `${process.env.FRONTEND_URL}/login?error=google_login_failed`
    );
  }
};


export const logout = async (req, res) => {
  return res.json({
    message: "Logged out successfully",
  });
};



export const refreshToken = async (req, res) => {
  try {
    const { refreshToken } = req.body;

    const accessToken = await refreshTokenService(refreshToken);

    return res.json({ accessToken });
  } catch (error) {
    return res.status(401).json({
      message: error.message,
    });
  }
};
