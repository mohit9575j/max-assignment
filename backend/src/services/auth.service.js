import User from "../models/user.model.js";
import { hashPassword } from "../utils/hash.js";
import { comparePassword } from "../utils/hash.js";
import crypto from "crypto";
import { sendEmail } from "../config/mail.js";
import jwt from "jsonwebtoken";
 
import {
  generateAccessToken,
  generateRefreshToken,
} from "../utils/jwt.js";

export const registerUser = async ({ name, email, password, profileImage }) => {
  const existingUser = await User.findOne({ where: { email } });
  if (existingUser) {
    throw new Error("User already exists with this email");
  }

  const hashedPassword = await hashPassword(password);

  
  const emailToken = crypto.randomBytes(32).toString("hex");

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    profileImage,
    emailVerificationToken: emailToken,
    emailVerificationExpires: new Date(Date.now() + 24 * 60 * 60 * 1000),  
  });

  const verifyLink = `http://localhost:3000/verify-email/${emailToken}`;

  await sendEmail({
    to: user.email,
    subject: "Verify your email",
    html: `
      <h3>Email Verification</h3>
      <p>Please verify your email by clicking the link below:</p>
      <a href="${verifyLink}">${verifyLink}</a>
      <p>This link is valid for 24 hours.</p>
    `,
  });

  user.password = undefined;
  return user;
};


export const verifyEmailService = async (token) => {
  const user = await User.findOne({
    where: { emailVerificationToken: token },
  });

  if (!user) {
    throw new Error("Invalid verification token");
  }

  if (user.emailVerificationExpires < new Date()) {
    throw new Error("Verification link expired");
  }

  user.isEmailVerified = true;
  user.emailVerificationToken = null;
  user.emailVerificationExpires = null;

  await user.save();

  return "Email verified successfully";
};



export const loginUser = async ({ email, password }) => {
  
  const user = await User.findOne({ where: { email } });

  if (!user) {
    throw new Error("Invalid email or password");
  }

   
  if (!user.isEmailVerified) {
    throw new Error("Please verify your email before login");
  }

  if (user.provider === "google") {
  throw new Error("Please login using Google");
}

   const isMatch = await comparePassword(password, user.password);

  if (!isMatch) {
    throw new Error("Invalid email or password");
  }

   const payload = {
    id: user.id,
    email: user.email,
    role: user.role,
  };

  const accessToken = generateAccessToken(payload);
  const refreshToken = generateRefreshToken(payload);

   user.password = undefined;

  return {
    user,
    accessToken,
    refreshToken,
  };
};


export const forgotPasswordService = async (email) => {
  const user = await User.findOne({ where: { email } });
  if (!user) {
    throw new Error("User with this email does not exist");
  }

  const resetToken = crypto.randomBytes(32).toString("hex");

  user.resetPasswordToken = resetToken;
  user.resetPasswordExpires = new Date(Date.now() + 10 * 60 * 1000);
  await user.save();

  const resetLink = `http://localhost:3000/reset-password/${resetToken}`;

  await sendEmail({
    to: user.email,
    subject: "Reset your password",
    html: `
      <h3>Password Reset</h3>
      <p>Click the link below to reset your password:</p>
      <a href="${resetLink}">${resetLink}</a>
      <p>This link is valid for 10 minutes.</p>
    `,
  });

  return "Password reset link sent to your email";
};


 
export const resetPasswordService = async (token, newPassword) => {
  const user = await User.findOne({
    where: { resetPasswordToken: token },
  });

  if (!user) {
    throw new Error("Invalid reset token");
  }

  if (user.resetPasswordExpires < new Date()) {
    throw new Error("Reset token expired");
  }

   
  user.password = await hashPassword(newPassword);

 
  user.resetPasswordToken = null;
  user.resetPasswordExpires = null;

  await user.save();

  return "Password reset successful";
};


 
export const googleLoginService = async (user) => {
  const payload = {
    id: user.id,
    email: user.email,
    role: user.role,
  };

  const accessToken = generateAccessToken(payload);
  const refreshToken = generateRefreshToken(payload);

  user.password = undefined;

  return {
    user,
    accessToken,
    refreshToken,
  };
};

export const refreshTokenService = async (refreshToken) => {
  if (!refreshToken) {
    throw new Error("Refresh token required");
  }

  const decoded = jwt.verify(
    refreshToken,
    process.env.JWT_REFRESH_SECRET
  );

  const newAccessToken = generateAccessToken({
    id: decoded.id,
    email: decoded.email,
    role: decoded.role,
  });

  return newAccessToken;
};
