import mongoose from "mongoose";

const SiteSchema = new mongoose.Schema({
    siteCode: {
        type: String,
        required: [true, 'Please provide site code'],
        unique: true,
        trim: true,
        uppercase: true
    },
    siteName: {
        type: String,
        required: [true, 'Please provide site name'],
        trim: true
    },
    location: {
        type: String,
        trim: true
    },
    address: {
        street: String,
        city: String,
        state: String,
        country: String,
        zipCode: String
    },

    status:{
        type:String,
        enum:["Active","Inactive"],
        default:"Active"


    },
    isActive: {
        type: Boolean,
        default: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

export const Sitemodel = mongoose.model('Site', SiteSchema);