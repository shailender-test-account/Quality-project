import {Router} from "express";

import {authorizeRoles, refreshAccessToken, verifyJWT } from "../middlewares/authMiddleware.js";
import { createSite, getSites } from "../controllers/site.controllers.js";

const siterouter=Router();



siterouter.route("/add-site").post(verifyJWT,authorizeRoles("admin"),createSite);
siterouter.route("/allsites").get(verifyJWT,authorizeRoles("admin"),getSites);




export {siterouter}