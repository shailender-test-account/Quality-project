import express from "express";
import cors from "cors"
import cookieparser from "cookie-parser"
import { userrouter } from "./routes/user.routes.js";
import { siterouter } from "./routes/siteroutes.js";



const app=express();

app.use(cors(
    {
        origin:"https://quality-project-wm4j.onrender.com",
        credentials:true
    }
))

app.use(express.json({limit:"16kb"}));
app.use(express.urlencoded({extended:true,limit:"16kb"}));
app.use(express.static("public"));
app.use(cookieparser());


app.use("/api/v1/auth",userrouter)
app.use("/api/v1/site",siterouter)


// http:localhost:5000/api/v1/auth/register

export {app};