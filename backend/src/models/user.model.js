import mongoose from "mongoose";
import mongooseAggratePaginate from "mongoose-aggregate-paginate-v2"
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"
import validator from "validator"



const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, 'Please provide username'],
        unique: true,
        trim: true,
        minlength: 3,
        maxlength: 50
    },
    email: {
        type: String,
        required: [true, 'Please provide email'],
        unique: true,
        match: [
            /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
            'Please provide a valid email'
        ]
    },
    password: {
        type: String,
        required: [true, 'Please provide password'],
        minlength: 6,
        select: false
    },
    role: {
        type: String,
        enum: ['assembly', 'qa', 'management', 'admin'],
        default: 'assembly'
    },
    fullName: {
        type: String,
        required: [true, 'Please provide full name'],
        trim: true
    },
    site: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Site'
    },
    bu: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'BU'
    },
    isActive: {
        type: Boolean,
        default: true
    },
    lastLogin: {
        type: Date
    },
    passwordChangedAt: {
        type: Date
    },

    refreshToken:{
        type:String
    },
    resetPasswordToken: String,
    resetPasswordExpire: Date,
    createdAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});


UserSchema.plugin(mongooseAggratePaginate);

UserSchema.pre("save", async function () {
    if (!this.isModified("password")) return
    this.password = await bcrypt.hash(this.password, 10);




}

)


UserSchema.methods.isPasswordCorrect = async function (password) {
    return bcrypt.compare(password, this.password)

}


UserSchema.methods.generateAccessToken = function () {
    return jwt.sign(
        {
            id: this._id,
            email: this.email,
            password: this.password

        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY
        }

    )

}


UserSchema.methods.generateRefereshToken = function () {
    return jwt.sign(
        {
            id: this._id,
            email: this.email,

        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRY
        }

    )

}





export const Usermodel = mongoose.model("user", UserSchema);