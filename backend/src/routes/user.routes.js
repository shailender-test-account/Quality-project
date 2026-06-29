import {Router} from "express";
import { getCurrentUser, loginUser, registerUser } from "../controllers/user.controller.js";
import {refreshAccessToken, verifyJWT } from "../middlewares/authMiddleware.js";

const userrouter=Router();



userrouter.route("/register").post(registerUser);
userrouter.route("/login").post(loginUser);
userrouter.route("/refersh-token").post(refreshAccessToken)
userrouter.route("/current-user").get(verifyJWT,getCurrentUser)



export {userrouter}
