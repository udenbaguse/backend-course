import express from "express";
import { regiterUser, loginUser } from "../controllers/auth.controller.js";

const AuthRouter = express.Router();

AuthRouter.post("/register", regiterUser);
AuthRouter.post("/login", loginUser);

export default AuthRouter;
