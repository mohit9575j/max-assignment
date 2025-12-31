import express from 'express';
import cors from "cors";
import passport from "passport";
import path from "path";
import "./config/passport.js"; 
import userRoutes from "./routes/user.routes.js";

import authRoutes from "./routes/auth.routes.js";
const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",  
    credentials: true,                
  })
);

app.use(express.json());
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));
app.use("/api/users", userRoutes);
 
app.use("/api/auth", authRoutes);
app.use(passport.initialize());

export default app;