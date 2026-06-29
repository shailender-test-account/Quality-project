import {v2 as cloudinary} from "cloudinary";
import fs from "fs"



cloudinary.config({
  cloud_name: "dzlrargtg",
  api_key: "691652426656547",
  api_secret:"bybbcRgHmCLHT1TDD0rz2zD_oX8",
});

const uploadOnCloudinary = async (localFilePath) => {
  try {
    if (!localFilePath) return null;

    // Upload the file to Cloudinary
    const response = await cloudinary.uploader.upload(localFilePath, {
      resource_type: "auto",
    });

    // File has been uploaded successfully, remove it from local storage
    fs.unlinkSync(localFilePath);
    return response;

  } catch (error) {
    
    if (fs.existsSync(localFilePath)) {
      fs.unlinkSync(localFilePath);
    }
    return null;
  }
};

export{uploadOnCloudinary}