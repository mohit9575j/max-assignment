import express from "express";
import { getUsers, deleteUser,getMyProfile, updateMyProfile  } from "../controllers/user.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { adminOnly } from "../middlewares/role.middleware.js";
import { upload } from "../middlewares/upload.middleware.js";

const router = express.Router();

 router.get("/", authMiddleware, getUsers);
router.delete(
  "/admin/:id",
  authMiddleware,  
  adminOnly,       
  deleteUser
);

router.get(
  "/me",
  authMiddleware,
  getMyProfile
);

router.put(
  "/me",
  authMiddleware,
  upload.single("profileImage"),
  updateMyProfile
);


export default router;

