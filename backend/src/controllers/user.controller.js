import { Usermodel } from "../models/user.model.js";


const registerUser = async (req, res) => {
    try {
        // const errors = validationResult(req);
        // if (!errors.isEmpty()) {
        //     return res.status(400).json({
        //         success: false,
        //         errors: errors.array()
        //     });
        // }

        const { username, email, password, fullName, role, site, bu } = req.body;



        // Check if user exists
        const userExists = await Usermodel.findOne({ $or: [{ email }, { username }] });
        if (userExists) {
            return res.status(400).json({
                success: false,
                message: 'User with this email or username already exists'
            });
        }

        // Create user
        const user = await Usermodel.create({
            username,
            email,
            password,
            fullName,
            role: role || 'assembly',
            site,
            bu
        });

        // Generate token


        res.status(201).json({
            success: true,
            message: "User register successfully"


        });
    } catch (error) {
        console.error('Register error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error during registration'
        });
    }
};



const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate email & password
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Please provide email and password'
            });
        }

        // Check for user
        const user = await Usermodel.findOne({ email }).select('+password');
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        // Check if user is active
        if (!user.isActive) {
            return res.status(401).json({
                success: false,
                message: 'Account is deactivated. Please contact administrator.'
            });
        }

        // Check password
        const isPasswordMatch = await user.isPasswordCorrect(password);
        if (!isPasswordMatch) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        // Update last login
        user.lastLogin = new Date();


        // Generate token
        const token = user.generateAccessToken();
        const refreshToken = user.generateRefereshToken();
        await user.save();


        res.cookie('accessToken', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 15 * 60 * 1000, // 15 minutes
            path: '/'
        });

        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production', // Only HTTPS in production
            sameSite: 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
            path: '/api/v1/auth/refresh-token' // Only sent to refresh endpoint
        });

        res.status(200).json({
            message: "User Login successfully",
            success: true,
            token,
            user
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error during login'
        });
    }
};

const getCurrentUser = async (req, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'Unauthorized - No user found'
            });
        }

        const user = await Usermodel.findById(req.user.id)
            .populate('site', 'siteCode siteName')
            .populate('bu', 'buCode buName');

        // Generate new access token
        const token = req.user.generateAccessToken();

        res.status(200).json({
            success: true,
            user,
            token // Send new token with user data
        });
    } catch (error) {
        console.error('Get me error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};


export { registerUser, getCurrentUser, loginUser }






