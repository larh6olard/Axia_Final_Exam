import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

const uploadToCloudinary = async (filePath) => {
  return await cloudinary.uploader.upload(filePath, {
    folder: 'uploads'
  });
};

const removeTmp = (path) => {
  fs.unlinkSync(path);
};

// Handle single file
export const uploadSingle = async (req, res) => {
  try {
    const result = await uploadToCloudinary(req.file.path);
    removeTmp(req.file.path);
    res.status(200).json({ url: result.secure_url });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Handle array of files for one field
export const uploadArray = async (req, res) => {
  try {
    const urls = [];
    for (const file of req.files) {
      const result = await uploadToCloudinary(file.path);
      removeTmp(file.path);
      urls.push(result.secure_url);
    }
    res.status(200).json({ urls });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Handle multiple fields with multiple files
export const uploadMultipleFields = async (req, res) => {
  try {
    const urls = {};
    for (const field in req.files) {
      urls[field] = [];
      for (const file of req.files[field]) {
        const result = await uploadToCloudinary(file.path);
        removeTmp(file.path);
        urls[field].push(result.secure_url);
      }
    }
    res.status(200).json({ urls });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
