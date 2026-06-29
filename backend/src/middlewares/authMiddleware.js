;
import { Usermodel } from "../models/user.model.js";
import { ApiError } from "../utils/Apierror.js";
import { asyncHandler } from "../utils/asynchandel.js";
import jwt from "jsonwebtoken"



export const verifyJWT = asyncHandler(async (req, res, next) => {
    const token = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ", "");


    if (!token) {
        return res
            .status(201)
            .json({
                message: "User unauthorized please login again",
                success: false

            });
    }


    try {
        const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
        console.log(decodedToken)
        const user = await Usermodel.findById(decodedToken.id).select("-password");

        console.log(user)




        if (!user){
               return res
                .status(201)
                .json({
                    message: "Invalid access token please login again",
                    success: false


                    
                });
        }
        req.user = user;
        next();

    } catch (error) {
        throw new ApiError(401, error?.message || "Invalid access token")

    }


})

export const authorizeRoles = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
               return res
                .status(201)
                .json({
                    message: `Access denied ${req.user.role} not authorized`,
                    success: false

                });
        }
        next();
    };
};


export const refreshAccessToken = async (req, res) => {
    try {
        // Get refresh token from cookie
        const refreshToken = req.cookies.refreshToken;
        
        if (!refreshToken) {
            return res.status(401).json({
                success: false,
                message: 'No refresh token provided'
            });
        }

        // Verify refresh token
        const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
        
        // Find user with this refresh token
        const user = await Usermodel.findById(decoded.id);
        
        if (!user || user.refreshToken !== refreshToken) {
            return res.status(401).json({
                success: false,
                message: 'Invalid refresh token'
            });
        }

        // Generate new access token
        const newAccessToken = user.generateAccessToken();
        
        res.status(200).json({
            success: true,
            token: newAccessToken
        });
    } catch (error) {
        console.error('Refresh token error:', error);
        res.status(401).json({
            success: false,
            message: 'Invalid or expired refresh token'
        });
    }
};